import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react'

/** Optimized image component with cache-aware instant display and soft fallback placeholder. */
export default function Img({
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  decoding = 'async',
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
    const el = imgRef.current
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [src])

  if (!src || failed) {
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-navy-800 to-navy-900 ${className}`} role="img" aria-label={alt}>
        <img src="/media/seed/crest-transparent.webp" alt="" className="h-1/3 max-h-24 w-auto opacity-30" />
      </div>
    )
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-300 ease-out ${loaded ? 'opacity-100' : 'opacity-0'}`}
      {...rest}
    />
  )
}
