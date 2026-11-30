import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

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
    src: '/assets/annual thanks_giving/IMG-20261019-WA0027_53479b0b.jpg',
    alt: 'Annual Thanksgiving Sanctuary Celebration',
  },
];

interface HeroBackgroundSlideshowProps {
  intervalMs?: number;
  zoom?: boolean;
}

export const HeroBackgroundSlideshow: React.FC<HeroBackgroundSlideshowProps> = ({
  intervalMs = 3500,
  zoom = false,
}) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    HERO_SLIDESHOW_IMAGES.forEach((photo) => {
      const preloader = new window.Image();
      preloader.src = photo.src;
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setStep((prev) => prev + 1);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs]);

  const activeIndex = step % HERO_SLIDESHOW_IMAGES.length;
  const activePhoto = HERO_SLIDESHOW_IMAGES[activeIndex];
  const fadeDurationSec = 1.1;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#17151C]">
      <AnimatePresence initial={false} mode="sync">
        <motion.img
          key={`${activePhoto.src}-${step}`}
          src={activePhoto.src}
          alt={activePhoto.alt}
          loading="eager"
          decoding="async"
          initial={{
            opacity: 0,
            scale: zoom ? 1.07 : 1.02,
            zIndex: 2,
          }}
          animate={{
            opacity: 1,
            scale: zoom ? 1.02 : 1,
            zIndex: 2,
          }}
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
          className="absolute inset-0 w-full h-full object-cover object-center will-change-[opacity,transform]"
        />
      </AnimatePresence>

      {/* Dark Translucent Multi-Layer Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#17151C] via-[#17151C]/85 to-[#17151C]/70 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-radial-gradient from-transparent via-[#4B3B72]/30 to-[#B5122B]/20 pointer-events-none" />
    </div>
  );
};

