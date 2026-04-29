import React from 'react'
import { Link } from 'react-router'

function PostCard({ post }) {
  return (
    <Link to={`/post/${post.id}`}>
      <div className="card bg-base-100 shadow-md hover:shadow-xl transition">

        {post.image && (
          <figure>
            <img
              src={post.image}
              alt="post"
              className="h-56 w-full object-cover"
            />
          </figure>
        )}

        <div className="card-body">
          <h2 className="card-title">{post.title}</h2>

          <p className="text-sm text-gray-500 line-clamp-3">
            {post.content}
          </p>

          <div className="flex justify-between items-center text-xs text-gray-400 mt-2">
            <span>👍 {post.upvotes ?? 0}</span>
            <span>
              📅{" "}
              {post.created_at
                ? new Date(post.created_at).toLocaleDateString()
                : "Unknown"}
            </span>
          </div>
        </div>

      </div>
    </Link>
  )
}

export default PostCard