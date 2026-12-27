import {useState, useEffect} from 'react'
import {Container, PostCard} from '../index'
import appwriteService from '../../appwrite/config'
import {Link} from 'react-router-dom'
import {useSelector} from 'react-redux'


function Home() {
    const [posts, setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)
    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if(posts){
                setPosts(posts.rows)
            }
        });
    }, [])

    if(posts.length === 0) {
        return (
            <div className='relative isolate overflow-hidden py-16 sm:py-24'>
                <div className='pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-80 max-w-3xl rounded-full bg-[rgba(184,90,43,0.08)] blur-3xl' />
                <Container>
                    <div className='mx-auto max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center shadow-2xl shadow-black/20 sm:p-10'>
                        <div className='mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-xl text-[var(--accent-primary)]'>
                            ✦
                        </div>
                        <h1 className='font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl'>
                            {authStatus ? 'Your reading list starts here' : 'Find your next favorite story'}
                        </h1>
                        <p className='mx-auto mt-3 max-w-md text-sm leading-6 text-[var(--text-secondary)]'>
                            {authStatus
                              ? 'There are no published posts yet. Create the first one and give the community something to read.'
                              : 'Sign in to unlock thoughtful posts, fresh perspectives, and a calmer corner of the internet.'}
                        </p>
                        {!authStatus && (
                          <Link
                            to='/login'
                            className='mt-7 inline-flex items-center justify-center rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:shadow-lg hover:shadow-orange-950/20 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-surface)]'
                          >
                            Sign in to read
                          </Link>
                        )}
                    </div>
                </Container>
            </div>
        )
    }

  return (
    <div className='w-full py-10 sm:py-14'>
        <Container>
            <div className='mb-8 flex flex-col gap-2 sm:mb-10'>
              <p className='font-mono text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-primary)]'>Inkline journal</p>
              <h1 className='font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl'>Latest stories</h1>
              <p className='max-w-xl text-[var(--text-secondary)]'>Ideas, perspectives, and practical notes from our community of writers.</p>
            </div>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                {posts.map((post) => (
                    <div key={post.$id}>
                        <PostCard {...post} />
                    </div>
                ))}

            </div>
        </Container>
      
    </div>
  )
}

export default Home
