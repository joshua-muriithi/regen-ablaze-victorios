import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, Image as ImageIcon, MapPin, Play, Users, Volume2, VolumeX, X } from 'lucide-react';
import { EventItem } from '../../types';

interface EventDetailsModalProps {
  event: EventItem | null;
  onClose: () => void;
  onSelectEventForRSVP: (event: EventItem) => void;
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({
  event,
  onClose,
  onSelectEventForRSVP,
}) => {
  const [showPromoVideo, setShowPromoVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setShowPromoVideo(false);
    setIsMuted(false);

    if (!event?.promoVideoUrl) return;

    const timer = window.setTimeout(() => {
      setShowPromoVideo(true);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [event?.id, event?.promoVideoUrl]);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, onClose]);

  useEffect(() => {
    if (!showPromoVideo || !videoRef.current) return;
    const videoEl = videoRef.current;
    videoEl.muted = false;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (!videoRef.current) return;
        videoRef.current.muted = true;
        setIsMuted(true);
        void videoRef.current.play().catch(() => {});
      });
    }
  }, [showPromoVideo]);

  if (!event) return null;

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-80 sm:h-[420px] bg-[#17151C]">
          {showPromoVideo && event.promoVideoUrl ? (
            <video
              ref={videoRef}
              src={event.promoVideoUrl}
              poster={event.imageUrl}
              controls
              playsInline
              onEnded={() => setShowPromoVideo(false)}
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <>
              <img
                src={event.imageUrl}
                alt={event.title}
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
            </>
          )}

          {/* Top Left Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#17151C]/90 text-[#FBD560] border border-white/20">
              {event.category}
            </span>
          </div>

          {/* Top Right Controls */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
            {event.promoVideoUrl && showPromoVideo && (
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 text-white text-[11px] font-bold uppercase tracking-wider border border-white/20 transition-colors cursor-pointer"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX size={13} className="text-[#FBD560]" /> : <Volume2 size={13} className="text-[#FBD560]" />}
                <span>{isMuted ? 'Unmute' : 'Sound On'}</span>
              </button>
            )}

            {event.promoVideoUrl && (
              <button
                type="button"
                onClick={() => setShowPromoVideo((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 text-white text-[11px] font-bold uppercase tracking-wider border border-white/20 transition-colors cursor-pointer"
              >
                {showPromoVideo ? (
                  <>
                    <ImageIcon size={13} className="text-[#FBD560]" />
                    <span>Flyer</span>
                  </>
                ) : (
                  <>
                    <Play size={13} className="text-[#FBD560] fill-[#FBD560]" />
                    <span>Promo Video</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          {!showPromoVideo && (
            <div className="absolute bottom-4 left-6 right-6 text-white pointer-events-none">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FBD560] mb-1 font-['Outfit']">
                <Calendar size={14} />
                <span>{event.date}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold font-['Cinzel'] uppercase leading-snug">
                {event.title}
              </h3>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[55vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F7F5FA] border border-gray-200/80 text-xs">
            <div className="flex items-start gap-2.5">
              <Clock size={16} className="text-[#D6A72C] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Time:</span>
                <span className="text-gray-700">{event.time}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-[#B5122B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Venue:</span>
                <span className="text-gray-700">{event.venueName}</span>
              </div>
            </div>

            {event.speaker && (
              <div className="flex items-start gap-2.5 sm:col-span-2 pt-2 border-t border-gray-200/60">
                <Users size={16} className="text-[#4B3B72] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Guest / Host Speaker:</span>
                  <span className="text-gray-800 font-medium">{event.speaker}</span>
                </div>
              </div>
            )}
          </div>

          {event.themeVerse && (
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 text-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B48218] block mb-1">
                Scripture Anchor:
              </span>
              <p className="italic font-serif text-gray-800 text-sm">
                "{event.themeVerse}"
              </p>
            </div>
          )}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-['Outfit']">
              About This Event:
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              {event.description}
            </p>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Close
          </button>

          {event.isUpcoming ? (
            <button
              type="button"
              onClick={() => {
                const evt = event;
                onClose();
                onSelectEventForRSVP(evt);
              }}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Users size={14} />
              <span>Reserve Seat</span>
            </button>
          ) : (
            <span className="text-xs text-gray-500 italic">
              This event took place in the past.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
