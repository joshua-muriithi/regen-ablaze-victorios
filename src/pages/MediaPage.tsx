import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Volume2, 
  Image as ImageIcon, 
  Video, 
  Radio, 
  X, 
  Sparkles, 
  Calendar, 
  Clock, 
  Share2, 
  Download,
  Flame,
  ChevronLeft,
  ChevronRight,
  Grid,
  ExternalLink
} from 'lucide-react';
import { MediaItem, GalleryPhoto, PageRoute } from '../types';
import { MEDIA_DATA, GALLERY_PHOTOS, YOUTUBE_CHANNEL_URL } from '../data/mockData';

interface GalleryGroupConfig {
  id: GalleryPhoto['category'];
  label: string;
  subtitle: string;
}

const GALLERY_GROUPS: GalleryGroupConfig[] = [
  {
    id: 'worship',
    label: 'Worship & Fellowship',
    subtitle: 'Monthly Worship Experiences, Word teachings, sanctuary praise, and altar prayer.',
  },
  {
    id: 'missions',
    label: 'Missions & Crusades',
    subtitle: 'Open-air evangelistic crusades, community outreaches, mission fleet, and sound logistics.',
  },
  {
    id: 'thanksgiving',
    label: 'Annual Thanksgiving',
    subtitle: 'Celebrations of gratitude, leadership portraits, and fellowship banquets.',
  },
  {
    id: 'beyond-wedding',
    label: 'Beyond the Wedding Day',
    subtitle: 'Marriage, family, and relationship mentorship panels, prayer circles, and seminars.',
  },
  {
    id: 'youth',
    label: 'Youth Outreach',
    subtitle: 'Outdoor discipleship, campus fellowship circles, and mentoring young believers.',
  },
  {
    id: 'street',
    label: 'Street Worship',
    subtitle: 'Carrying praise, intercession, and the hope of Christ into city streets and plazas.',
  },
  {
    id: 'charity',
    label: 'Charity & Children',
    subtitle: 'Partnering with children’s homes through supplies, fellowship, and compassionate care.',
  },
];

interface MediaPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const MediaPage: React.FC<MediaPageProps> = ({ onNavigate }) => {
  const [activeMediaTab, setActiveMediaTab] = useState<'video' | 'audio' | 'gallery'>('video');
  const [videoCategoryFilter, setVideoCategoryFilter] = useState<string>('all');
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState<string>('all');
  
  // Selected video for modal player
  const [selectedVideo, setSelectedVideo] = useState<MediaItem | null>(null);
  // Selected photo for gallery lightbox
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  // Currently playing audio
  const [currentAudio, setCurrentAudio] = useState<MediaItem | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const albumStripRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollAlbum = (groupId: string, direction: 'left' | 'right') => {
    const container = albumStripRefs.current[groupId];
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.8, 320);
    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const videoItems = MEDIA_DATA.filter((m) => {
    const matchesType = m.type === 'video';
    const matchesCategory = videoCategoryFilter === 'all' || m.category === videoCategoryFilter;
    return matchesType && matchesCategory;
  });

  const audioItems = MEDIA_DATA.filter((m) => m.type === 'audio');

  const galleryItems = GALLERY_PHOTOS.filter((p) => {
    return galleryCategoryFilter === 'all' || p.category === galleryCategoryFilter;
  });

  const activeLightboxIndex = selectedPhoto
    ? galleryItems.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const stepLightbox = (delta: number) => {
    if (!selectedPhoto || galleryItems.length === 0) return;
    const idx = galleryItems.findIndex((p) => p.id === selectedPhoto.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + galleryItems.length) % galleryItems.length;
    setSelectedPhoto(galleryItems[nextIdx]);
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
  }, [selectedPhoto, galleryCategoryFilter]);

  return (
    <div id="media-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header Banner */}
      <section className="relative py-20 bg-[#17151C] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Radio size={14} />
            <span>Digital Sanctuary</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Media & Worship Center
          </h1>
          <p className="mt-3 text-base text-gray-300 max-w-xl mx-auto font-normal">
            Stream sermons, soak in prophetic worship sessions, and explore our photo archives.
          </p>
        </div>
      </section>

      {/* Media Type Navigation Tabs */}
      <section className="py-8 bg-white border-b border-gray-200/80 sticky top-[60px] sm:top-[75px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex p-1.5 rounded-2xl bg-[#F7F5FA] border border-gray-200/70 shadow-inner">
              <button
                id="media-tab-videos"
                onClick={() => setActiveMediaTab('video')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeMediaTab === 'video'
                    ? 'bg-[#B5122B] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Video size={16} />
                <span>Video Sermons & Worship</span>
              </button>

              <button
                id="media-tab-audio"
                onClick={() => setActiveMediaTab('audio')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeMediaTab === 'audio'
                    ? 'bg-[#4B3B72] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Volume2 size={16} />
                <span>Audio Podcasts</span>
              </button>

              <button
                id="media-tab-gallery"
                onClick={() => setActiveMediaTab('gallery')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeMediaTab === 'gallery'
                    ? 'bg-[#17151C] text-[#FBD560] shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <ImageIcon size={16} />
                <span>Photo Galleries</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* TAB 1: VIDEOS */}
          {activeMediaTab === 'video' && (
            <div>
              {/* Official YouTube Channel Banner */}
              <div className="mb-8 p-5 sm:p-6 rounded-3xl bg-[#17151C] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg border border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#B5122B] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Video size={22} />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FBD560] block">
                      Official YouTube Channel
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold font-['Cinzel'] uppercase">
                      ABLAZE Victorious Generation
                    </h3>
                    <p className="text-xs text-gray-300 mt-0.5">
                      Watch full live streams, KICC conference sermons, and prophetic worship sessions directly on YouTube.
                    </p>
                  </div>
                </div>
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#B5122B] hover:bg-[#D71935] text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 shadow-md"
                >
                  <span>Visit YouTube Channel</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Filter Chips */}
              <div className="flex flex-wrap items-center gap-2 mb-8 justify-center">
                {[
                  { id: 'all', label: 'All Videos' },
                  { id: 'sermon', label: 'Sermons' },
                  { id: 'worship', label: 'Worship Sessions' },
                  { id: 'fellowship', label: 'Live Streams & Fellowship' },
                  { id: 'interview', label: 'Family & Special' },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    onClick={() => setVideoCategoryFilter(chip.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                      videoCategoryFilter === chip.id
                        ? 'bg-[#B5122B] text-white font-bold shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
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

          {/* TAB 2: AUDIO / PODCASTS */}
          {activeMediaTab === 'audio' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
                  Ablaze Podcast & Audio Archives
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Listen on the go to spiritual teachings, prayers, and fellowship messages.
                </p>
              </div>

              {audioItems.map((audio) => {
                const isSelected = currentAudio?.id === audio.id;
                return (
                  <div
                    key={audio.id}
                    className={`p-6 rounded-3xl bg-white border transition-all flex flex-col sm:flex-row items-center gap-6 shadow-md ${
                      isSelected ? 'border-2 border-[#4B3B72] ring-2 ring-purple-100' : 'border-gray-100'
                    }`}
                  >
                    <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-gray-900">
                      <img
                        src={audio.thumbnailUrl}
                        alt={audio.title}
                        className="w-full h-full object-cover opacity-80"
                      />
                      <button
                        onClick={() => {
                          setCurrentAudio(audio);
                          setIsPlayingAudio(!isPlayingAudio || currentAudio?.id !== audio.id);
                        }}
                        className="absolute inset-0 flex items-center justify-center text-white bg-black/40 hover:bg-black/20 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-full bg-[#4B3B72] text-white flex items-center justify-center shadow-lg">
                          <Play size={18} className="ml-0.5 fill-white" />
                        </div>
                      </button>
                    </div>

                    <div className="flex-1 space-y-2 text-center sm:text-left">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-[#4B3B72] font-bold uppercase text-[10px]">
                          {audio.category}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500">{audio.date}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500 font-mono">{audio.duration}</span>
                      </div>

                      <h4 className="text-base font-bold font-['Cinzel'] text-[#17151C]">
                        {audio.title}
                      </h4>

                      <p className="text-xs text-gray-600 line-clamp-2">
                        {audio.description}
                      </p>

                      <p className="text-[11px] font-semibold text-[#B5122B]">
                        Speaker: {audio.speakerOrLeader}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <button
                        onClick={() => {
                          setCurrentAudio(audio);
                          setIsPlayingAudio(true);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-[#4B3B72] hover:bg-[#3b2e5a] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
                      >
                        <Volume2 size={15} />
                        <span>Listen Now</span>
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Interactive Audio Player Bar */}
              {currentAudio && (
                <div className="fixed bottom-4 inset-x-4 max-w-3xl mx-auto p-4 rounded-2xl bg-[#17151C] text-white shadow-2xl border border-white/20 z-50 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#4B3B72] flex items-center justify-center shrink-0">
                      <Volume2 size={20} className="text-[#FBD560] animate-pulse" />
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold truncate text-white">{currentAudio.title}</h5>
                      <span className="text-[10px] text-gray-400 truncate block">{currentAudio.speakerOrLeader}</span>
                    </div>
                  </div>

                  <audio 
                    controls 
                    autoPlay={isPlayingAudio} 
                    src={currentAudio.audioUrl} 
                    className="h-9 max-w-[200px] sm:max-w-xs"
                  />

                  <button
                    onClick={() => setCurrentAudio(null)}
                    className="p-1 text-gray-400 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PHOTO GALLERY */}
          {activeMediaTab === 'gallery' && (
            <div className="space-y-10">
              {/* Category Filter Chips with Photo Counts */}
              <div className="flex flex-wrap items-center gap-2 justify-center">
                <button
                  onClick={() => setGalleryCategoryFilter('all')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                    galleryCategoryFilter === 'all'
                      ? 'bg-[#17151C] text-[#FBD560] font-bold shadow-sm'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  All Albums ({GALLERY_PHOTOS.length})
                </button>
                {GALLERY_GROUPS.map((group) => {
                  const count = GALLERY_PHOTOS.filter((p) => p.category === group.id).length;
                  if (count === 0) return null;
                  return (
                    <button
                      key={group.id}
                      onClick={() => setGalleryCategoryFilter(group.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                        galleryCategoryFilter === group.id
                          ? 'bg-[#17151C] text-[#FBD560] font-bold shadow-sm'
                          : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {group.label} ({count})
                    </button>
                  );
                })}
              </div>

              {galleryCategoryFilter === 'all' ? (
                /* Grouped Horizontal Scrollable Album Rows */
                <div className="space-y-12">
                  {GALLERY_GROUPS.map((group) => {
                    const groupPhotos = GALLERY_PHOTOS.filter((p) => p.category === group.id);
                    if (groupPhotos.length === 0) return null;

                    return (
                      <div
                        key={group.id}
                        id={`gallery-group-${group.id}`}
                        className="rounded-3xl bg-white border border-gray-200/80 shadow-sm p-5 sm:p-7"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <h3 className="text-xl sm:text-2xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                                {group.label}
                              </h3>
                              <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-[#B5122B] text-[11px] font-bold uppercase tracking-wider">
                                {groupPhotos.length} Photos
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              {group.subtitle}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => scrollAlbum(group.id, 'left')}
                              className="p-2 rounded-xl bg-[#F7F5FA] hover:bg-gray-200 text-[#17151C] border border-gray-200 transition-colors"
                              aria-label={`Scroll ${group.label} left`}
                            >
                              <ChevronLeft size={18} />
                            </button>
                            <button
                              type="button"
                              onClick={() => scrollAlbum(group.id, 'right')}
                              className="p-2 rounded-xl bg-[#F7F5FA] hover:bg-gray-200 text-[#17151C] border border-gray-200 transition-colors"
                              aria-label={`Scroll ${group.label} right`}
                            >
                              <ChevronRight size={18} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setGalleryCategoryFilter(group.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#17151C] hover:bg-[#B5122B] text-[#FBD560] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                            >
                              <Grid size={14} />
                              <span>View All {groupPhotos.length}</span>
                            </button>
                          </div>
                        </div>

                        <div
                          ref={(el) => {
                            albumStripRefs.current[group.id] = el;
                          }}
                          className="flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory"
                        >
                          {groupPhotos.map((photo, idx) => (
                            <div
                              key={photo.id}
                              onClick={() => setSelectedPhoto(photo)}
                              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer bg-black shrink-0 w-72 sm:w-80 h-64 snap-start"
                            >
                              <img
                                src={photo.imageUrl}
                                alt={photo.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                              <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[10px] font-mono">
                                {idx + 1} / {groupPhotos.length}
                              </div>

                              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                                <span className="text-[10px] text-[#FBD560] font-mono block mb-0.5">
                                  {photo.date}
                                </span>
                                <h4 className="text-sm font-bold font-['Cinzel'] leading-snug line-clamp-1">
                                  {photo.title}
                                </h4>
                                <p className="text-[11px] text-gray-300 line-clamp-1 mt-0.5 font-normal">
                                  {photo.caption}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Full Scrollable Vertical Grid for Selected Album */
                <div className="space-y-6">
                  {(() => {
                    const activeGroup = GALLERY_GROUPS.find((g) => g.id === galleryCategoryFilter);
                    return (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-3xl border border-gray-200/80 shadow-sm">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="text-xl sm:text-2xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                              {activeGroup?.label || galleryCategoryFilter}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-[#B5122B] text-[11px] font-bold uppercase tracking-wider">
                              {galleryItems.length} Photos
                            </span>
                          </div>
                          {activeGroup && (
                            <p className="text-xs text-gray-500 mt-1">{activeGroup.subtitle}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setGalleryCategoryFilter('all')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F5FA] hover:bg-gray-200 text-[#17151C] text-xs font-bold uppercase tracking-wider border border-gray-200 transition-colors self-start sm:self-auto"
                        >
                          <ChevronLeft size={15} />
                          <span>All Albums</span>
                        </button>
                      </div>
                    );
                  })()}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {galleryItems.map((photo, idx) => (
                      <div
                        key={photo.id}
                        onClick={() => setSelectedPhoto(photo)}
                        className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer bg-black h-64"
                      >
                        <img
                          src={photo.imageUrl}
                          alt={photo.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                          {photo.category}
                        </div>
                        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/60 text-white/90 text-[10px] font-mono">
                          #{idx + 1}
                        </div>

                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <span className="text-[10px] text-[#FBD560] font-mono block mb-0.5">
                            {photo.date}
                          </span>
                          <h4 className="text-sm font-bold font-['Cinzel'] leading-snug line-clamp-1">
                            {photo.title}
                          </h4>
                          <p className="text-[11px] text-gray-300 line-clamp-2 mt-0.5 font-normal">
                            {photo.caption}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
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
              <div>
                <span className="text-xs text-[#FBD560] font-mono uppercase">
                  {selectedPhoto.date} • {selectedPhoto.category}
                  {activeLightboxIndex >= 0 ? ` • ${activeLightboxIndex + 1} of ${galleryItems.length}` : ''}
                </span>
                <h3 className="text-xl font-bold font-['Cinzel'] mt-1">{selectedPhoto.title}</h3>
                <p className="text-xs text-gray-300 mt-2">{selectedPhoto.caption}</p>
              </div>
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
    </div>
  );
};
