import {useEffect, useState} from 'react'
import {Container, Button} from '../index'
import { useNavigate, useParams, Link } from 'react-router-dom'
import appwriteService from '../../appwrite/config'
import { useSelector } from 'react-redux'
import parse from 'html-react-parser'


export default function Post() {
    const [post, setPost] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData)
    const isAuthor = post && userData ? post.userId === userData.$id : false

    useEffect(() => {
        if(slug){
            appwriteService.getPost(slug).then((post) => {
                if(post){
                    setPost(post)
                }   
                else {
                    navigate('/')
                }
            })
        }
        else{
            navigate('/')
        }
    }, [slug, navigate])

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if(status){
                appwriteService.deleteFile(post.featuredImage);
                navigate('/');
            }
        })
    }

  return post ? (
    <div className='py-10 sm:py-14'>
        <Container>
            <article className='mx-auto max-w-4xl'>
            <div className='relative mb-7 w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-xl shadow-black/25'>
                <img src={appwriteService.getFileUrl(post.featuredImage)} alt={post.title} className='aspect-video w-full rounded-xl object-cover' />

                {isAuthor && (
                    <div className='absolute right-5 top-5 flex gap-2'>
                        <Link to={`/edit-post/${post.$id}`}>
                            <Button bgColor='bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]'>
                                Edit
                            </Button>
                        </Link>
                        <Button bgColor='bg-[var(--danger)] hover:bg-[#c94747]' onClick={deletePost}>
                            Delete
                        </Button>
                    </div>
                )}
            </div>
            <div className='mb-7 w-full border-b border-[var(--border-subtle)] pb-7'>
                <p className='font-mono mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-primary)]'>Story</p>
                <h1 className='font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl'>
                    {post.title}
                </h1>
            </div>
            <div className='browser-css'>
                {parse(post.content)}
            </div>
            </article>
        </Container>
    </div>           
  ) : null
}
