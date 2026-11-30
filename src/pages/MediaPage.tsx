import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Volume2,
  Image as ImageIcon,
  Video,
  Radio,
  X,
  Download,
  Flame,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { MediaItem, GalleryPhoto, PageRoute } from '../types';
import {
  MEDIA_DATA,
  GALLERY_PHOTOS,
  YOUTUBE_CHANNEL_URL,
  SOCIAL_MEDIA_CHANNELS
} from '../data/mockData';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';
import { SocialPlatformIcon } from '../components/common/SocialPlatformIcon';

const FACEBOOK_CHANNEL_URL =
  SOCIAL_MEDIA_CHANNELS.find((s) => s.platform === 'Facebook')?.url ||
  'https://www.facebook.com/search/top?q=ABLAZ%20VICTORIOUS%20GENERATION';
const YOUTUBE_LIVE_URL = `${YOUTUBE_CHANNEL_URL}/live`;

interface GalleryGroupConfig {
  id: GalleryPhoto['category'];
  label: string;
}

const GALLERY_GROUPS: GalleryGroupConfig[] = [
  { id: 'worship', label: 'Monthly Worship Experiences' },
  { id: 'fellowship', label: 'Wednesday Fellowships' },
  { id: 'mission', label: 'Missions & Outreaches' },
  { id: 'family', label: 'Beyond the Wedding Day' },
];

const CategorySlidingCard: React.FC<{
  label: string;
  photos: GalleryPhoto[];
  onClick: () => void;
  intervalMs?: number;
}> = ({ label, photos, onClick, intervalMs = 3800 }) => {
  const count = photos.length;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const loopedPhotos = useMemo(() => {
    if (count === 0) return [];
    if (count === 1) return photos;
    return [...photos, photos[0]];
  }, [photos, count]);

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIsTransitioning(true);
      setSlideIndex((prev) => (prev >= count ? 1 : prev + 1));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [count, isPaused, intervalMs]);

  const handleTransitionEnd = () => {
    if (count > 1 && slideIndex >= count) {
      setIsTransitioning(false);
      setSlideIndex(0);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full text-left rounded-2xl bg-white border border-gray-200/80 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group/card flex flex-col cursor-pointer"
    >
      <div className="relative w-full aspect-[4/5] bg-[#17151C] overflow-hidden">
        <div
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(-${slideIndex * 100}%, 0, 0)`,
            transition: isTransitioning
              ? 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
          className="flex w-full h-full will-change-transform"
        >
          {loopedPhotos.map((photo, idx) => (
            <div key={`${photo.id}-${idx}`} className="w-full h-full shrink-0">
              <img
                src={photo.imageUrl}
                alt={label}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top group-hover/card:scale-[1.03] transition-transform duration-500"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none" />
      </div>

      <div className="p-4 w-full">
        <h3 className="text-sm font-bold font-['Cinzel'] text-[#17151C] group-hover/card:text-[#B5122B] transition-colors line-clamp-1">
          {label}
        </h3>
      </div>
    </button>
  );
};

interface MediaPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const MediaPage: React.FC<MediaPageProps> = ({ onNavigate: _onNavigate }) => {
  const [activeMediaTab, setActiveMediaTab] = useState<'gallery' | 'video' | 'audio'>('gallery');
  const [openedGalleryCategory, setOpenedGalleryCategory] = useState<GalleryPhoto['category'] | null>(null);
  const [isLiveStreamModalOpen, setIsLiveStreamModalOpen] = useState<boolean>(false);

  // Selected video for modal player
  const [selectedVideo, setSelectedVideo] = useState<MediaItem | null>(null);
  // Selected photo for gallery lightbox
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const videoItems = useMemo(
    () => MEDIA_DATA.filter((m) => m.type === 'video'),
    []
  );

  const activeCategoryPhotos = useMemo(() => {
    if (!openedGalleryCategory) return [];
    return GALLERY_PHOTOS.filter((p) => p.category === openedGalleryCategory);
  }, [openedGalleryCategory]);

  const stepLightbox = (delta: number) => {
    if (!selectedPhoto || activeCategoryPhotos.length === 0) return;
    const idx = activeCategoryPhotos.findIndex((p) => p.id === selectedPhoto.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + activeCategoryPhotos.length) % activeCategoryPhotos.length;
    setSelectedPhoto(activeCategoryPhotos[nextIdx]);
  };

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto, activeCategoryPhotos]);

  return (
    <div id="media-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header Banner */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center py-16 bg-[#17151C] text-white text-center overflow-hidden">
        <HeroBackgroundSlideshow />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Radio size={14} />
            <span>Digital</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase text-center leading-tight">
            <span className="block">Media</span>
            <span className="block">&amp;</span>
            <span className="block">Gallery</span>
          </h1>
          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed tracking-wide">
            Stream. Explore.
          </p>
        </div>
      </section>

      {/* Media Type Navigation Tabs (Single horizontal line on mobile and desktop) */}
      <section className="py-5 sm:py-8 bg-white border-b border-gray-200/80 sticky top-[68px] sm:top-[76px] lg:top-[84px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex flex-nowrap items-center justify-center gap-1 p-1 sm:p-1.5 rounded-2xl bg-[#F7F5FA] border border-gray-200/70 shadow-inner w-full sm:w-auto">
              <button
                id="media-tab-gallery"
                type="button"
                onClick={() => {
                  setActiveMediaTab('gallery');
                  setOpenedGalleryCategory(null);
                }}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-6 py-2.5 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  activeMediaTab === 'gallery'
                    ? 'bg-[#17151C] text-[#FBD560] shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <ImageIcon size={14} className="shrink-0 sm:w-4 sm:h-4" />
                <span>Photo Gallery</span>
              </button>

              <button
                id="media-tab-videos"
                type="button"
                onClick={() => setActiveMediaTab('video')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-6 py-2.5 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  activeMediaTab === 'video'
                    ? 'bg-[#B5122B] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Video size={14} className="shrink-0 sm:w-4 sm:h-4" />
                <span>Videos &amp; Streams</span>
              </button>

              <button
                id="media-tab-audio"
                type="button"
                onClick={() => setActiveMediaTab('audio')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-6 py-2.5 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  activeMediaTab === 'audio'
                    ? 'bg-[#4B3B72] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Volume2 size={14} className="shrink-0 sm:w-4 sm:h-4" />
                <span>Podcasts</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* TAB 1: PHOTO GALLERY */}
          {activeMediaTab === 'gallery' && (
            <div>
              {openedGalleryCategory === null ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {GALLERY_GROUPS.map((group, idx) => {
                    const groupPhotos = GALLERY_PHOTOS.filter((p) => p.category === group.id);
                    if (groupPhotos.length === 0) return null;

                    return (
                      <CategorySlidingCard
                        key={group.id}
                        label={group.label}
                        photos={groupPhotos}
                        intervalMs={3600 + idx * 350}
                        onClick={() => setOpenedGalleryCategory(group.id)}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-6">
                  {(() => {
                    const activeGroup = GALLERY_GROUPS.find((g) => g.id === openedGalleryCategory);
                    return (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-3xl border border-gray-200/80 shadow-sm">
                        <h3 className="text-xl sm:text-2xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                          {activeGroup?.label || openedGalleryCategory}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setOpenedGalleryCategory(null)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F5FA] hover:bg-gray-200 text-[#17151C] text-xs font-bold uppercase tracking-wider border border-gray-200 transition-colors self-start sm:self-auto cursor-pointer"
                        >
                          <ChevronLeft size={15} />
                          <span>Back</span>
                        </button>
                      </div>
                    );
                  })()}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {activeCategoryPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        onClick={() => setSelectedPhoto(photo)}
                        className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer bg-[#17151C] h-64"
                      >
                        <img
                          src={photo.imageUrl}
                          alt={photo.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: VIDEOS & STREAMS */}
          {activeMediaTab === 'video' && (
            <div>
              {/* Aesthetic Dark Stream & Channels Box */}
              <div className="relative overflow-hidden mb-10 p-7 sm:p-10 rounded-3xl bg-gradient-to-br from-[#17151C] via-[#1E1929] to-[#141219] border border-white/10 shadow-2xl">
                <div className="absolute -top-20 -left-16 w-64 h-64 bg-[#B5122B]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 right-1/4 w-72 h-72 bg-[#1877F2]/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -top-16 -right-12 w-56 h-56 bg-[#D6A72C]/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                  <a
                    id="media-youtube-btn"
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#B5122B] to-[#E61E38] hover:brightness-110 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-xl shadow-red-950/50 border border-white/15 transition-all hover:-translate-y-0.5 cursor-pointer min-w-[175px]"
                  >
                    <SocialPlatformIcon platform="YouTube" size={18} />
                    <span>YouTube</span>
                  </a>

                  <a
                    id="media-facebook-btn"
                    href={FACEBOOK_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#1877F2] to-[#2B86FF] hover:brightness-110 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-xl shadow-blue-950/50 border border-white/15 transition-all hover:-translate-y-0.5 cursor-pointer min-w-[175px]"
                  >
                    <SocialPlatformIcon platform="Facebook" size={18} />
                    <span>Facebook</span>
                  </a>

                  <button
                    id="media-livestream-btn"
                    type="button"
                    onClick={() => setIsLiveStreamModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#D6A72C] via-[#FBD560] to-[#D6A72C] hover:brightness-105 text-[#17151C] text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-xl shadow-amber-950/40 border border-amber-200/40 transition-all hover:-translate-y-0.5 cursor-pointer min-w-[175px]"
                  >
                    <Radio size={18} />
                    <span>Live Stream</span>
                  </button>
                </div>
              </div>

              {/* Video Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videoItems.map((video) => (
                  <div
                    key={video.id}
                    className="rounded-3xl bg-white border border-gray-100 overflow-hidden shadow-lg shadow-purple-950/5 hover:shadow-2xl transition-all flex flex-col justify-between group cursor-pointer"
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div>
                      <div className="relative h-52 overflow-hidden bg-black">
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-[#B5122B] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                            <Play size={24} className="ml-1 fill-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 text-white text-xs font-mono font-bold">
                          {video.duration}
                        </div>
                        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#17151C]/90 text-[#FBD560] text-[10px] font-bold uppercase tracking-wider">
                          {video.category}
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs text-gray-400 mb-2 gap-2">
                          <span className="text-[#B5122B] font-bold uppercase truncate">{video.speakerOrLeader}</span>
                          <span className="shrink-0">{video.date}</span>
                        </div>

                        <h3 className="text-lg font-bold font-['Cinzel'] text-[#17151C] leading-snug group-hover:text-[#B5122B] transition-colors mb-2 line-clamp-2">
                          {video.title}
                        </h3>

                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                          {video.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="w-full py-2.5 rounded-xl bg-purple-50 text-[#4B3B72] text-xs font-bold uppercase tracking-wider text-center group-hover:bg-[#B5122B] group-hover:text-white transition-colors">
                        Watch
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PODCASTS (Empty until real podcasts are added) */}
          {activeMediaTab === 'audio' && (
            <div className="max-w-2xl mx-auto py-16 text-center bg-white rounded-3xl border border-gray-200/80 shadow-sm px-6">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#4B3B72] flex items-center justify-center mx-auto mb-4">
                <Volume2 size={26} />
              </div>
              <h3 className="text-xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
                Podcasts
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-2">
                No podcasts available yet. New episodes will be added here soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Video YouTube Player Lightbox */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#17151C] rounded-3xl shadow-2xl border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-black/60 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <Flame size={16} className="text-[#B5122B]" />
                <span className="text-xs font-bold text-white uppercase tracking-wider truncate">
                  {selectedVideo.title}
                </span>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              {selectedVideo.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">
                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B5122B] text-white font-bold text-xs uppercase tracking-wider"
                  >
                    <span>Watch on ABLAZE YouTube Channel</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>

            <div className="p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-400 gap-4">
                  <span className="text-[#FBD560] font-bold uppercase">{selectedVideo.speakerOrLeader}</span>
                  <span>{selectedVideo.date} • {selectedVideo.duration}</span>
                </div>
                <h3 className="text-xl font-bold font-['Cinzel']">{selectedVideo.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{selectedVideo.description}</p>
              </div>
              <a
                href={selectedVideo.youtubeId ? `https://www.youtube.com/watch?v=${selectedVideo.youtubeId}` : YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B5122B] hover:bg-[#D71935] text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 self-start sm:self-center"
              >
                <span>Open on YouTube</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Photo Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#17151C] rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
              aria-label="Close photo"
            >
              <X size={20} />
            </button>

            <div className="relative bg-black flex items-center justify-center">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="absolute left-3 z-10 p-2.5 rounded-full bg-black/65 hover:bg-[#B5122B] text-white transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>

              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="w-full max-h-[70vh] object-contain bg-black"
              />

              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="absolute right-3 z-10 p-2.5 rounded-full bg-black/65 hover:bg-[#B5122B] text-white transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="p-6 text-white bg-[#17151C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-xl font-bold font-['Cinzel']">{selectedPhoto.title}</h3>
              <a
                href={selectedPhoto.imageUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#B5122B] text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 self-start sm:self-center"
              >
                <Download size={14} />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Live Stream Chooser Modal (Links to YouTube Live & Facebook Live) */}
      {isLiveStreamModalOpen && (
        <div
          id="live-stream-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setIsLiveStreamModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-[#17151C] text-white border border-white/15 p-6 sm:p-8 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#D6A72C]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FBD560] animate-pulse" />
                <h3 className="text-lg font-extrabold font-['Cinzel'] uppercase text-[#FBD560]">
                  Live Stream
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsLiveStreamModalOpen(false)}
                aria-label="Close live stream options"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="relative z-10 flex flex-col gap-3.5">
              <a
                href={YOUTUBE_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsLiveStreamModalOpen(false)}
                className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-[#B5122B] to-[#E61E38] hover:brightness-110 text-white text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-between shadow-lg transition-all"
              >
                <span className="flex items-center gap-3">
                  <SocialPlatformIcon platform="YouTube" size={20} />
                  <span>YouTube Live Stream</span>
                </span>
                <ExternalLink size={16} />
              </a>

              <a
                href={FACEBOOK_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsLiveStreamModalOpen(false)}
                className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-[#1877F2] to-[#2B86FF] hover:brightness-110 text-white text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-between shadow-lg transition-all"
              >
                <span className="flex items-center gap-3">
                  <SocialPlatformIcon platform="Facebook" size={20} />
                  <span>Facebook Live Stream</span>
                </span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
