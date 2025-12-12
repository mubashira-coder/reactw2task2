import { useState, useEffect } from 'react'
import axios from "axios";
import {Link} from "react-router-dom"; 



function BlogText() {

    const [blogs,setBlogs] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/blogs")
        .then((res)=>{
          setBlogs(res.data)})
    },[]);

    const deleteBlog=(id)=>{
      axios.delete(`http://localhost:5000/blogs/${id}`)
       setBlogs(blogs.filter((b) => b.id !== id));
    }
    

  return (
    <div className="min-h-screen bg-gray-100 p-6">
  <div className="max-w-3xl mx-auto">
    
    <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
      ALL Blogs
    </h1>

    {blogs.map((item) => (
      <div
        key={item.id}
        className="bg-white p-6 rounded-xl shadow-md mb-5 border border-gray-200"
      >
        <h2 className="text-2xl font-semibold text-red-600 mb-2">
          {item.title}
        </h2>

        <p className="text-gray-700 mb-4">{item.text}</p>

        <button
          onClick={() => deleteBlog(item.id)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    ))}

    <Link
      to="/"
      className="block text-center mt-6 bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition"
    >
      Go to Blog
    </Link>

  </div>
</div>

  )
}


export default BlogText
