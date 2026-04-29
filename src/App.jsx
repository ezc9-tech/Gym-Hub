import React, { useState } from 'react'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import CreatePost from './pages/CreatePost'
import Details from './pages/Details'
import NavBar from './components/NavBar'

function App() {
  const [posts, setPosts] = useState([])

  return (
    <div className="min-h-screen bg-base-200">
      
      <NavBar setPosts={setPosts} />

      <main className="max-w-5xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home posts={posts} setPosts={setPosts} />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<Details />} />
        </Routes>
      </main>

    </div>
  )
}

export default App