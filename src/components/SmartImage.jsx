import { useState, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * SmartImage
 * Renders an image when available, and gracefully falls back to a refined
 * luxury placeholder when the file has not yet been uploaded to `public/`.
 */
export default function SmartImage({
  src,
  alt,
  placeholderTitle,
  placeholderHint,
  className = '',
  icon: Icon = ImageIcon,
  aspectRatio,
  onClick,
}) {
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  const showPlaceholder = !src || hasError;

  return (
    <div
      className={`smart-image-frame ${showPlaceholder ? 'is-placeholder' : ''} ${
        onClick ? 'is-clickable' : ''
      } ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {!showPlaceholder ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="smart-image-img"
        />
      ) : (
        <div className="smart-image-placeholder">
          <div className="smart-image-icon-wrap">
            <Icon size={24} strokeWidth={1.6} />
          </div>
          <span className="smart-image-title">
            {placeholderTitle || alt || 'Image Placeholder'}
          </span>
          {(placeholderHint || src) && (
            <span className="smart-image-hint">
              {placeholderHint || `Upload at public${src}`}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
