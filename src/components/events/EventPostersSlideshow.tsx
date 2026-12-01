import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Image as ImageIcon, MapPin, Volume2, VolumeX } from 'lucide-react';
import { EventPoster } from '../../types';

interface PosterCardProps {
  poster: EventPoster;
  statusBadge?: string;
  statusBadgeClassName: string;
  onSelectPoster?: (poster: EventPoster) => void;
}

const PosterCard: React.FC<PosterCardProps> = ({
  poster,
  statusBadge,
  statusBadgeClassName,
  onSelectPoster,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [showPromoVideo, setShowPromoVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    setHasEnteredView(false);
    setShowPromoVideo(false);

    if (!poster.promoVideoUrl || !cardRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [poster.id, poster.promoVideoUrl]);

  useEffect(() => {
    if (!hasEnteredView || !poster.promoVideoUrl) return;
    const timer = window.setTimeout(() => {
      setShowPromoVideo(true);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [hasEnteredView, poster.promoVideoUrl]);

  useEffect(() => {
    if (!showPromoVideo || !videoRef.current) return;
    videoRef.current.muted = isMuted;
    void videoRef.current.play().catch(() => {});
  }, [showPromoVideo, isMuted]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectPoster?.(poster);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const toggleFlyerView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowPromoVideo((prev) => !prev);
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onSelectPoster && onSelectPoster(poster)}
      onKeyDown={handleKeyDown}
      className="w-full text-left rounded-2xl bg-white border border-gray-200/80 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group/card flex flex-col cursor-pointer"
    >
      <div className="relative w-full aspect-[4/5] bg-[#17151C] overflow-hidden">
        {showPromoVideo && poster.promoVideoUrl ? (
          <video
            ref={videoRef}
            src={poster.promoVideoUrl}
            poster={poster.imageUrl}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            className="w-full h-full object-contain bg-[#17151C]"
          />
        ) : (
          <img
            src={poster.imageUrl}
            alt={`${poster.title} (${poster.date})`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-contain group-hover/card:scale-[1.03] transition-transform duration-500"
          />
        )}

        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

        {statusBadge && (
          <div
            className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md ${statusBadgeClassName}`}
          >
            {statusBadge}
          </div>
        )}

        {poster.promoVideoUrl && showPromoVideo && (
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
            <button
              type="button"
              onClick={toggleFlyerView}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#17151C]/85 hover:bg-[#17151C] text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm border border-white/15 cursor-pointer"
              aria-label="Show event flyer"
            >
              <ImageIcon size={11} className="text-[#FBD560]" />
              <span>Flyer</span>
            </button>
          </div>
        )}

        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#17151C]/90 text-[#FBD560] text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
            <Calendar size={11} />
            <span>{poster.date}</span>
          </span>

          {poster.promoVideoUrl && showPromoVideo && (
            <button
              type="button"
              onClick={toggleMute}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#17151C]/90 hover:bg-black text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm border border-white/15 cursor-pointer z-10"
              aria-label={isMuted ? 'Unmute promo video' : 'Mute promo video'}
            >
              {isMuted ? (
                <>
                  <VolumeX size={11} className="text-[#FBD560]" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <Volume2 size={11} className="text-[#FBD560]" />
                  <span>Sound</span>
                </>
              )}
            </button>
          )}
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
    </div>
  );
};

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
  hideHeader?: boolean;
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
  hideHeader = false,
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

  const renderPosterCard = (poster: EventPoster, key: string) => (
    <PosterCard
      key={key}
      poster={poster}
      statusBadge={statusBadge}
      statusBadgeClassName={statusBadgeClassName}
      onSelectPoster={onSelectPoster}
    />
  );

  return (
    <div
      id={id}
      className="mb-14 last:mb-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Section Heading */}
      {!hideHeader && (
        <div className="mb-6 text-center">
          {eyebrow && (
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-1.5">
              {eyebrow}
            </span>
          )}
          <h2 className={`text-2xl sm:text-3xl font-extrabold font-['Cinzel'] uppercase ${titleClassName}`}>
            {title}
          </h2>
        </div>
      )}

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
          {/* Floating Side Left Arrow (camouflaged on photo edge) */}
          <button
            id={`${id}-prev-btn`}
            type="button"
            onClick={handlePrev}
            aria-label="Previous poster"
            className="flex absolute left-4 top-[40%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/25 hover:bg-black/60 text-white/85 hover:text-white border border-white/15 backdrop-blur-md shadow-lg items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Floating Side Right Arrow (camouflaged on photo edge) */}
          <button
            id={`${id}-next-btn`}
            type="button"
            onClick={handleNext}
            aria-label="Next poster"
            className="flex absolute right-4 top-[40%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/25 hover:bg-black/60 text-white/85 hover:text-white border border-white/15 backdrop-blur-md shadow-lg items-center justify-center transition-all cursor-pointer"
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
