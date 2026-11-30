import React, { useEffect, useState } from 'react';

interface PhotoFadeSlideshowProps {
  images: string[];
  alt: string;
  intervalMs?: number;
  className?: string;
  imgClassName?: string;
}

export const PhotoFadeSlideshow: React.FC<PhotoFadeSlideshowProps> = ({
  images,
  alt,
  intervalMs = 4000,
  className = '',
  imgClassName = 'w-full h-full object-cover object-center',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {images.map((src, idx) => {
        const isActive = idx === activeIndex;
        return (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt={alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${imgClassName} ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
        );
      })}
    </div>
  );
};
