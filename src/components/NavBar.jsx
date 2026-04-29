import React, { useState } from 'react'
import { NavLink } from 'react-router'
import { supabase } from '../utils/supabase'

function NavBar({ setPosts }) {
  const [searchItem, setSearchItem] = useState('')

  const searchPost = async (e) => {
    e.preventDefault()

    const { data, error } = await supabase
      .from('GymPosts')
      .select('*')
      .ilike('title', `%${searchItem}%`)

    if (!error && setPosts) {
      setPosts(data)
    }

    setSearchItem('')
  }

  return (
    <div className="navbar bg-base-100 shadow-md px-6 sticky top-0 z-50">
      
      <div className="flex-1">
        <NavLink to="/" className="text-xl font-bold">
          💪 Gym Hub
        </NavLink>
      </div>

      <div className="flex-none">
        <form onSubmit={searchPost}>
          <input
            type="text"
            placeholder="Search posts..."
            className="input input-bordered w-48 md:w-64"
            value={searchItem}
            onChange={(e) => setSearchItem(e.target.value)}
          />
        </form>
      </div>

      <div className="flex-none ml-4 space-x-2">
        <NavLink to="/" className="btn btn-ghost">
          Home
        </NavLink>
        <NavLink to="/create" className="btn btn-primary">
          Create
        </NavLink>
      </div>

    </div>
  )
}

export default NavBar