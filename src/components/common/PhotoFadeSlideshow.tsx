import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface PhotoFadeSlideshowProps {
  images: string[];
  alt: string;
  intervalMs?: number;
  fadeDurationSec?: number;
  className?: string;
  imgClassName?: string;
  hoverZoomClassName?: string;
}

const preloadAndDecode = (src: string): Promise<void> =>
  new Promise((resolve) => {
    const img = new window.Image();
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(done);
      } else {
        done();
      }
    }
  });

export const PhotoFadeSlideshow: React.FC<PhotoFadeSlideshowProps> = ({
  images,
  alt,
  intervalMs = 4000,
  fadeDurationSec = 1.8,
  className = '',
  imgClassName = 'w-full h-full object-cover object-center',
  hoverZoomClassName = '',
}) => {
  const [slide, setSlide] = useState<{ step: number; prevSrc: string | null }>({
    step: 0,
    prevSrc: null,
  });

  const imagesKey = images.join('|');

  useEffect(() => {
    images.slice(0, 2).forEach((src) => {
      void preloadAndDecode(src);
    });
  }, [imagesKey]);

  useEffect(() => {
    if (images.length <= 1) return;
    let cancelled = false;
    let onVisible: (() => void) | null = null;

    const currentIdx = slide.step % images.length;
    const nextIdx = (slide.step + 1) % images.length;
    const currentSrc = images[currentIdx];
    const nextSrc = images[nextIdx];

    const readyPromise = preloadAndDecode(nextSrc);

    const advance = () => {
      if (cancelled) return;
      setSlide({ step: slide.step + 1, prevSrc: currentSrc });
    };

    const timer = window.setTimeout(async () => {
      await readyPromise;
      if (cancelled) return;
      if (document.hidden) {
        onVisible = () => {
          if (!document.hidden && !cancelled) {
            if (onVisible) document.removeEventListener('visibilitychange', onVisible);
            advance();
          }
        };
        document.addEventListener('visibilitychange', onVisible);
        return;
      }
      advance();
    }, intervalMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (onVisible) {
        document.removeEventListener('visibilitychange', onVisible);
      }
    };
  }, [slide.step, imagesKey, intervalMs]);

  if (images.length === 0) return null;

  const activeIndex = slide.step % images.length;
  const activeSrc = images[activeIndex];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`relative w-full h-full ${hoverZoomClassName}`}>
        {slide.prevSrc && (
          <img
            src={slide.prevSrc}
            alt={alt}
            loading="eager"
            decoding="sync"
            aria-hidden="true"
            style={{ zIndex: 1 }}
            className={`absolute inset-0 pointer-events-none ${imgClassName}`}
          />
        )}

        <motion.div
          key={`${activeSrc}-${slide.step}`}
          initial={slide.step === 0 ? false : { opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            opacity: { duration: fadeDurationSec, ease: [0.37, 0, 0.63, 1] },
            scale: { duration: Math.max(intervalMs / 1000, 4.0), ease: 'easeOut' },
          }}
          style={{ zIndex: 2 }}
          className="absolute inset-0 will-change-[opacity,transform]"
        >
          <img
            src={activeSrc}
            alt={alt}
            loading="eager"
            decoding="sync"
            className={imgClassName}
          />
        </motion.div>
      </div>
    </div>
  );
};


