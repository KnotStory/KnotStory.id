import Placeholder from './Placeholder'
import { resolveImage } from '../lib/assets'
import { heroPhotoFor } from '../data/heroSlides'

// Priority: admin-uploaded image > real catalog photo (src/assets/products/<slug>.jpg) > the hero photo that shares the
// product's slug (flower-garden, pastel-ribbon, pearl-garden, cherry-blossom) > placeholder illustration.
export default function ProductImage({ product, className = 'aspect-[4/5] w-full', sizes = '(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw' }) {
  const src = product.image || resolveImage(product)
  if (src) return <img src={src} alt={product.alt || product.name} loading="lazy" decoding="async" className={`object-cover ${className}`} />
  const photo = heroPhotoFor(product.slug)
  if (photo) {
    return (
      <img src={photo.img} srcSet={`${photo.img720} 720w, ${photo.img} 1278w`} sizes={sizes} width={photo.w} height={photo.h} alt={`${product.name}: ${photo.alt}`}
        loading="lazy" decoding="async" className={`object-cover ${className}`} style={{ objectPosition: '70% 50%' }} />
    )
  }
  return <Placeholder tone={product.tone} shape={product.shape} label={product.name} className={className} />
}
