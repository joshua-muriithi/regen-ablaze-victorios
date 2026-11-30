import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { EventPoster } from '../../types';

interface EventPostersSlideshowProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  titleClassName?: string;
  posters: EventPoster[];
  onSelectPoster?: (poster: EventPoster) => void;
  intervalMs?: number;
  emptyMessage?: string;
  statusBadge?: string;
  statusBadgeClassName?: string;
}

export const EventPostersSlideshow: React.FC<EventPostersSlideshowProps> = ({
  id = 'events-poster-slideshow',
  eyebrow,
  title = 'Event Posters',
  titleClassName = 'text-[#17151C]',
  posters,
  onSelectPoster,
  intervalMs = 3500,
  emptyMessage = 'No events scheduled yet.',
  statusBadge,
  statusBadgeClassName = 'bg-emerald-600 text-white',
}) => {
  const count = posters.length;

  const getVisibleCount = () => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    if (window.innerWidth < 1280) return 3;
    return 4;
  };

  const [visibleCount, setVisibleCount] = useState<number>(getVisibleCount);
  const [trackIndex, setTrackIndex] = useState<number>(count);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const resumeTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isScrollable = count > visibleCount;

  useEffect(() => {
    const onResize = () => {
      setVisibleCount(getVisibleCount());
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setIsTransitioning(false);
    setTrackIndex(count);
  }, [count]);

  const tripledPosters = useMemo(() => {
    if (count === 0) return [];
    return [...posters, ...posters, ...posters];
  }, [posters, count]);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 5000);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  // Auto-advance from right to left (incrementing trackIndex slides track leftward)
  useEffect(() => {
    if (!isScrollable || isPaused) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIsTransitioning(true);
      setTrackIndex((prev) => {
        if (prev >= count * 2) return count + 1;
        return prev + 1;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isScrollable, count, isPaused, intervalMs]);

  const handleNext = () => {
    if (!isScrollable) return;
    pauseTemporarily();
    setIsTransitioning(true);
    setTrackIndex((prev) => {
      if (prev >= count * 3 - visibleCount) return count;
      return prev + 1;
    });
  };

  const handlePrev = () => {
    if (!isScrollable) return;
    pauseTemporarily();
    setIsTransitioning(true);
    setTrackIndex((prev) => {
      if (prev <= 1) return count;
      return prev - 1;
    });
  };

  const handleTransitionEnd = () => {
    if (!isScrollable || count === 0) return;
    if (trackIndex >= count * 2) {
      setIsTransitioning(false);
      setTrackIndex((prev) => prev - count);
    } else if (trackIndex < count) {
      setIsTransitioning(false);
      setTrackIndex((prev) => prev + count);
    }
  };

  const currentDisplayIndex = count > 0 ? ((trackIndex % count) + count) % count : 0;

  const renderPosterCard = (poster: EventPoster, key: string) => (
    <button
      key={key}
      type="button"
      onClick={() => onSelectPoster && onSelectPoster(poster)}
      className="w-full text-left rounded-2xl bg-white border border-gray-200/80 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group/card flex flex-col cursor-pointer"
    >
      <div className="relative w-full aspect-[4/5] bg-[#17151C] overflow-hidden">
        <img
          src={poster.imageUrl}
          alt={`${poster.title} (${poster.date})`}
          loading="eager"
          decoding="async"
          className="w-full h-full object-contain group-hover/card:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
        {statusBadge && (
          <div
            className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md ${statusBadgeClassName}`}
          >
            {statusBadge}
          </div>
        )}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#17151C]/90 text-[#FBD560] text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
            <Calendar size={11} />
            <span>{poster.date}</span>
          </span>
        </div>
      </div>

      <div className="p-3.5 w-full">
        <h3 className="text-xs sm:text-sm font-bold font-['Cinzel'] text-[#17151C] line-clamp-1 group-hover/card:text-[#B5122B] transition-colors">
          {poster.title}
        </h3>
        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-gray-500">
          <MapPin size={11} className="text-[#B5122B] shrink-0" />
          <span className="truncate">{poster.venue}</span>
        </div>
      </div>
    </button>
  );

  return (
    <div
      id={id}
      className="mb-14 last:mb-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Header Row with Arrow Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          {eyebrow && (
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-1.5">
              {eyebrow}
            </span>
          )}
          <h2 className={`text-2xl sm:text-3xl font-extrabold font-['Cinzel'] uppercase ${titleClassName}`}>
            {title}
          </h2>
        </div>

        {isScrollable && (
          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <span className="text-xs font-semibold text-gray-500 mr-1 tabular-nums">
              {currentDisplayIndex + 1} / {count}
            </span>
            <button
              id={`${id}-prev-btn`}
              type="button"
              onClick={handlePrev}
              aria-label="Scroll posters left"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#17151C] text-[#17151C] hover:text-[#FBD560] border border-gray-200 hover:border-[#17151C] shadow-sm transition-all flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              id={`${id}-next-btn`}
              type="button"
              onClick={handleNext}
              aria-label="Scroll posters right"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#B5122B] text-[#17151C] hover:text-white border border-gray-200 hover:border-[#B5122B] shadow-sm transition-all flex items-center justify-center cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {count === 0 ? (
        <div className="text-center py-14 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
          <Calendar size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-sm text-gray-500">{emptyMessage}</p>
        </div>
      ) : !isScrollable ? (
        <div className="flex flex-wrap -mx-2.5">
          {posters.map((poster) => (
            <div
              key={poster.id}
              className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 px-2.5 mb-5 box-border"
            >
              {renderPosterCard(poster, poster.id)}
            </div>
          ))}
        </div>
      ) : (
        /* Carousel Viewport (Strict overflow-hidden: NO scrollbar) */
        <div className="relative group/carousel">
          {/* Floating Side Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous poster"
            className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-[#17151C] text-[#17151C] hover:text-[#FBD560] border border-gray-200/80 shadow-xl backdrop-blur-sm items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Floating Side Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next poster"
            className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-[#B5122B] text-[#17151C] hover:text-white border border-gray-200/80 shadow-xl backdrop-blur-sm items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>

          <div
            className="overflow-hidden w-full select-none"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (Math.abs(deltaX) > 40) {
                if (deltaX < 0) {
                  handleNext();
                } else {
                  handlePrev();
                }
              }
            }}
          >
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(-${(trackIndex * 100) / visibleCount}%, 0, 0)`,
                transition: isTransitioning
                  ? 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'none',
              }}
              className="flex will-change-transform"
            >
              {tripledPosters.map((poster, idx) => (
                <div
                  key={`${poster.id}-${idx}`}
                  style={{ flex: `0 0 ${100 / visibleCount}%` }}
                  className="px-2.5 box-border"
                >
                  {renderPosterCard(poster, `${poster.id}-${idx}`)}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
