import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { icons } from "../components/icons";
import MessageDisplay from "../components/MessageDisplay";
import { 
  getAuth, 
  EmailAuthProvider, 
  GoogleAuthProvider,  // <--- ADD THIS
  reauthenticateWithCredential, 
  reauthenticateWithPopup, // <--- ADD THIS
  deleteUser 
} from "firebase/auth";

export default function ManageAccount() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ err: "", normal: "", success: "" });

  // Password prompt for email users
  const [password, setPassword] = useState("");
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);

  function nameChange(e) {
    const toTitleCase = (str) => {
    return str
        .toLowerCase()
        .split(/\s+/) // split by any amount of spaces
        .filter(Boolean)
        .map(word => {
        return word
            .replace(/-/g, "") // remove hyphens since you prefer no hyphens
            .replace(/^[a-zA-Z]/, (c) => c.toUpperCase());
        })
        .join(" ");
    };
    setName(toTitleCase(e.target.value));
  }

  // Change Name
  const handleNameUpdate = async () => {
    if (!name.trim()) {
      setMessage({ err: "Name cannot be empty" });
      return;
    }
    try {
      setLoading(true);
      const res = await fetch("https://mumbossador.com/api/update_users.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: user.uid, name }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setMessage({ success: "Name updated successfully" });
        setUser(data.user);
      } else {
        setMessage({ err: data.error || "Error updating name" });
      }
    } catch (err) {
      setMessage({ err: "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  // Change Photo
  const handlePhotoChange = async (e) => {
    setMessage({normal: "Please hold, this won't take long"})
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("uid", user.uid);
    formData.append("photo", file);
    try {
      setLoading(true);
      const res = await fetch("https://mumbossador.com/api/update_users.php", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.status === "success") {
        setMessage({ success: "Profile picture updated" });
        setUser(data.user);
      } else {
        setMessage({ err: data.error || "Error uploading photo" });
      }
    } catch (err) {
      setMessage({ err: "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  // Show password prompt only for email users
  const askDelete = () => {
    if (user?.provider === "email") {
      setShowPasswordPrompt(true);
    } else {
      handleDelete(); // Google users: skip password
    }
  };

  // Delete Account
  const handleDelete = async () => {
    const auth = getAuth();
    const currentUser = auth.currentUser;

    try {
      setLoading(true);

      // ===============================================
      // 1. RE-AUTHENTICATE (CRITICAL STEP)
      // ===============================================
      
      // CASE A: Email User -> Use Password
      if (user?.provider === "email") {
        if (!password.trim()) {
          setMessage({ err: "Password is required" });
          setLoading(false);
          return;
        }
        const credential = EmailAuthProvider.credential(user.email, password);
        await reauthenticateWithCredential(currentUser, credential);
      } 
      
      // CASE B: Google User -> Force Popup
      else if (user?.provider === "google") {
        setMessage({normal: "Choose the account to delete"});
        const provider = new GoogleAuthProvider();
        // This opens the Google login window again to verify it's them
        await reauthenticateWithPopup(currentUser, provider);
      }

      // ===============================================
      // 2. DELETE FROM DATABASE (Backend)
      // ===============================================
      const idToken = await currentUser.getIdToken();
      setMessage({normal: "Please hold, this won't take long"})
      
      const res = await fetch("https://mumbossador.com/api/delete_account.php", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${idToken}` 
        },
        body: JSON.stringify({ uid: user.uid }),
      });
      
      const data = await res.json();

      // ===============================================
      // 3. DELETE FROM FIREBASE (Frontend)
      // ===============================================
      if (data.success) {
        // Now that the DB is clean, delete the Auth user
        await deleteUser(currentUser);
        
        setMessage({ success: "Account deleted successfully" });
        setTimeout(()=>{
          setUser(null);
          window.location.href = "/";
        }, 3000)

      } else {
        setMessage({ err: data.message || "Failed to delete account data." });
      }

    } catch (error) {
      console.error("Delete Error:", error);
      
      // Specific error handling for "Requires Recent Login"
      if (error.code === 'auth/requires-recent-login') {
        setMessage({ err: "Security timeout. Please log out and log in again to delete your account." });
      } 
      // Handle User Cancelled Google Popup
      else if (error.code === 'auth/popup-closed-by-user') {
        setMessage({ err: "Delete cancelled." });
      }
      else {
        setMessage({ err: error.message || "Something went wrong" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <MessageDisplay message={message} setMessage={setMessage} />

      <div className="path-heading">
        <h4>Manage Account</h4>
        <div className="vertical-break"></div>
        <div className="p-h2">
          <a href="/">{icons.dashboard}</a>
          <div className="horizontal-break"></div>
          <a href="/edit-profile">Edit Profile</a>
        </div>
      </div>

      <div className="grid-container">
        {/* Profile Photo */}
        <div className="box">
          <h5>Change Profile Photo</h5>
          <div className="flex-row align-center g-20 mt-20 mb-20">
            <img className="photo" src={user?.picture && user.picture} alt={user.name} />
            <div>
              <p>Ensure your image is below 1mb and a standard passport photograph.</p>
              <input style={{margin: "10px 0"}} type="file" accept="image/*" onChange={handlePhotoChange} disabled={loading} />          
            </div>
          </div>

        </div>

        {/* Name */}
        <div className="box">
          <h5>Change Name</h5>
          <div className="flex-row mt-20 g-10">
            <div className="name-change">
              {icons.user}
              <input type="text" value={name} placeholder="Enter new name" onChange={nameChange} disabled={loading} />
            </div>
            <button className="btn pry" onClick={handleNameUpdate} disabled={loading}>
              Save Name
            </button>
          </div>
        </div>

        {/* Delete Account */}
        <div className="box">
            <div className="flex-column g-20">
                <h5>Delete Account</h5>
                <p>Deleting your account is permanent and cannot be undone. All your data including subscription will be lost.</p>

                {!showPasswordPrompt && (
                    <button onClick={askDelete} disabled={loading} className="btn delete-btn w-150">
                    Delete My Account
                    </button>
                )}
            </div>

          {showPasswordPrompt && user?.provider === "email" && (
            <div className="flex-gap-20">
              <p>Please enter your password to confirm deletion.</p>
              <div className="password-confirm">
                <input
                  type="password"
                  value={password}
                  placeholder="Enter password"
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
                <button onClick={handleDelete} disabled={loading} className="btn delete-btn w-150">
                  Confirm Delete
                </button>
                <button onClick={() => setShowPasswordPrompt(false)} className="btn pry w-100">
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
