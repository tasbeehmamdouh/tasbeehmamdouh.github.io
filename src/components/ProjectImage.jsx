export function ProjectImage({
  src,
  alt,
  width = 1600,
  height = 900,
  priority = false,
  sizes = '(max-width: 767px) 100vw, (max-width: 1199px) 92vw, 800px',
  className = '',
}) {
  const webp800 = src.replace(/-\d+\.(jpg|webp|png)$/, '-800.webp').replace(/\.(jpg|png)$/, '-800.webp');
  const webp1600 = src.replace(/-\d+\.(jpg|webp|png)$/, '-1600.webp').replace(/\.(jpg|png)$/, '-1600.webp');

  return (
    <picture>
      <source type="image/webp" srcSet={`${webp800} 800w, ${webp1600} 1600w`} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
