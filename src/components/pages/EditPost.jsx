import {useState, useEffect} from 'react'
import {Container, PostForm} from '../index'
import appwriteService from '../../appwrite/config'
import { useNavigate, useParams } from 'react-router-dom'


function EditPost() {
    const [post, setPost] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()
    useEffect(() => {
        if(slug){
            appwriteService.getPost(slug).then((post) => (
                setPost(post)
            ))
        }
        else{
            navigate('/')
        }
    }, [slug, navigate])
  return (
    post ? (
        <div className='py-10 sm:py-14'>
          <Container>
            <div className='mb-8'>
              <p className='font-mono text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-primary)]'>Creator studio</p>
              <h1 className='font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]'>Edit post</h1>
              <p className='mt-2 text-[var(--text-secondary)]'>Refine your story and publish the latest version.</p>
            </div>
            <PostForm post={post} />
          </Container>
        </div>
    ) : null
  )
}

export default EditPost
