import images from '../data/images'
import './Illustration.css'

// Shows an image from src/assets, or a plain grey box while the file is missing.
export default function Illustration({ name, width, height, alt, eager = false, className = '' }) {
  const src = images[name]
  const classes = `illustration ${className}`
  // The fixed ratio keeps the layout stable even if a file has other proportions.
  const style = { '--image-width': `${width}px`, aspectRatio: `${width} / ${height}` }

  if (!src) {
    const label = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true }
    return (
      <div
        className={`${classes} illustration--missing`}
        style={style}
        {...label}
      />
    )
  }

  return (
    <img
      className={classes}
      style={style}
      src={src}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
    />
  )
}
