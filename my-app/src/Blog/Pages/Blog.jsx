import { useState } from 'react'
import axios from "axios";
import {Link} from "react-router-dom"; 
function Blog() {

    const [title,setTitle] = useState("");
    const [text,setText] = useState("");

    const addBtn=async()=>{
      
      if(!title || !text){
        alert("Yo, dont be oversmart !")
        return;
      }

      await axios.post("http://localhost:5000/blogs",{
        title:title,
        text:text
      })

      alert("It was a nice Blog !")
      setTitle("");
      setText("");
    }

  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
    <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">BLOG</h1>

    <input
      type="text"
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <textarea
      placeholder="Write your blog..."
      value={text}
      onChange={(e) => setText(e.target.value)}
      className="w-full h-32 border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button
      onClick={addBtn}
      className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition mb-3"
    >
      Add
    </button>

    <Link
      to="/list"
      className="w-full block text-center bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
    >
      Go to Lists
    </Link>
  </div>
</div>

  )
}

export default Blog