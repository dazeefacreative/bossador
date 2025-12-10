import { useState } from "react"
import { BsFillSendFill } from "react-icons/bs";

export default function Newsletter(props) {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [showForm, setShowForm] = useState(true)
  const [showName, setShowName] = useState(false)
  const [message, setMessage] = useState("")

  async function handleSubmit(e){
    e.preventDefault();
    
    const response = await fetch("https://mumbossador.com/api/newsletter.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    const data = await response.json();
    setMessage(data.message);
    if (data.success) {
      setName("");
      setEmail("");
    }
    setShowForm(false)
  }

  return (
    <div>
    {showForm && 
    <form className="relative flex flex-col gap-1 max-w-2xs mt-5" onSubmit={handleSubmit}>
      
      <input
        className= "bg-white rounded-md px-3 py-1 placeholder:text-gray-700"
        name="email"
        onChange={(e)=> setEmail(e.target.value)}
        onClick={()=>{setShowName(true)}} 
        type="email"
        placeholder="Input email address"
        value={email}
        required
      />

      {showName &&
        <input
            className= "bg-white rounded-md px-3 py-1 placeholder:text-gray-700"
            type="text" 
            name="name" 
            onChange={(e)=> setName(e.target.value)}
            placeholder="First name" 
            value={name}
            required 
        />   
      }
 

      <button className="absolute bottom-1 right-2 cursor-pointer" type="submit">
        <BsFillSendFill />
      </button>
    </form>       
    }
        {message && <p style={{textAlign: "center", fontSize: "medium", marginTop: "10px"}}>{message}</p>}
    </div>


  )
}
