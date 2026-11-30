import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const HERO_SLIDESHOW_IMAGES = [
  {
    src: '/assets/photos/fellowship/fellowship-091.jpg',
    alt: 'Ablaze Victorious Generation Worship and Prayer',
  },
  {
    src: '/assets/indoor_photos/WhatsApp Image 2026-09-01 at 11.13.13 (9).jpeg',
    alt: 'Ablaze Worship Choir Leading Praise',
  },
  {
    src: '/assets/indoor_photos/WhatsApp Image 2026-09-02 at 12.06.48.jpeg',
    alt: 'Sanctuary Altar Intercession',
  },
  {
    src: '/assets/crusade_missions/WhatsApp Image 2026-09-01 at 11.04.24 (2).jpeg',
    alt: 'Ablaze Open-Air Crusade and Missions',
  },
  {
    src: '/assets/street_worship/IMG-20261019-WA0071_7f209309.jpg',
    alt: 'Street Worship Evangelism',
  },
  {
    src: '/assets/annual thanks_giving/IMG-20261019-WA0029_8b5b27d7.jpg',
    alt: 'Annual Thanksgiving Sanctuary Celebration',
  },
];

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

interface HeroBackgroundSlideshowProps {
  intervalMs?: number;
  fadeDurationSec?: number;
  zoom?: boolean;
}

export const HeroBackgroundSlideshow: React.FC<HeroBackgroundSlideshowProps> = ({
  intervalMs = 3500,
  fadeDurationSec = 1.6,
  zoom = false,
}) => {
  const [slide, setSlide] = useState<{
    step: number;
    prevPhoto: { src: string; alt: string } | null;
  }>({
    step: 0,
    prevPhoto: null,
  });

  useEffect(() => {
    HERO_SLIDESHOW_IMAGES.forEach((photo) => {
      void preloadAndDecode(photo.src);
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    let onVisible: (() => void) | null = null;

    const currentIdx = slide.step % HERO_SLIDESHOW_IMAGES.length;
    const nextIdx = (slide.step + 1) % HERO_SLIDESHOW_IMAGES.length;
    const currentPhoto = HERO_SLIDESHOW_IMAGES[currentIdx];
    const nextPhoto = HERO_SLIDESHOW_IMAGES[nextIdx];

    const readyPromise = preloadAndDecode(nextPhoto.src);

    const advance = () => {
      if (cancelled) return;
      setSlide({ step: slide.step + 1, prevPhoto: currentPhoto });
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
  }, [slide.step, intervalMs]);

  const activeIndex = slide.step % HERO_SLIDESHOW_IMAGES.length;
  const activePhoto = HERO_SLIDESHOW_IMAGES[activeIndex];
  const restingScale = zoom ? 1.02 : 1;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#17151C]">
      {slide.prevPhoto && (
        <img
          src={slide.prevPhoto.src}
          alt={slide.prevPhoto.alt}
          loading="eager"
          decoding="sync"
          aria-hidden="true"
          style={{ zIndex: 1, transform: `scale(${restingScale})` }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      )}

      <motion.div
        key={`${activePhoto.src}-${slide.step}`}
        initial={
          slide.step === 0
            ? false
            : { opacity: 0, scale: zoom ? 1.065 : 1.02 }
        }
        animate={{
          opacity: 1,
          scale: restingScale,
        }}
        transition={{
          opacity: { duration: fadeDurationSec, ease: [0.37, 0, 0.63, 1] },
          scale: { duration: Math.max(intervalMs / 1000, 3.5), ease: 'easeOut' },
        }}
        style={{ zIndex: 2 }}
        className="absolute inset-0 will-change-[opacity,transform]"
      >
        <img
          src={activePhoto.src}
          alt={activePhoto.alt}
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Dark Translucent Multi-Layer Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#17151C] via-[#17151C]/85 to-[#17151C]/70 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-radial-gradient from-transparent via-[#4B3B72]/30 to-[#B5122B]/20 pointer-events-none" />
    </div>
  );
};


