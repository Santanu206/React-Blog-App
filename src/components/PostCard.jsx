import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage, featured = false}) {
  const imageUrl = appwriteService.getFileUrl(featuredImage)

  return (
    <Link to={`/post/${$id}`} className='group block h-full'>
        <article className={`h-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-lg hover:shadow-orange-950/20 ${featured ? '' : ''}`}>
            <div className={`overflow-hidden bg-[var(--bg-canvas)] ${featured ? 'aspect-video' : 'aspect-video'}`}>
                {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={title}
                      className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
                    />
                ) : (
                    <div className='flex h-full items-center justify-center bg-gradient-to-br from-[rgba(184,90,43,0.16)] via-[var(--bg-surface-hover)] to-[var(--bg-canvas)] text-sm font-medium text-[var(--text-secondary)]'>
                      No image
                    </div>
                )}
            </div>
            <div className={featured ? 'p-5 sm:p-6' : 'p-4'}>
              <h2 className={`line-clamp-2 font-display font-semibold text-[var(--text-primary)] ${featured ? 'text-xl' : 'text-lg'}`}>
                {title}
              </h2>
            </div>
        </article>
    </Link>
  )
}

export default PostCard
