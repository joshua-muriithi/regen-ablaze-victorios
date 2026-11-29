import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Music, 
  BookOpen, 
  Globe, 
  Heart, 
  Info, 
  X 
} from 'lucide-react';
import { PageRoute, EventItem, Program } from '../types';
import { PROGRAMS_DATA, EVENTS_DATA } from '../data/mockData';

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
      <section className="relative py-20 bg-[#17151C] text-white text-center overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#B5122B]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#4B3B72]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4 border border-white/10">
            <Sparkles size={14} />
            <span>Spiritual Nourishment & Discipleship</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Ministry Programmes
          </h1>
          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Discover consistent avenues of spiritual renewal, sound biblical teaching, family restoration, and fellowship.
          </p>
        </div>
      </section>

      {/* Programmes Grid */}
      <section id="ministry-programmes-section" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {PROGRAMS_DATA.map((program) => {
              const theme = getCategoryTheme(program.category);
              return (
                <div
                  key={program.id}
                  id={`program-card-${program.id}`}
                  className={`rounded-3xl bg-[#FAF9FC] border border-gray-200/80 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group ${theme.borderHover}`}
                >
                  <div>
                    {/* Header Image */}
                    <div className="relative h-64 sm:h-72 overflow-hidden bg-gray-200">
                      <img
                        src={
                          program.id === 'beyond-the-wedding-day'
                            ? '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48_fd7f0626.jpeg'
                            : program.imageUrl
                        }
                        alt={program.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Top Category Badge */}
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-md bg-white/95 ${theme.badgeBg}`}>
                          {getCategoryIcon(program.category)}
                          <span>{program.category}</span>
                        </span>
                      </div>

                      {/* Title on image overlay */}
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h2 className="text-xl sm:text-2xl font-extrabold font-['Cinzel'] uppercase leading-snug drop-shadow-md">
                          {program.title}
                        </h2>
                      </div>
                    </div>

                    {/* Program Information */}
                    <div className="p-6 sm:p-8 space-y-4">
                      {/* Schedule & Location */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-gray-700 font-medium pb-2 border-b border-gray-200/70">
                        <div className="flex items-center gap-1.5 font-semibold text-[#17151C]">
                          <Clock size={14} className="text-[#D6A72C] shrink-0" />
                          <span>{program.schedule}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-600 truncate">
                          <MapPin size={14} className="text-[#B5122B] shrink-0" />
                          <span className="truncate">{program.location}</span>
                        </div>
                      </div>

                      {/* Short Description */}
                      <p className="text-sm text-gray-700 leading-relaxed font-normal">
                        {program.shortDescription}
                      </p>

                      {/* Key Highlights list */}
                      <div className="pt-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block mb-2 font-['Outfit']">
                          Key Pillars & Highlights:
                        </span>
                        <ul className="space-y-2">
                          {program.highlights.slice(0, 3).map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                              <CheckCircle2 size={16} className="text-[#B5122B] shrink-0 mt-0.5" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="p-6 sm:p-8 pt-0 flex flex-wrap sm:flex-nowrap items-center gap-3">
                    <button
                      id={`learn-more-btn-${program.id}`}
                      onClick={() => setSelectedProgram(program)}
                      className="flex-1 py-3 px-4 rounded-xl bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold uppercase tracking-wider border border-gray-300/80 transition-all flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Info size={14} className="text-[#4B3B72]" />
                      <span>Learn More</span>
                    </button>

                    {program.id === 'monthly-worship-experience' && (
                      <button
                        onClick={() => {
                          const event = EVENTS_DATA.find((e) => e.id === 'event-1') || EVENTS_DATA[0];
                          onSelectEventForRSVP(event);
                        }}
                        className={`flex-1 py-3 px-4 rounded-xl ${theme.btnBg} text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md`}
                      >
                        <Calendar size={14} />
                        <span>Reserve Free Seat</span>
                      </button>
                    )}

                    {program.id === 'wednesday-fellowships' && (
                      <button
                        onClick={() => onNavigate('contact')}
                        className={`flex-1 py-3 px-4 rounded-xl ${theme.btnBg} text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md`}
                      >
                        <MapPin size={14} />
                        <span>Get Directions</span>
                      </button>
                    )}

                    {program.id === 'missions-and-outreaches' && (
                      <button
                        onClick={() => onNavigate('missions')}
                        className={`flex-1 py-3 px-4 rounded-xl ${theme.btnBg} text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md`}
                      >
                        <Globe size={14} />
                        <span>Explore Missions</span>
                      </button>
                    )}

                    {program.id === 'beyond-the-wedding-day' && (
                      <button
                        onClick={() => onNavigate('beyond-wedding')}
                        className={`flex-1 py-3 px-4 rounded-xl ${theme.btnBg} text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md`}
                        title="Open the dedicated Beyond the Wedding Day marriage and family platform"
                      >
                        <Heart size={14} className="fill-current" />
                        <span>Open Beyond The Wedding Day</span>
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Link to Events Calendar */}
      <section className="py-14 bg-[#F7F5FA] border-t border-gray-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#17151C] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBD560] block">
                Fellowships • Encounters • Crusades
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] uppercase">
                Looking for Upcoming & Past Dates?
              </h3>
              <p className="text-sm text-gray-300 max-w-xl">
                View our complete church calendar with dates, venues, speakers, and seat registration for upcoming gatherings.
              </p>
            </div>
            <button
              onClick={() => onNavigate('events')}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 shrink-0"
            >
              <Calendar size={16} />
              <span>View Events Calendar</span>
              <ArrowRight size={15} />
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
                      const event = EVENTS_DATA.find((e) => e.id === 'event-1') || EVENTS_DATA[0];
                      setSelectedProgram(null);
                      onSelectEventForRSVP(event);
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
                {selectedProgram.id === 'beyond-the-wedding-day' && (
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onNavigate('beyond-wedding');
                    }}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#4B3B72] to-[#B5122B] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md flex items-center gap-2"
                  >
                    <Heart size={14} className="fill-current" />
                    <span>Open Full Family Platform</span>
                    <ArrowRight size={14} />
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
    </div>
  );
};
