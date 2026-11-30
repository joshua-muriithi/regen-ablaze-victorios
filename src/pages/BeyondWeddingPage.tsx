import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Sparkles, 
  BookOpen, 
  Calendar, 
  Video, 
  ArrowRight, 
  CheckCircle2, 
  MessageSquareQuote, 
  FileText, 
  Download, 
  X 
} from 'lucide-react';
import { PageRoute, ArticleItem, EventItem } from '../types';
import { ARTICLES_DATA, EVENTS_DATA } from '../data/mockData';
import { fetchLiveEvents, subscribeToLiveEvents } from '../lib/supabase/database';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';

interface BeyondWeddingPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectEventForRSVP: (event: EventItem) => void;
}

export const BeyondWeddingPage: React.FC<BeyondWeddingPageProps> = ({
  onNavigate,
  onSelectEventForRSVP
}) => {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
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

  const marriageEvent = events.find((e) => e.category === 'family');

  return (
    <div id="beyond-wedding-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Platform Branded Header */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center py-16 bg-[#17151C] text-white text-center overflow-hidden">
        <HeroBackgroundSlideshow />
        {/* Glow lights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#8D7DB8]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Heart size={14} className="fill-[#FBD560]" />
            <span>Marriage, Family & Relationship Ministry</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Beyond the Wedding Day
          </h1>

          <p className="mt-2 text-sm sm:text-base text-[#FBD560] font-['Outfit'] font-semibold tracking-wide">
            Building Healthy Relationships, Homes & Families
          </p>

          <p className="mt-3 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            "Beyond the Wedding Day is a platform dedicated to relationships, marriage and family. We create conversations around marriage and family challenges and explore practical ways to overcome them."
          </p>
        </div>
      </section>

      {/* Upcoming Marriage Summit / Seminar Feature */}
      {marriageEvent && (
        <section className="py-12 -mt-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-purple-200 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="w-full lg:w-44 h-52 rounded-2xl overflow-hidden bg-[#1C122B] shrink-0 shadow-md">
              <img
                src="/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48__1__f8329616.jpeg"
                alt="Beyond the Wedding Day Event Feature"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-3 flex-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B5122B] bg-red-50 px-3 py-1 rounded-full inline-block">
                Featured Couples Encounter
              </span>
              <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C]">
                {marriageEvent.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {marriageEvent.description}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-gray-500 pt-1">
                <span>🗓 {marriageEvent.date}</span>
                <span>⏰ {marriageEvent.time}</span>
                <span>📍 {marriageEvent.venueName}</span>
              </div>
            </div>

            <button
              onClick={() => onSelectEventForRSVP(marriageEvent)}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#4B3B72] to-[#B5122B] hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all shrink-0"
            >
              Reserve Couple Tickets (Free)
            </button>
          </div>
        </section>
      )}

      {/* Articles & Biblical Relationship Insights */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#4B3B72] font-['Outfit'] block mb-2">
                Biblical Guidance
              </span>
              <h2 className="text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                Relationship & Marriage Articles
              </h2>
            </div>
            <span className="text-xs text-gray-500 font-medium">Practical wisdom for courtship, marriage, and parenting</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTICLES_DATA.map((article) => (
              <div
                key={article.id}
                className="rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#17151C]/90 text-white text-[10px] font-bold uppercase tracking-wider">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-2">
                      <span>{article.date}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-lg font-bold font-['Cinzel'] text-[#17151C] group-hover:text-[#4B3B72] transition-colors leading-snug mb-2">
                      {article.title}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => setSelectedArticle(article)}
                    className="w-full py-2.5 px-4 rounded-xl bg-purple-50 hover:bg-[#4B3B72] text-[#4B3B72] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <BookOpen size={14} />
                    <span>Read Full Article</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Moments from Beyond the Wedding Day */}
      <section className="py-16 bg-[#F7F5FA] border-t border-purple-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
              Real Conversations & Prayer
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase mb-3">
              Beyond the Wedding Day Moments
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Highlights from our panel discussions, mentorship forums, and family prayer circles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                src: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48__2__bfda3436.jpeg',
                title: 'Counselors & Panel Q&A',
                caption: 'Candid biblical conversations on marriage, purpose, and home leadership.',
                contain: false,
              },
              {
                src: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47__1__a85f79c7.jpeg',
                title: 'Women & Family Panel Forum',
                caption: 'Sharing wisdom, lived testimony, and practical counsel from the stage.',
                contain: false,
              },
              {
                src: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47__2__ed793fe4.jpeg',
                title: 'Circle of Unity & Prayer',
                caption: 'Standing hand-in-hand in intercession for homes, marriages, and mothers.',
                contain: false,
              },
              {
                src: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48_fd7f0626.jpeg',
                title: 'Intimate Seminar Fellowship',
                caption: 'Warm, relaxed dialogue spaces where families grow together in grace.',
                contain: false,
              },
              {
                src: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47_230b4a28.jpeg',
                title: 'Grounded in the Word',
                caption: 'Seeking God together with open Bibles and compassionate community.',
                contain: false,
              },
              {
                src: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.48__1__f8329616.jpeg',
                title: 'Honoring Our Mothers',
                caption: 'Celebrating godly motherhood and legacy within Beyond the Wedding Day.',
                contain: true,
              },
            ].map((photo, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-purple-100 shadow-md hover:shadow-xl transition-all overflow-hidden group flex flex-col"
              >
                <div className={`relative h-64 overflow-hidden ${photo.contain ? 'bg-[#1C122B]' : 'bg-gray-100'}`}>
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      photo.contain ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold font-['Cinzel'] text-[#17151C] mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Resources & Downloadable Marriage Toolkits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase mb-3">
              Ministry Resources & Guides
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Download free conversation prompts and spiritual warfare prayer checklists for your marriage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Daily Marriage Prayer Shield',
                desc: 'A 30-day guided scriptural prayer guide for husbands and wives standing in agreement.',
                format: 'PDF Guide • 12 Pages',
              },
              {
                title: 'Premarital Discovery Questionnaire',
                desc: '50 essential questions to discuss regarding finances, in-laws, intimacy, and vision before saying "I Do".',
                format: 'Worksheet • 8 Pages',
              },
              {
                title: 'Dismantling Conflict in 5 Steps',
                desc: 'A practical framework for resolving heated disagreements without tearing down your spouse.',
                format: 'Pocket Guide • 4 Pages',
              }
            ].map((res, i) => (
              <div key={i} className="p-6 rounded-2xl bg-[#F7F5FA] border border-purple-100 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#4B3B72] text-white flex items-center justify-center mb-4">
                    <FileText size={20} />
                  </div>
                  <h3 className="text-base font-bold font-['Cinzel'] text-[#17151C] mb-2">{res.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">{res.desc}</p>
                </div>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-gray-200">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase">{res.format}</span>
                  <span className="text-[#4B3B72] font-bold inline-flex items-center gap-1">
                    <Download size={14} /> Free Resource
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Article Detail Lightbox Modal */}
      {selectedArticle && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedArticle(null)}
        >
          <div 
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6 sm:p-8 my-8 border border-gray-100 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="inline-block px-3 py-1 rounded-full bg-purple-50 text-[#4B3B72] text-[10px] font-bold uppercase tracking-wider mb-3">
              {selectedArticle.category} • {selectedArticle.readTime}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold font-['Cinzel'] text-[#17151C] mb-2">
              {selectedArticle.title}
            </h3>

            <p className="text-xs text-[#B5122B] font-semibold mb-6">
              By {selectedArticle.author} • Published {selectedArticle.date}
            </p>

            <div className="space-y-4 text-sm text-gray-700 leading-relaxed max-h-[50vh] overflow-y-auto pr-2">
              {selectedArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              {selectedArticle.keyTakeaways && (
                <div className="p-4 rounded-2xl bg-[#F7F5FA] border border-purple-100 mt-6 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#4B3B72]">
                    Key Takeaways:
                  </h4>
                  {selectedArticle.keyTakeaways.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                      <CheckCircle2 size={14} className="text-[#B5122B] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2 rounded-xl bg-[#4B3B72] text-white text-xs font-bold uppercase tracking-wider"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
