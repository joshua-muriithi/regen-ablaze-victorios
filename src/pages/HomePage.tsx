import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Flame, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  Clock, 
  Heart, 
  Users, 
  Play, 
  Radio, 
  BookOpen, 
  Globe, 
  GraduationCap, 
  Cross, 
  Compass, 
  Volume2, 
  ShieldCheck, 
  CheckCircle2, 
  Smartphone,
  ExternalLink,
  X
} from 'lucide-react';
import { PageRoute, EventItem, EventPoster } from '../types';
import { 
  EVENTS_DATA, 
  EVENT_POSTERS_DATA,
  PROGRAMS_DATA, 
  MEDIA_DATA, 
  GALLERY_PHOTOS,
  GIVING_CHANNELS,
  YOUTUBE_CHANNEL_URL
} from '../data/mockData';
import { fetchLiveEvents, subscribeToLiveEvents } from '../lib/supabase/database';
import { AblazeFlameIcon } from '../components/brand/Logo';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';
import { PhotoFadeSlideshow } from '../components/common/PhotoFadeSlideshow';
import { EventPostersSlideshow } from '../components/events/EventPostersSlideshow';
import { EventCalendarModal } from '../components/events/EventCalendarModal';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
  onSelectEventForRSVP: (event: EventItem) => void;
  onSelectMediaItem?: (mediaId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenGiving,
  onSelectEventForRSVP,
  onSelectMediaItem
}) => {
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

  const upcomingPosters = useMemo(() => {
    const eventById = new Map<string, EventItem>(events.map((ev) => [ev.id, ev]));
    const coveredEventIds = new Set<string>();
    const upcoming: EventPoster[] = [];

    for (const poster of EVENT_POSTERS_DATA) {
      coveredEventIds.add(poster.eventId);
      const matched = eventById.get(poster.eventId);
      if (matched?.isUpcoming) {
        upcoming.push(poster);
      }
    }

    for (const ev of events) {
      if (coveredEventIds.has(ev.id) || !ev.isUpcoming) continue;
      upcoming.push({
        id: `poster-${ev.id}`,
        eventId: ev.id,
        title: ev.title,
        date: ev.date,
        rawDate: ev.rawDate,
        time: ev.time,
        venue: ev.venueName,
        imageUrl: ev.imageUrl,
      });
    }

    upcoming.sort((a, b) => a.rawDate.localeCompare(b.rawDate));
    return upcoming;
  }, [events]);

  const handleSelectPoster = (poster: EventPoster) => {
    const matchedEvent = events.find((ev) => ev.id === poster.eventId);
    if (matchedEvent) {
      setSelectedEventDetails(matchedEvent);
    }
  };

  const featuredMedia = MEDIA_DATA.slice(0, 3);

  const healingHavenPhotos = useMemo(() => {
    const worshipUrls = GALLERY_PHOTOS.filter((p) => p.category === 'worship').map((p) => p.imageUrl);
    const fellowshipUrls = GALLERY_PHOTOS.filter((p) => p.category === 'fellowship').map((p) => p.imageUrl);
    const interleaved: string[] = ['/assets/indoor_photos/WhatsApp Image 2026-09-02 at 12.06.48.jpeg'];
    const maxLen = Math.max(worshipUrls.length, fellowshipUrls.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < worshipUrls.length) interleaved.push(worshipUrls[i]);
      if (i < fellowshipUrls.length) interleaved.push(fellowshipUrls[i]);
    }
    return Array.from(new Set(interleaved));
  }, []);

  return (
    <div id="homepage-root" className="min-h-screen">
      {/* =========================================================================
          1. CINEMATIC HERO SECTION
          ========================================================================= */}
      <section 
        id="hero-section" 
        className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#17151C] text-white"
      >
        {/* Cinematic Backdrop Slideshow */}
        <HeroBackgroundSlideshow zoom />

        {/* Ambient Subtle Flame Glow Flares */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-[#B5122B]/25 via-[#D6A72C]/20 to-[#4B3B72]/20 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
          {/* Organization Badge */}
          {/*<motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#FBD560] text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-6 shadow-lg"
          >
            <AblazeFlameIcon size={32} theme="dark" />
            <span>Ablaze Victorious Generation</span>
          </motion.div>*/}

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-['Cinzel'] tracking-tight leading-[1.1] uppercase max-w-4xl text-balance"
          >
            Setting Ablaze{' '}
            <span className="bg-gradient-to-r from-[#D71935] via-[#FBD560] to-[#E61E38] bg-clip-text text-transparent">
              Victoriuos 
            </span>{' '}
            Generations
          </motion.h1>

          {/* Supporting Text Slogan */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 flex items-center justify-center gap-3 text-sm sm:text-lg font-bold tracking-[0.25em] uppercase font-['Outfit']"
          >
            <span className="text-[#8D7DB8]">Replenish</span>
            <span className="text-[#D6A72C]">•</span>
            <span className="text-[#FBD560]">Refill</span>
            <span className="text-[#B5122B]">•</span>
            <span className="text-[#E61E38]">Revive</span>
          </motion.div>

          {/* Short Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl font-normal leading-relaxed text-balance"
          >
            "To see a healed society, homes, marriages and young people's lives be set on fire for God."
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-join-us-btn"
              onClick={() => onNavigate('get-involved')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#B5122B] via-[#D71935] to-[#B5122B] hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest font-['Outfit'] shadow-xl shadow-red-950/50 hover:shadow-red-900/60 transition-all flex items-center justify-center gap-2 group"
            >
              <Sparkles size={16} className="text-[#FBD560] group-hover:rotate-12 transition-transform" />
              <span>Join Us</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-explore-events-btn"
              onClick={() => onNavigate('events')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest font-['Outfit'] border border-white/25 backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <Calendar size={16} className="text-[#D6A72C]" />
              <span>Explore Events</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Ambient Fade into Light Content */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#F7F5FA] to-transparent pointer-events-none" />
      </section>

      {/* =========================================================================
          2. CORE VALUES: REPLENISH • REFILL • REVIVE
          ========================================================================= */}
      <section id="core-values-section" className="py-20 bg-[#F7F5FA] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
              Our Spiritual Mandate
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] tracking-tight text-[#17151C] uppercase">
              Replenish • Refill • Revive
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#B5122B] via-[#D6A72C] to-[#4B3B72] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: REPLENISH (Purple Visual Treatment) */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="relative p-8 rounded-2xl bg-white border-2 border-purple-100/80 shadow-xl shadow-purple-900/5 flex flex-col justify-between overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-purple-100 transition-colors" />
              
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#4B3B72] text-white flex items-center justify-center mb-6 shadow-md shadow-purple-950/20">
                  <Heart size={28} className="text-purple-200" />
                </div>

                <div className="inline-block px-3 py-1 rounded-full bg-purple-50 text-[#4B3B72] text-[11px] font-bold uppercase tracking-widest mb-3">
                  In God's Presence
                </div>

                <h3 className="text-2xl font-extrabold font-['Cinzel'] text-[#4B3B72] uppercase tracking-wide mb-4">
                  Replenish
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  "When you take time in God's presence, you allow Him to replenish your spirit and empower you to serve others from an overflow."
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-purple-50 flex items-center text-xs font-bold text-[#4B3B72] uppercase tracking-wider">
                <span>Empowered</span>
              </div>
            </motion.div>

            {/* Card 2: REFILL (Gold Visual Treatment) */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="relative p-8 rounded-2xl bg-white border-2 border-amber-200/80 shadow-xl shadow-amber-900/5 flex flex-col justify-between overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-amber-100 transition-colors" />

              <div>
                <div className="w-14 h-14 rounded-xl bg-[#D6A72C] text-[#17151C] flex items-center justify-center mb-6 shadow-md shadow-amber-950/20">
                  <Sparkles size={28} className="text-[#17151C]" />
                </div>

                <div className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-[11px] font-bold uppercase tracking-widest mb-3">
                  Word & Spirit
                </div>

                <h3 className="text-2xl font-extrabold font-['Cinzel'] text-[#B48218] uppercase tracking-wide mb-4">
                  Refill
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  "As we interact with the Holy Spirit, He strengthens our faith and keeps us rooted in the Word of God."
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-amber-50 flex items-center text-xs font-bold text-[#D6A72C] uppercase tracking-wider">
                <span>Faith-rooted</span>
              </div>
            </motion.div>

            {/* Card 3: REVIVE (Red Visual Treatment) */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="relative p-8 rounded-2xl bg-white border-2 border-red-100/80 shadow-xl shadow-red-900/5 flex flex-col justify-between overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-red-100 transition-colors" />

              <div>
                <div className="w-14 h-14 rounded-xl bg-[#B5122B] text-white flex items-center justify-center mb-6 shadow-md shadow-red-950/20">
                  <Flame size={28} className="text-red-200 fill-red-200" />
                </div>

                <div className="inline-block px-3 py-1 rounded-full bg-red-50 text-[#B5122B] text-[11px] font-bold uppercase tracking-widest mb-3">
                  Ignite Courage
                </div>

                <h3 className="text-2xl font-extrabold font-['Cinzel'] text-[#B5122B] uppercase tracking-wide mb-4">
                  Revive
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  "The Lord revives the courage of those who wait upon Him. He gives strength to the tired and the exhausted."
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-red-50 flex items-center text-xs font-bold text-[#B5122B] uppercase tracking-wider">
                <span>Renewed Strength</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. WHO WE ARE (ABOUT SECTION)
          ========================================================================= */}
      <section id="who-we-are-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image with Layered Brand Border */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <PhotoFadeSlideshow
                  images={healingHavenPhotos}
                  alt="Ablaze Christian Fellowship & Mentorship in Kenya"
                  intervalMs={4000}
                  className="w-full h-[440px]"
                  imgClassName="w-full h-full object-cover object-center"
                  hoverZoomClassName="hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#17151C]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 z-20 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#B5122B] text-white flex items-center justify-center shrink-0">
                    <Flame size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#17151C]">
                      A Sanctuary for All
                    </h4>
                    <p className="text-[11px] text-gray-500">
                      Worship, spiritual guidance, mentorship and healing.
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Brand Accent Box */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 w-32 h-32 bg-[#4B3B72]/10 rounded-3xl -z-10" />
              <div className="hidden sm:block absolute -top-6 -right-6 w-32 h-32 bg-[#D6A72C]/15 rounded-3xl -z-10" />
            </div>

            {/* Right Text Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[#B5122B] text-xs font-extrabold uppercase tracking-widest">
                <Sparkles size={14} />
                <span>About us</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] tracking-tight text-[#17151C] uppercase leading-tight">
                A Healing Haven
              </h2>

              <p className="text-base text-gray-700 leading-relaxed font-normal">
                Ablaze Victorious Generations is a faith-based organization that provides a place of worship, spiritual guidance, mentorship, and healing to people from all walks of faith and origin.
              </p>

              <div className="space-y-3.5 pt-2">
                {[
                  'Christ-centered worship cultivating personal and communal renewal',
                  'Practical mentorship for young people, marriages, and families',
                  'Outreach missions extending the unconditional love of Christ across Kenya',
                  'Dedicated intercession standing in the gap for our generation'
                ].map((point, index) => (
                  <div key={index} className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle2 size={18} className="text-[#B5122B] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  id="about-learn-more-btn"
                  onClick={() => onNavigate('about')}
                  className="px-7 py-3.5 rounded-xl bg-[#4B3B72] hover:bg-[#3c2f5d] text-white font-bold text-xs uppercase tracking-wider font-['Outfit'] shadow-md transition-all flex items-center gap-2"
                >
                  <span>More</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => onNavigate('leadership')}
                  className="px-6 py-3.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs uppercase tracking-wider font-['Outfit'] transition-all"
                >
                  <span>Our Leadership</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. VISION & MISSION
          ========================================================================= */}
      <section id="vision-mission-section" className="py-20 bg-gradient-to-b from-[#17151C] to-[#201D28] text-white relative overflow-hidden">
        {/* Subtle Ambient Background Gradients */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#B5122B]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4B3B72]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#D6A72C] font-['Outfit'] block mb-2">
              Purpose
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
              Vision & Mission
            </h2>
            <div className="w-16 h-1 bg-[#B5122B] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* VISION CARD */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-[#D6A72C]/40 transition-all flex flex-col justify-between shadow-2xl relative group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#D6A72C] text-[#17151C] flex items-center justify-center font-bold">
                    <Sparkles size={24} />
                  </div>
                  
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] uppercase tracking-wide text-white mb-6">
                  Our Vision
                </h3>

                <blockquote className="text-lg sm:text-xl text-purple-100/90 font-serif leading-relaxed italic border-l-2 border-[#D6A72C] pl-4 my-4">
                  "To see a healed society, homes, marriages and young people's lives be set on fire for God."
                </blockquote>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-xs text-gray-400 flex items-center justify-between">
                <span>Transformation through Jesus Christ</span>
                <span className="text-[#D6A72C] font-bold">Kenya & beyond</span>
              </div>
            </div>

            {/* MISSION CARD */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-[#B5122B]/40 transition-all flex flex-col justify-between shadow-2xl relative group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#B5122B] text-white flex items-center justify-center font-bold">
                    <Flame size={24} />
                  </div>
               
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] uppercase tracking-wide text-white mb-6">
                  Our Mission
                </h3>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                  "To reach out to God's people from all walks of life, faith and origin with the love of Christ; to rekindle the fire of Christ in them, restoring Christ's hope and faith by spreading the Gospel through evangelistic crusades, church services, charity, street worship, youth outreach and evangelistic missions in communities across Kenya, to nations of the world."
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-xs text-gray-400 flex items-center justify-between">
                <span>Evangelism • Charity • Discipleship</span>
                <span className="text-[#B5122B] font-bold">Mark 16:15</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. UPCOMING EVENTS SPOTLIGHT
          ========================================================================= */}
      <section id="upcoming-events-preview" className="py-20 bg-[#F7F5FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
                Join us
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] tracking-tight text-[#17151C] uppercase">
                Upcoming Events
              </h2>
            </div>

            <button
              id="home-see-calendar-btn"
              type="button"
              onClick={() => setIsCalendarOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4B3B72] hover:text-[#B5122B] transition-colors cursor-pointer"
            >
              <Calendar size={16} />
              <span>See calendar</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <EventPostersSlideshow
            id="home-upcoming-events-posters"
            hideHeader
            posters={upcomingPosters}
            onSelectPoster={handleSelectPoster}
            emptyMessage="Upcoming ministry events and outreach dates will be announced here soon. In the meantime, join our regular monthly and mid-week programmes."
          />
        </div>
      </section>

      {/* =========================================================================
          6. CORE PROGRAMS SECTION
          ========================================================================= */}
      <section id="programs-overview-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
              Consistent Spiritual Nourishment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] tracking-tight text-[#17151C] uppercase">
              Our Core Programs
            </h2>
            <div className="w-16 h-1 bg-[#D6A72C] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROGRAMS_DATA.map((prog) => {
              const progPhotos = Array.from(
                new Set([
                  prog.imageUrl,
                  ...GALLERY_PHOTOS.filter((p) => p.category === prog.category)
                    .map((p) => p.imageUrl),
                ])
              );

              return (
                <div
                  key={prog.id}
                  className="rounded-3xl bg-[#F7F5FA] border border-gray-100 hover:border-purple-200 transition-all overflow-hidden flex flex-col group shadow-sm hover:shadow-xl"
                >
                  <PhotoFadeSlideshow
                    images={progPhotos}
                    alt={prog.title}
                    intervalMs={4000}
                    className="w-full h-72 sm:h-80 shrink-0"
                    imgClassName={`w-full h-full object-cover ${
                      prog.category === 'family' ? 'object-top' : 'object-center'
                    }`}
                    hoverZoomClassName="group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h3 className="text-xl sm:text-2xl font-bold font-['Cinzel'] text-[#17151C] group-hover:text-[#B5122B] transition-colors">
                        {prog.title}
                      </h3>

                      <div className="space-y-2 text-xs text-gray-600">
                        <div className="flex items-start gap-2">
                          <Calendar size={14} className="text-[#B5122B] shrink-0 mt-0.5" />
                          <span className="font-semibold text-gray-800">{prog.schedule}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin size={14} className="text-[#4B3B72] shrink-0 mt-0.5" />
                          <span>{prog.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('programs')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4B3B72] group-hover:text-[#B5122B] transition-colors cursor-pointer"
                      >
                        <span>Explore</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. MISSIONS & OUTREACH ("TAKING THE GOSPEL BEYOND THE WALLS")
          ========================================================================= */}
      <section id="missions-preview-section" className="py-20 bg-[#17151C] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#D6A72C] font-['Outfit'] block mb-2">
                Kingdom Impact
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
                Taking the Gospel Beyond the Walls
              </h2>
            </div>

            <button
              onClick={onOpenGiving}
              className="px-6 py-3 rounded-xl bg-[#B5122B] hover:bg-[#D71935] text-white font-bold text-xs uppercase tracking-wider font-['Outfit'] shadow-lg transition-all flex items-center gap-2 self-start md:self-auto shrink-0"
            >
              <Heart size={15} className="fill-white" />
              <span>Support Our Missions</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Crusades */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#B5122B] transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#B5122B] text-white flex items-center justify-center mb-4">
                  <Globe size={22} />
                </div>
                <h3 className="text-lg font-bold font-['Cinzel'] uppercase text-white mb-2 group-hover:text-[#FBD560] transition-colors">
                  Crusades
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  "Through crusades we reach people in rural and urban areas, sharing the Gospel, reaching the sick and broken, and serving communities in need."
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-white/10 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                Rural & Urban Outreaches
              </div>
            </div>

            {/* 2. Youth Outreach */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D6A72C] transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#D6A72C] text-[#17151C] flex items-center justify-center mb-4">
                  <GraduationCap size={22} />
                </div>
                <h3 className="text-lg font-bold font-['Cinzel'] uppercase text-white mb-2 group-hover:text-[#FBD560] transition-colors">
                  Youth Outreach
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  "Youth outreach provides an opportunity to reach young people and help establish a strong foundation through the Word of God."
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-white/10 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                Campuses, Youth & Communities
              </div>
            </div>

            {/* 3. Street Worship */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#4B3B72] text-white flex items-center justify-center mb-4">
                  <Volume2 size={22} />
                </div>
                <h3 className="text-lg font-bold font-['Cinzel'] uppercase text-white mb-2 group-hover:text-[#FBD560] transition-colors">
                  Street Worship
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  "We engage in street worship to reach people where they are and share the hope of Christ in public city plazas."
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-white/10 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                Urban Altars & Open Praise
              </div>
            </div>

            {/* 4. Charity Support */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center mb-4">
                  <Heart size={22} />
                </div>
                <h3 className="text-lg font-bold font-['Cinzel'] uppercase text-white mb-2 group-hover:text-[#FBD560] transition-colors">
                  Charity Support
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  "We partner with children's homes to impact children positively through fellowship, food, clothing and other essential support."
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-white/10 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                Children's Homes & Welfare
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('missions')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FBD560] hover:underline"
            >
              <span>Explore Missions Photo Galleries & Stories</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. LATEST MEDIA & SERMONS
          ========================================================================= */}
      <section id="media-preview-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
                Watch & Listen
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] tracking-tight text-[#17151C] uppercase">
                Latest Media & Worship
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B5122B] hover:bg-[#D71935] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <span>YouTube Channel</span>
                <ExternalLink size={14} />
              </a>

              <button
                onClick={() => onNavigate('media')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4B3B72] hover:text-[#B5122B] transition-colors"
              >
                <span>Explore</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredMedia.map((media) => (
              <div
                key={media.id}
                className="rounded-2xl bg-[#F7F5FA] border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <a
                    href={media.youtubeId ? `https://www.youtube.com/watch?v=${media.youtubeId}` : YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative h-48 overflow-hidden block bg-black"
                  >
                    <img
                      src={media.thumbnailUrl}
                      alt={media.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#B5122B] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play size={20} className="ml-1 fill-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 text-white text-[10px] font-mono">
                      {media.duration}
                    </div>
                  </a>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                      <span className="text-[#B5122B]">{media.category}</span>
                      <span>{media.date}</span>
                    </div>

                    <h3 className="text-base font-bold font-['Cinzel'] text-[#17151C] line-clamp-2 leading-snug mb-2 group-hover:text-[#B5122B] transition-colors">
                      {media.title}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-2">
                      {media.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center gap-2">
                  {media.youtubeId ? (
                    <a
                      href={`https://www.youtube.com/watch?v=${media.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-800 hover:bg-[#B5122B] hover:text-white hover:border-[#B5122B] transition-colors text-center"
                    >
                      Watch
                    </a>
                  ) : (
                    <button
                      onClick={() => onNavigate('media')}
                      className="flex-1 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-800 hover:bg-[#B5122B] hover:text-white hover:border-[#B5122B] transition-colors"
                    >
                      Watch / Listen Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          10. GET INVOLVED (VOLUNTEER CTA BANNER)
          ========================================================================= */}
      <section id="get-involved-cta-section" className="py-20 bg-gradient-to-r from-[#B5122B] via-[#4B3B72] to-[#17151C] text-white relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em]">
            <Users size={16} />
            <span>Join the Workforce</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase leading-tight">
            "There is a Place for You to Serve."
          </h2>

          <p className="text-base sm:text-lg text-purple-100/90 max-w-2xl mx-auto leading-relaxed">
            God has endowed you with unique spiritual gifts, creative talents, and professional skills. Whether in Worship, Media, Missions, Intercessory, or Ushering, your hands are needed to advance the Kingdom.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              id="cta-volunteer-btn"
              onClick={() => onNavigate('get-involved')}
              className="px-8 py-4 rounded-xl bg-[#D6A72C] hover:bg-[#e0b439] text-[#17151C] font-extrabold text-xs uppercase tracking-widest font-['Outfit'] shadow-xl transition-all flex items-center gap-2"
            >
              <Sparkles size={16} />
              <span>Apply to Volunteer Now</span>
            </button>

            <button
              onClick={() => onNavigate('departments')}
              className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest font-['Outfit'] border border-white/25 transition-all"
            >
              <span>Explore All 8 Departments</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          11. SUPPORT THE MISSION (M-PESA GIVING CALLOUT)
          ========================================================================= */}
      <section id="giving-callout-section" className="py-16 bg-[#F7F5FA] border-t border-gray-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#B5122B] font-['Outfit'] block">
            Kingdom Stewardship
          </span>

          <h3 className="text-2xl sm:text-3xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
            Support the Mission & Outreaches
          </h3>

          <p className="text-sm text-gray-600 max-w-xl mx-auto leading-relaxed">
            "Your support helps us reach communities, support children, serve those in need, and spread the Gospel across Kenya and beyond."
          </p>

          <div className="pt-4 flex justify-center">
            <button
              id="home-giving-trigger-btn"
              onClick={onOpenGiving}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#B5122B] to-[#D71935] text-white font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-red-950/20 hover:opacity-95 transition-all flex items-center gap-2"
            >
              <Smartphone size={18} className="text-[#FBD560]" />
              <span>Give via M-Pesa / Bank Transfer</span>
            </button>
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
                type="button"
                onClick={() => setSelectedEventDetails(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors cursor-pointer"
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
                type="button"
                onClick={() => setSelectedEventDetails(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Close
              </button>

              {selectedEventDetails.isUpcoming ? (
                <button
                  type="button"
                  onClick={() => {
                    const evt = selectedEventDetails;
                    setSelectedEventDetails(null);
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
