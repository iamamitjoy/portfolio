import Icon from './Icons'
import { handlePointerMove } from '../lib/tiles'

export default function Button({
  variant = 'primary',
  icon,
  iconPosition = 'start',
  external = false,
  children,
  ...props
}) {
  const iconEl = icon && (
    <span className={`button-icon ${iconPosition}`} aria-hidden="true">
      <Icon name={icon} />
    </span>
  )

  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <a
      className={`button ${variant}`}
      onPointerMove={handlePointerMove}
      {...externalProps}
      {...props}
    >
      {iconPosition === 'start' && iconEl}
      <span>
        {children}
        {external && <span className="visually-hidden"> (opens in new tab)</span>}
      </span>
      {iconPosition === 'end' && iconEl}
    </a>
  )
}
