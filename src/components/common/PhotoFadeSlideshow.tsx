import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface PhotoFadeSlideshowProps {
  images: string[];
  alt: string;
  intervalMs?: number;
  className?: string;
  imgClassName?: string;
  hoverZoomClassName?: string;
}

export const PhotoFadeSlideshow: React.FC<PhotoFadeSlideshowProps> = ({
  images,
  alt,
  intervalMs = 4000,
  className = '',
  imgClassName = 'w-full h-full object-cover object-center',
  hoverZoomClassName = '',
}) => {
  const [step, setStep] = useState(0);

  const imagesKey = images.join('|');

  useEffect(() => {
    images.forEach((src) => {
      const preloader = new window.Image();
      preloader.src = src;
    });
  }, [imagesKey]);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setStep((prev) => prev + 1);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [images.length, intervalMs]);

  if (images.length === 0) return null;

  const activeIndex = step % images.length;
  const activeSrc = images[activeIndex];
  const fadeDurationSec = 1.1;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`relative w-full h-full ${hoverZoomClassName}`}>
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={`${activeSrc}-${step}`}
            src={activeSrc}
            alt={alt}
            loading="eager"
            decoding="async"
            initial={{ opacity: 0, scale: 1.04, zIndex: 2 }}
            animate={{ opacity: 1, scale: 1, zIndex: 2 }}
            exit={{
              opacity: 0,
              zIndex: 1,
              transition: {
                opacity: { duration: 0.3, delay: fadeDurationSec },
                zIndex: { duration: 0 },
              },
            }}
            transition={{
              opacity: { duration: fadeDurationSec, ease: [0.4, 0, 0.2, 1] },
              scale: { duration: Math.max(intervalMs / 1000, 3.2), ease: 'easeOut' },
            }}
            className={`absolute inset-0 will-change-[opacity,transform] ${imgClassName}`}
          />
        </AnimatePresence>
      </div>
    </div>
  );
};

