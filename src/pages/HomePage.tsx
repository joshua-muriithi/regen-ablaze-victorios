import React, { useState, useEffect } from 'react';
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
  ChevronRight,
  Smartphone,
  ExternalLink
} from 'lucide-react';
import { PageRoute, EventItem } from '../types';
import { 
  EVENTS_DATA, 
  PROGRAMS_DATA, 
  MEDIA_DATA, 
  GIVING_CHANNELS,
  YOUTUBE_CHANNEL_URL
} from '../data/mockData';
import { fetchLiveEvents, subscribeToLiveEvents } from '../lib/supabase/database';
import { AblazeFlameIcon } from '../components/brand/Logo';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';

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

  const upcomingEvents = events.filter((e) => e.isUpcoming).slice(0, 3);
  const featuredMedia = MEDIA_DATA.slice(0, 3);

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
                <img
                  src="/assets/indoor_photos/WhatsApp Image 2026-09-02 at 12.06.48.jpeg"
                  alt="Ablaze Christian Fellowship & Mentorship in Kenya"
                  className="w-full h-[440px] object-cover object-center hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17151C]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-gray-100 flex items-center gap-4">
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
                  <span>Learn More</span>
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
              onClick={() => onNavigate('events')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4B3B72] hover:text-[#B5122B] transition-colors"
            >
              <Calendar size={16} />
              <span>See full calendar</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="text-center py-14 px-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <Calendar size={40} className="mx-auto text-gray-300 mb-3" />
              <h3 className="text-lg font-bold font-['Cinzel'] text-[#17151C] uppercase">
                Events Coming Soon
              </h3>
              <p className="text-xs text-gray-500 mt-1.5 max-w-md mx-auto mb-5">
                Upcoming ministry events and outreach dates will be announced here soon. In the meantime, join our regular monthly and mid-week programmes.
              </p>
              <button
                onClick={() => onNavigate('programs')}
                className="px-6 py-2.5 rounded-xl bg-[#4B3B72] hover:bg-[#B5122B] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                View Regular Programmes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="rounded-2xl bg-white border border-gray-100 shadow-xl shadow-purple-950/5 overflow-hidden flex flex-col justify-between group hover:shadow-2xl transition-all"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#17151C]/90 backdrop-blur-md text-[#FBD560] text-[10px] font-extrabold uppercase tracking-widest">
                        {event.category}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#B5122B] mb-2">
                        <Calendar size={14} />
                        <span>{event.date}</span>
                      </div>

                      <h3 className="text-lg font-bold font-['Cinzel'] text-[#17151C] leading-snug line-clamp-2 mb-3">
                        {event.title}
                      </h3>

                      <p className="text-xs text-gray-500 line-clamp-2 mb-4">
                        {event.description}
                      </p>

                      <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-100 pt-3">
                        <div className="flex items-center gap-2">
                          <Clock size={13} className="text-[#D6A72C]" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={13} className="text-[#B5122B]" />
                          <span className="truncate">{event.venueName}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      onClick={() => onSelectEventForRSVP(event)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#4B3B72] hover:bg-[#B5122B] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Register Free RSVP</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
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
            {PROGRAMS_DATA.map((prog) => (
              <div
                key={prog.id}
                className="p-6 sm:p-8 rounded-3xl bg-[#F7F5FA] border border-gray-100 hover:border-purple-200 transition-all flex flex-col sm:flex-row gap-6 items-center group shadow-sm hover:shadow-xl"
              >
                <div className="w-full sm:w-44 h-44 rounded-2xl overflow-hidden shrink-0">
                  <img
                    src={prog.imageUrl}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex-1 space-y-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B5122B] bg-red-50 px-2.5 py-0.5 rounded-full inline-block">
                    {prog.schedule}
                  </span>

                  <h3 className="text-xl font-bold font-['Cinzel'] text-[#17151C] group-hover:text-[#B5122B] transition-colors">
                    {prog.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                    {prog.shortDescription}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => onNavigate('programs')}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4B3B72] group-hover:text-[#B5122B] transition-colors"
                    >
                      <span>Explore Program</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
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
                Rural & Urban Outpourings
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
          8. BEYOND THE WEDDING DAY (BRANDED PLATFORM HIGHLIGHT)
          ========================================================================= */}
      <section id="beyond-the-wedding-preview" className="py-20 bg-gradient-to-br from-purple-50 via-white to-red-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border-2 border-purple-200/70 shadow-2xl shadow-purple-900/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4B3B72] text-white text-[11px] font-extrabold uppercase tracking-widest">
                <Sparkles size={13} className="text-[#FBD560]" />
                <span>Specialized Family Ministry</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase leading-tight">
                Beyond the Wedding Day
              </h2>

              <p className="text-sm font-bold text-[#4B3B72] tracking-wider uppercase font-['Outfit']">
                Building Healthy Relationships, Homes & Families
              </p>

              <p className="text-sm text-gray-600 leading-relaxed font-normal">
                "Beyond the Wedding Day is a platform dedicated to relationships, marriage and family. We create conversations around marriage and family challenges and explore practical ways to overcome them."
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {[
                  'Marriage Seminars',
                  'Premarital Guidance',
                  'Relationship Articles',
                  'Intimacy Masterclasses',
                  'Parenting Circles',
                  'Counseling Support'
                ].map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#F7F5FA] border border-purple-100 text-xs font-semibold text-[#4B3B72] flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#B5122B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  id="beyond-wedding-cta-btn"
                  onClick={() => onNavigate('beyond-wedding')}
                  className="px-7 py-3.5 rounded-xl bg-[#B5122B] hover:bg-[#D71935] text-white font-bold text-xs uppercase tracking-wider font-['Outfit'] shadow-md transition-all flex items-center gap-2"
                >
                  <span>Explore Platform & Articles</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white h-40 sm:h-44">
                  <img
                    src="/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48__2__bfda3436.jpeg"
                    alt="Beyond the Wedding Day Panel Discussion & Relationship Mentorship"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white h-40 sm:h-44">
                  <img
                    src="/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48_fd7f0626.jpeg"
                    alt="Beyond the Wedding Day Seminar Fellowship Lounge"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white h-40 sm:h-44">
                  <img
                    src="/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47__1__a85f79c7.jpeg"
                    alt="Women and Family Counsel Forum"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white h-40 sm:h-44">
                  <img
                    src="/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47__2__ed793fe4.jpeg"
                    alt="Circle of Unity and Family Prayer"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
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
                <span>Explore All Videos & Podcasts</span>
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
    </div>
  );
};
