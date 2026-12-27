import {Container, PostForm} from '../index'

function AddPost() {
  return (
    <div className='py-10 sm:py-14'>
      <Container>
        <div className='mb-8'>
          <p className='font-mono text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-primary)]'>Creator studio</p>
          <h1 className='font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]'>Add post</h1>
          <p className='mt-2 text-[var(--text-secondary)]'>Shape an idea into something worth sharing.</p>
        </div>
        <PostForm />
      </Container>
    </div>
  )
}

export default AddPost
