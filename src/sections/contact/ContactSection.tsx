import { CONNECT_EMAIL } from '@/components/navbar/constants'

import { CONTACT_SOCIAL_LINKS } from './constants'
import './contact.css'

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 8.5H3.5V20.5H6.5V8.5ZM5 3.5C3.895 3.5 3 4.395 3 5.5C3 6.605 3.895 7.5 5 7.5C6.105 7.5 7 6.605 7 5.5C7 4.395 6.105 3.5 5 3.5ZM9 8.5H12V10.05C12.525 9.05 13.675 8.25 15.25 8.25C18.45 8.25 20 10.15 20 13.65V20.5H17V14.15C17 12.45 16.55 11.5 15.15 11.5C13.95 11.5 13.25 12.25 13 13C12.925 13.25 12.9 13.65 12.9 14.05V20.5H9V8.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6.5H20C21.1 6.5 22 7.4 22 8.5V16.5C22 17.6 21.1 18.5 20 18.5H4C2.9 18.5 2 17.6 2 16.5V8.5C2 7.4 2.9 6.5 4 6.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 8L12 13.5L21 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const socialIcons = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: EmailIcon,
} as const

export function ContactSection() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact__container">
        <div className="contact__content">
          <span className="contact__eyebrow">Contact</span>
          <h2 id="contact-heading" className="contact__heading">
            Let&apos;s build something meaningful.
          </h2>
          <p className="contact__text">
            Whether it&apos;s product strategy, an APM opportunity, or simply talking about
            products, I&apos;d love to connect.
          </p>

          <a
            href={`mailto:${CONNECT_EMAIL}`}
            className="pill-btn contact__cta"
          >
            Let&apos;s Connect
            <span className="contact__cta-arrow" aria-hidden="true">
              →
            </span>
          </a>

          <ul className="contact__social">
            {CONTACT_SOCIAL_LINKS.map(({ id, label, href }) => {
              const Icon = socialIcons[id]
              return (
                <li key={id}>
                  <a
                    href={href}
                    className="contact__social-link"
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="contact__footer">
          <p className="contact__copyright">© 2026 Gulsha Panda</p>
          <p className="contact__credit">Designed and built with care.</p>
        </div>
      </div>
    </section>
  )
}
