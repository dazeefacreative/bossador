import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { icons } from "../components/icons";
import { Icon } from "@iconify/react";
import MessageDisplay from "../components/MessageDisplay";
import { 
  getAuth, 
  EmailAuthProvider, 
  GoogleAuthProvider,  
  reauthenticateWithCredential, 
  reauthenticateWithPopup, 
  deleteUser 
} from "firebase/auth";

import PageNavigation from "../components/PageNavigation";

export default function ManageAccount() {
  const { user, setUser } = useAuth();
  const [newUsername, setNewUsername] = useState("");
  const [loading, setLoading] = useState("");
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
    setNewUsername(toTitleCase(e.target.value));
  }

  // Change Name
  const handleNameUpdate = async () => {
    if (!newUsername.trim()) {
      setMessage({ err: "Name cannot be empty" });
      return;
    }
    try {
      setLoading("name");
      const res = await fetch("https://mumbossador.com/api/update_users.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: user.uid, name: newUsername }),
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
      setLoading("");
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
      setLoading("image");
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
      setLoading("");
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
      setLoading("delete");

      // ===============================================
      // 1. RE-AUTHENTICATE (CRITICAL STEP)
      // ===============================================
      
      // CASE A: Email User -> Use Password
      if (user?.provider === "email") {
        if (!password.trim()) {
          setMessage({ err: "Password is required" });
          setLoading("");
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
      setLoading("");
    }
  };

  return (
    <main className="bg-[var(--background)]">
    <section className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%]">
      <MessageDisplay message={message} setMessage={setMessage} />

        {/* Page Navigation */}
        <PageNavigation 
        title = "Manage Account"
        path = "/edit-profile"
        pathTag = "Edit Profile"        
        />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Profile Photo */}
        <div className="bg-white border border-[#ddd] p-10 rounded-md">
          <h5>Change Profile Photo</h5>
          <div className="flex items-center justify-center gap-5 mt-5 mb-5">
            <div className="min-w-[100px] min-h-[100px] max-w-[100px] max-h-[100px] rounded-full overflow-hidden">
             <img className="w-full h-full object-cover" src={user?.picture && user.picture} alt={user?.name} /> 
            </div>
            <div>
              <p>Ensure your image is below 1mb and a standard passport photograph.</p>
              <label 
              className={`flex max-w-44 items-center justify-center gap-2 w-full my-2.5 px-2 py-1 rounded-md text-sm bg-[#F4C2C2] text-[var(--cherry-red)] hover:bg-[#F4C2C2]/70 ${loading === "image"? "bg:[#F4C2C2]/60 cursor-not-allowed" : "cursor-pointer"} transition-all`}
              >
                <Icon icon="line-md:uploading-loop" width="18" height="18" className={loading === "image"? "block" : "hidden"}/>
                <Icon icon="mdi:upload" width="18" height="18" className={`${loading === "image"? "hidden" : ""}`}/>

                {
                  loading === "image" ? "Uploading..." : "Upload New Photo"
                }

                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>      
            </div>
          </div>

        </div>

        {/* Name */}
        <div className="bg-white border border-[#ddd] p-10 rounded-md">
          <h5>Change Name</h5>
          <div className="flex flex-col lg:flex-row gap-5 mt-5 mb-5">
            <div className="relative">
              {icons.user}
              <input 
              className="max-w-[320px] h-8 px-3 pl-10 rounded-1 border outline-none focus:border-[#ccc]"
              type="text" value={newUsername} placeholder="Enter new name" onChange={nameChange} disabled={loading === "name"} />
            </div>
            <button className="max-w-36 items-center justify-center gap-2 w-full px-2 py-1 rounded-md text-sm bg-[#F4C2C2] text-[var(--cherry-red)] cursor-pointer hover:bg-[#F4C2C2]/70 disabled:opacity-60 group" onClick={handleNameUpdate} disabled={loading === "name"}>
              Save Name
            </button>
          </div>
        </div>

        {/* Delete Account */}
        <div className="bg-white border border-[#ddd] p-10 rounded-md">
            <div className="flex flex-col gap-5">
                <h5>Delete Account</h5>
                <p>Deleting your account is permanent and cannot be undone. All your data including subscription will be lost.</p>

                {!showPasswordPrompt && (
                    <button onClick={askDelete} disabled={loading === "delete"} className="inline-block px-2.5 py-1.5 rounded-[8px] border-0 text-[14px] bg-[var(--cherry-red)] text-white w-[150px] cursor-pointer disabled:cursor-not-allowed disabled:bg-[#333] disabled:text-gray-400 transition-all">
                    { loading === "delete"?
                    "Deleting Account..." : "Delete My Account"}
                    </button>
                )}
            </div>

          {showPasswordPrompt && user?.provider === "email" && (
            <div className="flex gap-5">
              <p>Please enter your password to confirm deletion.</p>
              <div className="flex gap-2.5">
                <input
                  type="password"
                  value={password}
                  placeholder="Enter password"
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading === "delete"}
                />
                <button onClick={handleDelete} disabled={loading === "delete"} className="inline-block px-2.5 py-1.5 rounded-[8px] border-0 text-[14px] bg-[var(--cherry-red)] text-white w-[150px]">
                  Confirm Delete
                </button>
                <button onClick={() => setShowPasswordPrompt(false)} className="inline-block px-2.5 py-1.5 rounded-[8px] border-0 text-[14px] bg-[#F4C2C2] text-[var(--cherry-red)] w-[100px]">
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
    </main>
  );
}
