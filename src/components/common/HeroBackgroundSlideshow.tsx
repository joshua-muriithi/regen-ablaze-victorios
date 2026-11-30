import React, { useEffect, useState } from 'react';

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
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDESHOW_IMAGES.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {HERO_SLIDESHOW_IMAGES.map((photo, index) => {
        const isActive = index === activeIndex;
        return (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
              zoom ? 'transform scale-105' : ''
            } ${isActive ? 'opacity-100' : 'opacity-0'}`}
          />
        );
      })}

      {/* Dark Translucent Multi-Layer Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#17151C] via-[#17151C]/85 to-[#17151C]/70 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#4B3B72]/30 to-[#B5122B]/20 pointer-events-none" />
    </div>
  );
};
