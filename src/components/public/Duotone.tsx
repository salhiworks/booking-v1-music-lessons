import type { SiteImage } from '@/data/images'

/** A square photo printed in two inks, petrol on salmon, like a record sleeve. Any color photo works. */
export function Duotone({ image, className = '', eager = false }: { image: SiteImage; className?: string; eager?: boolean }) {
  return (
    <div className={`duo ${className}`}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.sizes}
        width={image.size}
        height={image.size}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding={eager ? 'sync' : 'async'}
      />
    </div>
  )
}
