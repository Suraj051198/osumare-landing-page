// Finds images in src/assets by file name, so adding "logo.webp" there is enough to show it.
const files = import.meta.glob('../assets/*.{webp,png,jpg,svg}', {
  eager: true,
  import: 'default',
})

const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().split('.')[0], url]),
)

export default images
