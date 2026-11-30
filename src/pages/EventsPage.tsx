import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Search, 
  Users, 
  Info, 
  X,
  ChevronRight
} from 'lucide-react';
import { EventItem, EventPoster, PageRoute } from '../types';
import { EVENTS_DATA, EVENT_POSTERS_DATA } from '../data/mockData';
import { fetchLiveEvents, subscribeToLiveEvents } from '../lib/supabase/database';
import { EventCalendarModal } from '../components/events/EventCalendarModal';
import { EventPostersSlideshow } from '../components/events/EventPostersSlideshow';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';

interface EventsPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectEventForRSVP: (event: EventItem) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({
  onNavigate,
  onSelectEventForRSVP
}) => {
  const [events, setEvents] = useState<EventItem[]>(EVENTS_DATA);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [selectedEventDetails, setSelectedEventDetails] = useState<EventItem | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);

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

  const filteredEvents = events.filter((e) => {
    const matchesTab = tab === 'upcoming' ? e.isUpcoming : !e.isUpcoming;
    const matchesCategory = activeFilter === 'all' || e.category === activeFilter;
    const matchesSearch = 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.venueName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.speaker && e.speaker.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesCategory && matchesSearch;
  });

  return (
    <div id="events-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header Banner */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center py-16 bg-[#17151C] text-white text-center overflow-hidden">
        <HeroBackgroundSlideshow />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#B5122B]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#4B3B72]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <button
            id="events-hero-calendar-btn"
            type="button"
            onClick={() => setIsCalendarOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl bg-white/10 hover:bg-[#FBD560] text-[#FBD560] hover:text-[#17151C] text-xs font-bold uppercase tracking-[0.2em] mb-4 border border-[#FBD560]/35 hover:border-[#FBD560] transition-all cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD560]"
          >
            <Calendar size={14} />
            <span>Calendar</span>
            <ChevronRight size={14} />
          </button>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Events
          </h1>
          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Explore all upcoming and past worship experiences, mid-week power fellowships, seminars, and community outreaches.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Chronological Event Posters Slideshow */}
          <EventPostersSlideshow
            posters={EVENT_POSTERS_DATA}
            onSelectPoster={(poster: EventPoster) => {
              const matchedEvent = events.find((ev) => ev.id === poster.eventId);
              if (matchedEvent) {
                setSelectedEventDetails(matchedEvent);
              }
            }}
          />

          {/* Tabs & Search Controls */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            {/* Upcoming vs Past Tabs */}
            <div className="flex p-1.5 rounded-2xl bg-white border border-gray-200/80 shadow-sm w-full md:w-auto">
              <button
                id="events-tab-upcoming"
                onClick={() => setTab('upcoming')}
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  tab === 'upcoming'
                    ? 'bg-[#B5122B] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>Upcoming Events</span>
              </button>

              <button
                id="events-tab-past"
                onClick={() => setTab('past')}
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  tab === 'past'
                    ? 'bg-[#4B3B72] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>Past Events</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search size={16} className="absolute left-3.5 top-3.5 text-gray-400" />
              <input
                id="events-search-input"
                type="text"
                placeholder="Search event, venue, or speaker..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 rounded-2xl border border-gray-200 bg-white text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30 shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 overflow-x-auto">
            {[
              { id: 'all', label: 'All Categories' },
              { id: 'conference', label: 'Thanksgiving & Conferences' },
              { id: 'worship', label: 'Monthly Worship' },
              { id: 'fellowship', label: 'Wednesday Fellowships' },
              { id: 'crusade', label: 'Crusades & Missions' },
              { id: 'family', label: 'Beyond the Wedding Day' },
            ].map((cat) => (
              <button
                key={cat.id}
                id={`events-filter-${cat.id}`}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shrink-0 ${
                  activeFilter === cat.id
                    ? 'bg-[#17151C] text-[#FBD560] font-bold shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200/70'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          {filteredEvents.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
              {events.length === 0 ? (
                <>
                  <h3 className="text-lg font-bold text-gray-800 font-['Cinzel']">No Events Scheduled Yet</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto mb-6">
                    New ministry events, worship encounters, and outreach dates will be posted here soon.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsCalendarOpen(true)}
                      className="px-5 py-2.5 rounded-xl bg-[#B5122B] hover:bg-[#930e22] text-xs font-bold uppercase tracking-wider text-white transition-colors inline-flex items-center gap-2"
                    >
                      <Calendar size={14} />
                      <span>Open Calendar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('programs')}
                      className="px-5 py-2.5 rounded-xl bg-[#4B3B72] hover:bg-[#382b57] text-xs font-bold uppercase tracking-wider text-white transition-colors"
                    >
                      Explore Our Regular Programmes
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-bold text-gray-800 font-['Cinzel']">No Events Found</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto mb-6">
                    No events match your current filter criteria. Try changing your search keywords or switching category filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('all');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold uppercase tracking-wider text-gray-800 transition-colors"
                  >
                    Reset Filters
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  id={`event-card-${event.id}`}
                  className="rounded-3xl bg-white border border-gray-100 overflow-hidden shadow-lg shadow-purple-950/5 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Event Poster */}
                    <div className="relative h-72 overflow-hidden bg-[#17151C]">
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#17151C]/90 text-[#FBD560] text-[10px] font-extrabold uppercase tracking-widest backdrop-blur-sm">
                        {event.category}
                      </div>

                      {event.isUpcoming ? (
                        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                          Open for RSVP
                        </div>
                      ) : (
                        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-gray-700 text-gray-200 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                          Completed
                        </div>
                      )}
                    </div>

                    {/* Event Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#B5122B] mb-2 font-['Outfit']">
                        <Calendar size={14} />
                        <span>{event.date}</span>
                      </div>

                      <h3 className="text-xl font-bold font-['Cinzel'] text-[#17151C] leading-snug mb-3 group-hover:text-[#B5122B] transition-colors line-clamp-2">
                        {event.title}
                      </h3>

                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3 mb-4 font-normal">
                        {event.description}
                      </p>

                      <div className="space-y-2 text-xs text-gray-600 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-[#D6A72C] shrink-0" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={14} className="text-[#B5122B] shrink-0" />
                          <span className="truncate">{event.venueName}</span>
                        </div>
                        {event.speaker && (
                          <div className="flex items-center gap-2 text-[11px] text-[#4B3B72] font-semibold pt-1">
                            <span className="text-gray-400">Speaker:</span>
                            <span className="text-gray-800">{event.speaker}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-6 pt-0">
                    <div className="flex items-center gap-2">
                      <button
                        id={`event-view-details-${event.id}`}
                        onClick={() => setSelectedEventDetails(event)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-800 text-xs font-bold uppercase tracking-wider border border-gray-200 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Info size={14} className="text-gray-500" />
                        <span>View Details</span>
                      </button>

                      {event.isUpcoming ? (
                        <button
                          id={`event-rsvp-btn-${event.id}`}
                          onClick={() => onSelectEventForRSVP(event)}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-1.5"
                        >
                          <Users size={14} />
                          <span>Register</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => onNavigate('media')}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#4B3B72] text-xs font-bold uppercase tracking-wider border border-purple-200 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <span>See Media</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Details Modal */}
      {selectedEventDetails && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedEventDetails(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 sm:h-80 bg-[#17151C]">
              <img
                src={selectedEventDetails.imageUrl}
                alt={selectedEventDetails.title}
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

              <button
                onClick={() => setSelectedEventDetails(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#17151C] text-[#FBD560] border border-white/20">
                  {selectedEventDetails.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="flex items-center gap-2 text-xs font-bold text-[#FBD560] mb-1 font-['Outfit']">
                  <Calendar size={14} />
                  <span>{selectedEventDetails.date}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold font-['Cinzel'] uppercase leading-snug">
                  {selectedEventDetails.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F7F5FA] border border-gray-200/80 text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock size={16} className="text-[#D6A72C] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Time:</span>
                    <span className="text-gray-700">{selectedEventDetails.time}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-[#B5122B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Venue:</span>
                    <span className="text-gray-700">{selectedEventDetails.venueName}</span>
                  </div>
                </div>

                {selectedEventDetails.speaker && (
                  <div className="flex items-start gap-2.5 sm:col-span-2 pt-2 border-t border-gray-200/60">
                    <Users size={16} className="text-[#4B3B72] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-gray-900 block uppercase tracking-wider text-[10px]">Guest / Host Speaker:</span>
                      <span className="text-gray-800 font-medium">{selectedEventDetails.speaker}</span>
                    </div>
                  </div>
                )}
              </div>

              {selectedEventDetails.themeVerse && (
                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 text-xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B48218] block mb-1">
                    Scripture Anchor:
                  </span>
                  <p className="italic font-serif text-gray-800 text-sm">
                    "{selectedEventDetails.themeVerse}"
                  </p>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-['Outfit']">
                  About This Event:
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedEventDetails.description}
                </p>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedEventDetails(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Close
              </button>

              {selectedEventDetails.isUpcoming ? (
                <button
                  onClick={() => {
                    const evt = selectedEventDetails;
                    setSelectedEventDetails(null);
                    onSelectEventForRSVP(evt);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center gap-2"
                >
                  <Users size={14} />
                  <span>Reserve Free Seat</span>
                </button>
              ) : (
                <span className="text-xs text-gray-500 italic">
                  This event took place in the past.
                </span>
              )}
            </div>
          </div>
        </div>
      )}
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
