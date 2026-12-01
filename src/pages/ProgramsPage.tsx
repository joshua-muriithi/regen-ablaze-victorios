import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2, 
  Music, 
  BookOpen, 
  Globe, 
  Heart, 
  Info, 
  X 
} from 'lucide-react';
import { PageRoute, EventItem, Program } from '../types';
import { PROGRAMS_DATA, EVENTS_DATA, GALLERY_PHOTOS } from '../data/mockData';
import { fetchLiveEvents, subscribeToLiveEvents } from '../lib/supabase/database';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';
import { PhotoFadeSlideshow } from '../components/common/PhotoFadeSlideshow';
import { EventCalendarModal } from '../components/events/EventCalendarModal';
import { EventDetailsModal } from '../components/events/EventDetailsModal';

interface ProgramsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
  onSelectEventForRSVP: (event: EventItem) => void;
}

export const ProgramsPage: React.FC<ProgramsPageProps> = ({
  onNavigate,
  onSelectEventForRSVP
}) => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [events, setEvents] = useState<EventItem[]>(EVENTS_DATA);
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  const [selectedEventDetails, setSelectedEventDetails] = useState<EventItem | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchLiveEvents().then((live) => {
      if (mounted) setEvents(live);
    });
    const unsubscribe = subscribeToLiveEvents((updated) => {
      if (mounted) setEvents(updated);
    });
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  const getCategoryIcon = (category: Program['category']) => {
    switch (category) {
      case 'worship':
        return <Music size={15} className="text-[#B5122B]" />;
      case 'fellowship':
        return <BookOpen size={15} className="text-[#4B3B72]" />;
      case 'mission':
        return <Globe size={15} className="text-[#D6A72C]" />;
      case 'family':
        return <Heart size={15} className="text-[#B5122B]" />;
      default:
        return <Sparkles size={15} className="text-[#B5122B]" />;
    }
  };

  const getCategoryTheme = (category: Program['category']) => {
    switch (category) {
      case 'worship':
        return {
          badgeBg: 'bg-red-50 text-[#B5122B] border-red-200/60',
          btnBg: 'bg-[#B5122B] hover:bg-[#8E0E22] text-white',
          borderHover: 'hover:border-red-300'
        };
      case 'fellowship':
        return {
          badgeBg: 'bg-purple-50 text-[#4B3B72] border-purple-200/60',
          btnBg: 'bg-[#4B3B72] hover:bg-[#382b57] text-white',
          borderHover: 'hover:border-purple-300'
        };
      case 'mission':
        return {
          badgeBg: 'bg-amber-50 text-amber-900 border-amber-200/60',
          btnBg: 'bg-[#17151C] hover:bg-[#2b2735] text-[#FBD560]',
          borderHover: 'hover:border-amber-300'
        };
      case 'family':
        return {
          badgeBg: 'bg-rose-50 text-rose-900 border-rose-200/60',
          btnBg: 'bg-gradient-to-r from-[#4B3B72] to-[#B5122B] text-white',
          borderHover: 'hover:border-rose-300'
        };
    }
  };

  return (
    <div id="programs-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center py-16 bg-[#17151C] text-white text-center overflow-hidden">
        <HeroBackgroundSlideshow />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#B5122B]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#4B3B72]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4 border border-white/10">
            <Sparkles size={14} />
            <span>Spiritual Nourishment & Discipleship</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Our Core Programmes
          </h1>
          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Discover consistent avenues of spiritual renewal, sound biblical teaching, family restoration, and fellowship.
          </p>
        </div>
      </section>

      {/* Core Programmes - Alternating Editorial Layout (Missions Style) */}
      <section id="ministry-programmes-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {PROGRAMS_DATA.map((program, idx) => {
            const theme = getCategoryTheme(program.category);
            const isImageLeft = idx % 2 === 1;
            const checkIconColor =
              program.category === 'worship'
                ? 'text-[#B5122B]'
                : program.category === 'fellowship'
                ? 'text-[#4B3B72]'
                : program.category === 'mission'
                ? 'text-[#D6A72C]'
                : 'text-[#B5122B]';

            const primaryImageSrc =
              program.id === 'beyond-the-wedding-day'
                ? '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48_fd7f0626.jpeg'
                : program.imageUrl;

            const progPhotos = Array.from(
              new Set([
                primaryImageSrc,
                ...GALLERY_PHOTOS.filter((p) => p.category === program.category)
                  .slice(0, 6)
                  .map((p) => p.imageUrl),
              ])
            );

            const textBlock = (
              <div className={`lg:col-span-6 space-y-5 ${isImageLeft ? 'order-1 lg:order-2' : ''}`}>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest ${theme.badgeBg}`}>
                  {getCategoryIcon(program.category)}
                  <span>
                    Pillar {idx + 1}: {program.category}
                  </span>
                </div>

                <h2 className="text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                  {program.title}
                </h2>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-700 font-medium">
                  <div className="flex items-center gap-1.5 font-semibold text-[#17151C]">
                    <Clock size={14} className="text-[#D6A72C] shrink-0" />
                    <span>{program.schedule}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <MapPin size={14} className="text-[#B5122B] shrink-0" />
                    <span>{program.location}</span>
                  </div>
                </div>

                <p className="text-base text-gray-700 leading-relaxed font-normal">
                  {program.fullDescription}
                </p>

                <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                  {program.highlights.slice(0, 3).map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className={`${checkIconColor} shrink-0 mt-0.5`} />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    id={`learn-more-btn-${program.id}`}
                    onClick={() => setSelectedProgram(program)}
                    className="py-3 px-5 rounded-xl bg-[#F7F5FA] hover:bg-gray-100 text-gray-800 text-xs font-bold uppercase tracking-wider border border-gray-300/80 transition-all inline-flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Info size={14} className="text-[#4B3B72]" />
                    <span>Learn More</span>
                  </button>

                  {program.id === 'monthly-worship-experience' && (
                    <button
                      onClick={() => {
                        const event = events.find((e) => e.category === 'worship') || events[0];
                        if (event) {
                          onSelectEventForRSVP(event);
                        } else {
                          onNavigate('contact');
                        }
                      }}
                      className={`py-3 px-5 rounded-xl ${theme.btnBg} text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5 shadow-md`}
                    >
                      <Calendar size={14} />
                      <span>Reserve Free Seat</span>
                    </button>
                  )}

                  {program.id === 'wednesday-fellowships' && (
                    <button
                      onClick={() => onNavigate('contact')}
                      className={`py-3 px-5 rounded-xl ${theme.btnBg} text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5 shadow-md`}
                    >
                      <MapPin size={14} />
                      <span>Get Directions</span>
                    </button>
                  )}

                  {program.id === 'missions-and-outreaches' && (
                    <button
                      onClick={() => onNavigate('missions')}
                      className={`py-3 px-5 rounded-xl ${theme.btnBg} text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5 shadow-md`}
                    >
                      <Globe size={14} />
                      <span>Explore Missions</span>
                    </button>
                  )}
                </div>
              </div>
            );

            const imageBlock = (
              <div className={`lg:col-span-6 ${isImageLeft ? 'order-2 lg:order-1' : ''}`}>
                <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white group">
                  <PhotoFadeSlideshow
                    images={progPhotos}
                    alt={program.title}
                    intervalMs={5000}
                    className="w-full h-80"
                    imgClassName={`w-full h-full object-cover ${
                      program.id === 'beyond-the-wedding-day' ? 'object-top' : 'object-center'
                    }`}
                    hoverZoomClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            );

            return (
              <div
                key={program.id}
                id={`program-card-${program.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {isImageLeft ? (
                  <>
                    {imageBlock}
                    {textBlock}
                  </>
                ) : (
                  <>
                    {textBlock}
                    {imageBlock}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Link to Events Calendar */}
      <section className="py-14 bg-[#F7F5FA] border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-[#17151C] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
            <img
              src="/assets/events/calendar_bg.jpg"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-45 pointer-events-none select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#17151C]/90 via-[#17151C]/75 to-[#17151C]/85 pointer-events-none" />

            <div className="relative z-10 flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
              <div className="w-12 h-12 rounded-2xl bg-[#B5122B] text-white flex items-center justify-center shrink-0 shadow-lg">
                <Calendar size={22} />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold font-['Cinzel'] uppercase text-white">
                  Events Calendar
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 mt-1">
                  See events, date, time and venues here.
                </p>
              </div>
            </div>

            <button
              id="programs-calendar-btn"
              type="button"
              onClick={() => setIsCalendarOpen(true)}
              className="relative z-10 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Calendar size={16} />
              <span>Calendar</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Programme Details Modal */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-gray-200">
              <img
                src={selectedProgram.imageUrl}
                alt={selectedProgram.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#B5122B] mb-2">
                  {selectedProgram.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] uppercase">
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              <div className="p-4 rounded-2xl bg-[#F7F5FA] border border-gray-200/80 space-y-2">
                <div className="flex items-start gap-2.5 text-xs text-gray-800">
                  <Clock size={16} className="text-[#D6A72C] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Schedule:</span>
                    <span>{selectedProgram.schedule}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-gray-800 pt-2 border-t border-gray-200/60">
                  <MapPin size={16} className="text-[#B5122B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Venue & Location:</span>
                    <span>{selectedProgram.location}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-['Outfit']">
                  About This Programme:
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedProgram.fullDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-['Outfit']">
                  What to Expect:
                </h4>
                <ul className="space-y-2.5">
                  {selectedProgram.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                      <CheckCircle2 size={16} className="text-[#B5122B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedProgram(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Close
              </button>

              <div className="flex items-center gap-2">
                {selectedProgram.id === 'monthly-worship-experience' && (
                  <button
                    onClick={() => {
                      const event = events.find((e) => e.category === 'worship') || events[0];
                      setSelectedProgram(null);
                      if (event) {
                        onSelectEventForRSVP(event);
                      } else {
                        onNavigate('contact');
                      }
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#B5122B] hover:bg-[#8E0E22] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                  >
                    Register for Next Session
                  </button>
                )}
                {selectedProgram.id === 'missions-and-outreaches' && (
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onNavigate('missions');
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#17151C] text-[#FBD560] text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                  >
                    View Missions Page
                  </button>
                )}
                {selectedProgram.id === 'wednesday-fellowships' && (
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onNavigate('contact');
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#4B3B72] hover:bg-[#382b57] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                  >
                    Get Directions
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      <EventDetailsModal
        event={selectedEventDetails}
        onClose={() => setSelectedEventDetails(null)}
        onSelectEventForRSVP={onSelectEventForRSVP}
      />

      {/* Real-Time Interactive Calendar Modal */}
      <EventCalendarModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        events={events}
        onViewEventDetails={(event) => setSelectedEventDetails(event)}
        onSelectEventForRSVP={onSelectEventForRSVP}
      />
    </div>
  );
};
