import { useState } from "react";

export default function Legal({ content }) {
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;
    setNotes((prev)=>[...prev, {title, text}]);
    setTitle("");
    setText("")
    console.log(notes)
  };

  return (
    <main className="bg-[var(--background)] min-h-[100vh]">
      <section className="lg:ml-[260px] lg:px-[100px] py-[50px] px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 sm:p-10 rounded-2xl shadow-md backdrop-blur-xs col-span-1 lg:col-span-6 overflow-hidden hover:scale-102 transition-all duration-300">
            <form onSubmit={handleSubmit}
                  className="flex flex-col items-end gap-2">
              <input 
              className="w-full p-4 bg-gray-100 rounded-md text-[18px]" 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="Title"/>
              <textarea 
              className="w-full h-64 p-4 bg-gray-100 rounded-md text-md" 
              placeholder="Write your notes here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              spellCheck
              ></textarea>
              <button className="bg-gray-500 rounded-md text-white py-1 px-3 hover:bg-gray-600 active:bg-gray-500 cursor-pointer">Save Note</button>                  
            </form>       
            <div>
              <h4 className="mb-4 text-[var(--cherry-red)]">Your Savepad</h4>
              {notes && notes.map((note, i)=>
                <div 
                key={i}
                className="flex flex-col gap-1 mb-4"> 
                  <div className="flex gap-4 items-center">                    
                    <h5>{note.title && `${note.title.slice(0, 30)}`}</h5>
                    <span className="text-xs">{new Date().toLocaleDateString()}</span>               
                  </div>
                  <p>{note.text && `${note.text.slice(0, 150)}`}...</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>
    </main>
  
  );
}
