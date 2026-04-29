import React, { useEffect, useState } from 'react'
import { supabase } from '../utils/supabase'
import PostCard from '../components/PostCard'

function Home({ posts: propPosts, setPosts: propSetPosts }) {
  const [posts, setPosts] = useState(propPosts || [])
  const [loading, setLoading] = useState(!propPosts)
  const [sortBy, setSortBy] = useState('created_at') // 'created_at' or 'upvotes'

  useEffect(() => {
    if (propPosts && propPosts.length > 0) {
      setPosts(propPosts)
      setLoading(false)
      return
    }
    
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('GymPosts')
        .select('*')
        .order(sortBy, { ascending: sortBy === 'created_at' ? false : false })

      if (error) {
        console.error(error)
      } else {
        setPosts(data)
      }

      setLoading(false)
    }

    fetchPosts()
  }, [sortBy, propPosts])

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">🔥 Gym Feed</h1>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Sort by:</span>
          </label>
          <select
            className="select select-bordered"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="created_at">Newest First</option>
            <option value="upvotes">Most Upvoted</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="flex justify-center">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      )}

      {!loading && posts.length === 0 && (
        <div className="text-center text-gray-500">
          No posts yet. Be the first to post 💪
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

    </div>
  )
}

export default Home