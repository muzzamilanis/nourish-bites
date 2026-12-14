// <img> with a 600px-wide variant for phones. Every photo in public/img has a "-600.webp" sibling.
export default function Img({ src, width, height, alt, sizes = '(max-width: 860px) 100vw, 50vw', priority, ...rest }) {
  const small = src.replace(/\.webp$/, '-600.webp')
  return (
    <img
      src={src}
      srcSet={width > 600 ? `${small} 600w, ${src} ${width}w` : undefined}
      sizes={width > 600 ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
      decoding="async"
      {...rest}
    />
  )
}
