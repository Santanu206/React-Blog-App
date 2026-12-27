import {Logo, LogoutBtn, Container} from '../index'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {

  const authStatus = useSelector((state) => state.auth.status)

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true,
      style: 'ghost'
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
      style: 'ghost'
    },
    {
      name: "Sign Up",
      slug: "/signup",
      active: !authStatus,
      style: 'primary'
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
      style: 'ghost'
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
      style: 'accent'
    }
  ]

  return (
    <header className='sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[rgba(244,236,225,0.85)] backdrop-blur-md'>
      <Container>
        <nav className='flex min-h-16 items-center gap-4'>
          <div className='shrink-0'>
            <Link to='/'>
              <Logo width='126px' />
            </Link>
          </div>
          <ul className='ml-auto flex flex-wrap items-center justify-end gap-1 sm:gap-2'>
            {navItems.map((item) => (
              item.active ? (
                <li key={item.name}>
                  <NavLink
                    to={item.slug}
                    className={({isActive}) => [
                      'inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                      item.style === 'primary'
                        ? 'bg-[var(--accent-primary)] text-[var(--text-primary)] shadow-lg shadow-orange-950/25 hover:bg-[var(--accent-hover)]'
                        : item.style === 'accent'
                          ? 'bg-[var(--accent-primary)] text-[var(--text-primary)] shadow-lg shadow-orange-950/25 hover:bg-[var(--accent-hover)]'
                          : isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]',
                    ].join(' ')}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ) : null
            ))}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
