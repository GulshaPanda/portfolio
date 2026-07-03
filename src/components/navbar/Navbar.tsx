import { useEffect, useState } from 'react'

import { CONNECT_EMAIL, NAV_LINKS } from './constants'
import './navbar.css'

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {open ? (
        <path
          d="M6 6L18 18M18 6L6 18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path
            d="M4 7H20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4 12H20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4 17H20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  )
}

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string
  onNavigate?: () => void
}) {
  return (
    <ul className={`navbar-nav flex list-none items-center gap-12 p-0 m-0 ${className ?? ''}`}>
      {NAV_LINKS.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="nav-link text-base font-medium"
            onClick={onNavigate}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

function ConnectButton({ className }: { className?: string }) {
  return (
    <a
      href={`mailto:${CONNECT_EMAIL}`}
      className={`pill-btn text-base font-medium ${className ?? ''}`}
    >
      Connect
    </a>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#262D67]">
      <div className="mx-auto max-w-[1440px] px-4 pt-5 md:px-5 lg:px-12">
        <div className="flex h-20 items-center justify-between">
          <a href="#home" className="no-underline">
            <div className="logo">
              <div className="logo-by">By</div>
              <div className="logo-name">Gulsha Panda</div>
            </div>
          </a>

          <nav className="hidden items-center gap-12 md:flex" aria-label="Main navigation">
            <NavLinks />
            <ConnectButton />
          </nav>

          <button
            type="button"
            className="flex cursor-pointer items-center justify-center border-0 bg-transparent p-2 text-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <HamburgerIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="navbar-nav border-t border-white/10 bg-[#262D67] px-4 pb-8 pt-6 md:hidden md:px-5"
          aria-label="Mobile navigation"
        >
          <ul className="flex list-none flex-col gap-6 p-0 m-0">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="nav-link text-base font-medium"
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <ConnectButton className="w-full" />
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
