import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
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
  onSelectEventForRSVP
}) => {
  const [events, setEvents] = useState<EventItem[]>(EVENTS_DATA);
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

  const { upcomingPosters, pastPosters } = useMemo(() => {
    const eventById = new Map<string, EventItem>(events.map((ev) => [ev.id, ev]));
    const coveredEventIds = new Set<string>();

    const upcoming: EventPoster[] = [];
    const past: EventPoster[] = [];

    for (const poster of EVENT_POSTERS_DATA) {
      coveredEventIds.add(poster.eventId);
      const matched = eventById.get(poster.eventId);
      const isUpcoming = matched ? matched.isUpcoming : false;
      if (isUpcoming) {
        upcoming.push(poster);
      } else {
        past.push(poster);
      }
    }

    // Include any dynamically created/admin events not already represented in EVENT_POSTERS_DATA
    for (const ev of events) {
      if (coveredEventIds.has(ev.id)) continue;
      const posterFromEvent: EventPoster = {
        id: `poster-${ev.id}`,
        eventId: ev.id,
        title: ev.title,
        date: ev.date,
        rawDate: ev.rawDate,
        time: ev.time,
        venue: ev.venueName,
        imageUrl: ev.imageUrl,
      };
      if (ev.isUpcoming) {
        upcoming.push(posterFromEvent);
      } else {
        past.push(posterFromEvent);
      }
    }

    upcoming.sort((a, b) => a.rawDate.localeCompare(b.rawDate));
    past.sort((a, b) => a.rawDate.localeCompare(b.rawDate));

    return { upcomingPosters: upcoming, pastPosters: past };
  }, [events]);

  const handleSelectPoster = (poster: EventPoster) => {
    const matchedEvent = events.find((ev) => ev.id === poster.eventId);
    if (matchedEvent) {
      setSelectedEventDetails(matchedEvent);
    }
  };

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
          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed uppercase tracking-widest">
            Explore
          </p>
        </div>
      </section>

      {/* Main Content: Upcoming & Past Event Poster Cards */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EventPostersSlideshow
            id="upcoming-events-posters"
            title="Upcoming Events"
            titleClassName="inline-block px-5 py-2 rounded-xl bg-[#B5122B] text-white shadow-sm"
            posters={upcomingPosters}
            onSelectPoster={handleSelectPoster}
            emptyMessage="New upcoming events and outreach dates will be posted here soon."
          />

          {/* Calendar Section Between Upcoming & Past Events */}
          <div className="relative overflow-hidden my-12 p-6 sm:p-8 rounded-3xl bg-[#17151C] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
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
                  View all scheduled ministry dates, times, and venues on the interactive calendar.
                </p>
              </div>
            </div>

            <button
              id="events-middle-calendar-btn"
              type="button"
              onClick={() => setIsCalendarOpen(true)}
              className="relative z-10 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Calendar size={16} />
              <span>Calendar</span>
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="border-t border-gray-200/80 pt-12">
            <EventPostersSlideshow
              id="past-events-posters"
              title="Past Events"
              titleClassName="inline-block px-5 py-2 rounded-xl bg-[#4B3B72] text-white shadow-sm"
              posters={pastPosters}
              onSelectPoster={handleSelectPoster}
              emptyMessage="No past event posters archived yet."
            />
          </div>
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
