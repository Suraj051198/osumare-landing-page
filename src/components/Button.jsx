import './Button.css'

// Renders a link when href is given, otherwise a submit button.
export default function Button({ children, href, size = 'medium' }) {
  const className = `button button--${size}`

  if (href) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} type="submit">
      {children}
    </button>
  )
}
