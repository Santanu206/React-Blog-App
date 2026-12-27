import {Link} from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <Link to="/" className="inline-flex">
            <Logo width="126px" />
          </Link>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Thoughtful stories for curious minds.
          </p>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          &copy; 2026 Inkline. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
