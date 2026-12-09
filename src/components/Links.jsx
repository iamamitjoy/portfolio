import Icon from './Icons'
import { MAILTO, social } from '../data/site'

export function ExternalLink({
  href,
  children,
  className = '',
  title,
  ...props
}) {
  if (!href) {
    return <span className={className}>{children}</span>
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title={title}
      {...props}
    >
      {children}
    </a>
  )
}

export function SocialLinks({ className = 'social-row' }) {
  return (
    <div className={className}>
      {social.map(({ label, url }) => (
        <ExternalLink
          key={label}
          href={url}
          aria-label={`${label} (opens in new tab)`}
          title={label}
        >
          <Icon name={label.toLowerCase()} />
        </ExternalLink>
      ))}
      <a href={MAILTO} aria-label="Send email to Amit Paul Joy" title="Send email">
        <Icon name="email" />
      </a>
    </div>
  )
}