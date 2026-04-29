import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { supabase } from '../utils/supabase'

function CreatePost() {
  const [title, setTitle] = useState('')
  const [image, setImage] = useState(null)
  const [content, setContent] = useState('')
  const navigate = useNavigate()

  const createPost = async (e) => {
    e.preventDefault()

    let imageUrl = null

    if (image) {
      const fileName = `${Date.now()}-${image.name}`

      const { error: uploadError } = await supabase.storage
        .from('photos')
        .upload(fileName, image)

      if (uploadError) {
        console.error(uploadError)
        return
      }

      const { data } = supabase.storage
        .from('photos')
        .getPublicUrl(fileName)

      imageUrl = data.publicUrl
    }

    const { error: insertError } = await supabase
      .from('GymPosts')
      .insert([
        { title, content, image_url: imageUrl },
      ])

    if (insertError) {
      console.error(insertError)
      return
    }

    // reset form (optional)
    setTitle('')
    setContent('')
    setImage(null)

    // redirect to home page
    navigate('/')
  }

  return (
    <div className="flex justify-center">
      <div className="card w-full max-w-xl bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-2xl">Create a Post</h2>

          <form onSubmit={createPost} className="space-y-4">

            <input
              type="file"
              className="file-input file-input-bordered w-full"
              onChange={(e) => setImage(e.target.files[0])}
            />

            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="textarea textarea-bordered w-full h-32"
              placeholder="Write something..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <button className="btn btn-primary w-full">
              Post 🚀
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePost