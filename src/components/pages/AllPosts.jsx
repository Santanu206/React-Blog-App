import {useState, useEffect} from 'react'
import {PostCard} from '../index'
import appwriteService from '../../appwrite/config'

function AllPosts() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
      appwriteService.getPosts([]).then((posts) => {
          if(posts){
              setPosts(posts.rows)
          }
      });
    }, [])
    
  return (
    <div className='w-full py-10 sm:py-14'>
      <div className='mx-auto max-w-4xl px-4 sm:px-6'>
        <div className='mb-8 sm:mb-10'>
          <p className='font-mono text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-primary)]'>The archive</p>
          <h1 className='font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl'>All Posts</h1>
          <p className='mt-3 text-[var(--text-secondary)]'>Take your time. There is always another good idea to discover.</p>
        </div>
        <div className='space-y-8'>
            {posts.map((post) => (
                <div key={post.$id}>
                    <PostCard {...post} featured />
                </div>
            ))}
        </div>
        {posts.length === 0 && (
          <div className='rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-10 text-center text-[var(--text-secondary)]'>
            No posts are available yet.
          </div>
        )}
      </div>
    </div>
  )
}

export default AllPosts
