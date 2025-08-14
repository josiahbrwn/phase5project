import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import PostList from '../components/PostList'

export default function Home() {
  const { user } = useContext(AuthContext)
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
  }, [])

  return (
    <div>
      <h1>Welcome {user ? user.username : 'Guest'}</h1>
      <PostList posts={posts} />
    </div>
  )
}