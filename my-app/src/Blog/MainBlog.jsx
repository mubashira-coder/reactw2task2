import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Notfound from './Pages/Notfound'
import Blog from './Pages/Blog'
import BlogText from './Pages/BlogText' 

const MainBlog = () => {
  return (
    <div>
      
             <Routes>
               <Route path="/" element={<Blog/>}/>  
                <Route path="/list" element={<BlogText/>}/> 
                <Route path="*" element={<Notfound/>}/>
                 </Routes> 
    </div>
  )
}

export default MainBlog

 