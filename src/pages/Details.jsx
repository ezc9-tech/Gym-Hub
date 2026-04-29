import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { supabase } from '../utils/supabase'

function Details() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')

  const handleUpvote = async () => {
    const newUpvotes = (post.upvotes ?? 0) + 1

    const { error } = await supabase
      .from('GymPosts')
      .update({ upvotes: newUpvotes })
      .eq('id', post.id)

    if (error) return console.error(error)

    setPost((prev) => ({
      ...prev,
      upvotes: newUpvotes,
    }))
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    const { data, error } = await supabase
      .from('Comments')
      .insert([
        {
          post_id: id,
          content: newComment,
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) return console.error(error)

    setComments([data[0], ...comments])
    setNewComment('')
  }

  const handleEditPost = async (e) => {
    e.preventDefault()

    const { error } = await supabase
      .from('GymPosts')
      .update({
        title: editTitle,
        content: editContent,
      })
      .eq('id', post.id)

    if (error) return console.error(error)

    setPost((prev) => ({
      ...prev,
      title: editTitle,
      content: editContent,
    }))

    setIsEditing(false)
  }

  const handleDeletePost = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return

    const { error } = await supabase
      .from('GymPosts')
      .delete()
      .eq('id', post.id)

    if (error) return console.error(error)

    navigate('/')
  }

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from('GymPosts')
        .select('*')
        .eq('id', id)
        .single()

      if (error) return console.error(error)

      setPost(data)
      setEditTitle(data.title)
      setEditContent(data.content)
    }

    const fetchComments = async () => {
      const { data, error } = await supabase
        .from('Comments')
        .select('*')
        .eq('post_id', id)
        .order('created_at', { ascending: false })

      if (error) return console.error(error)

      setComments(data)
    }

    fetchPost()
    fetchComments()
  }, [id])

  if (!post) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="card bg-base-100 shadow-xl">

        {(post.image || post.image_url) && (
          <figure>
            <img
              src={post.image || post.image_url}
              className="w-full h-80 object-cover"
              alt="post"
            />
          </figure>
        )}

        <div className="card-body space-y-4">

          {isEditing ? (
            <form onSubmit={handleEditPost} className="space-y-4">
              <input
                type="text"
                className="input input-bordered w-full"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />

              <textarea
                className="textarea textarea-bordered w-full"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />

              <div className="flex gap-2">
                <button type="submit" className="btn btn-success">
                  Save
                </button>

                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <h1 className="text-3xl font-bold">{post.title}</h1>
              <p className="text-gray-600 whitespace-pre-line">
                {post.content}
              </p>
            </>
          )}

          <div className="flex gap-4 text-sm text-gray-500 pt-4 border-t">
            <p>👍 {post.upvotes ?? 0}</p>
            <p>
              📅{" "}
              {post.created_at
                ? new Date(post.created_at).toLocaleDateString()
                : "Unknown"}
            </p>
          </div>

          {!isEditing && (
            <div className="flex gap-2 pt-4">
              <button onClick={handleUpvote} className="btn btn-outline">
                👍 Upvote
              </button>

              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-outline"
              >
                ✏️ Edit
              </button>

              <button
                onClick={handleDeletePost}
                className="btn btn-outline btn-error"
              >
                🗑️ Delete
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Comments */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Comments</h2>

          <form onSubmit={handleAddComment} className="space-y-3">
            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />

            <button type="submit" className="btn btn-primary w-full">
              Post Comment
            </button>
          </form>

          <div className="space-y-3 mt-4">
            {comments.length === 0 ? (
              <p className="text-gray-500">No comments yet</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="bg-base-200 p-3 rounded">
                  <p className="text-sm">{comment.content}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Details