// Auto-discovers real product photos in src/assets/products/<slug>.(jpg|jpeg|png|webp).
// If a file for a product's slug exists it replaces the placeholder everywhere. No code change needed.
const files = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

export function resolveImage(product) {
  const key = Object.keys(files).find((f) => f.split('/').pop().replace(/\.[^.]+$/, '') === product.slug)
  return key ? files[key] : null
}
