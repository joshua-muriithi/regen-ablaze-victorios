import React from 'react';
import { 
  Globe, 
  GraduationCap, 
  Volume2, 
  Heart, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Users, 
  Smartphone 
} from 'lucide-react';
import { PageRoute } from '../types';
import { GALLERY_PHOTOS } from '../data/mockData';

interface MissionsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
}

export const MissionsPage: React.FC<MissionsPageProps> = ({ onNavigate, onOpenGiving }) => {
  const missionPhotos = GALLERY_PHOTOS.filter((p) => ['missions', 'youth', 'charity', 'street'].includes(p.category));

  return (
    <div id="missions-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header Banner */}
      <section className="relative py-24 bg-[#17151C] text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/crusade_missions/WhatsApp Image 2026-09-01 at 11.04.08.jpeg"
            alt="Missions & Outreaches across Kenya"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17151C] via-[#17151C]/90 to-[#17151C]/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Globe size={14} />
            <span>Evangelism • Charity • Transformation</span>
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Taking the Gospel Beyond the Walls
          </h1>
          <p className="mt-4 text-base sm:text-lg text-purple-200/90 max-w-2xl mx-auto">
            Impacting communities across Kenya and Africa with the authentic, compassionate, and life-changing love of Jesus Christ.
          </p>
        </div>
      </section>

      {/* 4 Pillars of Missions & Outreach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Pillar 1: CRUSADES */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[#B5122B] text-xs font-extrabold uppercase tracking-widest">
                <Globe size={14} />
                <span>Pillar 1: Open-Air Evangelism</span>
              </div>
              <h2 className="text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                Crusades
              </h2>
              <p className="text-base text-gray-700 leading-relaxed font-normal">
                "Through crusades we reach people in rural and urban areas, sharing the Gospel, reaching the sick and broken, and serving communities in need."
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#B5122B]" />
                  <span>Open-air platforms carrying salvation, healing, and deliverance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#B5122B]" />
                  <span>Free medical camps and community support alongside the Gospel</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#B5122B]" />
                  <span>Equipping and collaborating with local churches for long-term discipleship</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/assets/crusade_missions/WhatsApp Image 2026-09-01 at 11.04.24 (2).jpeg"
                  alt="Ablaze Crusades"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Pillar 2: YOUTH OUTREACH */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/assets/youth_outreach/IMG-20261019-WA0082_b42225e7.jpg"
                  alt="Youth Outreach"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-extrabold uppercase tracking-widest">
                <GraduationCap size={14} />
                <span>Pillar 2: Youth & Campus Outreach</span>
              </div>
              <h2 className="text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                Youth Outreach
              </h2>
              <p className="text-base text-gray-700 leading-relaxed font-normal">
                "Youth outreach provides a vital opportunity to reach young people and help establish a strong foundation through the Word of God."
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D6A72C]" />
                  <span>Youth fellowships and campus Christian Union (C.U.) rallies</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D6A72C]" />
                  <span>Mentorship on purity, purpose, mental wellness, and identity</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D6A72C]" />
                  <span>Distributing Bibles, study devotionals, and mentorship resources</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 3: STREET WORSHIP */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-[#4B3B72] text-xs font-extrabold uppercase tracking-widest">
                <Volume2 size={14} />
                <span>Pillar 3: Public Altars</span>
              </div>
              <h2 className="text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                Street Worship
              </h2>
              <p className="text-base text-gray-700 leading-relaxed font-normal">
                "We engage in street worship to reach people where they are and share the hope of Christ."
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#4B3B72]" />
                  <span>Transforming city squares and transport hubs into sacred worship altars</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#4B3B72]" />
                  <span>One-on-one personal evangelism, prayer, and counseling for passersby</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#4B3B72]" />
                  <span>Bridging church boundaries to engage unchurched youth directly</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/assets/street_worship/IMG-20261019-WA0071_7f209309.jpg"
                  alt="Street Worship"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Pillar 4: CHARITY SUPPORT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/assets/childrens home visit/IMG-20261019-WA0046_0e29414b.jpg"
                  alt="Charity Support"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold uppercase tracking-widest">
                <Heart size={14} />
                <span>Pillar 4: Compassionate Care</span>
              </div>
              <h2 className="text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
                Charity Support
              </h2>
              <p className="text-base text-gray-700 leading-relaxed font-normal">
                "We partner with children's homes to impact children positively through fellowship, food, clothing and other essential support."
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Consistent monthly donations of food hampers, sanitary kits, and clothes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Mentorship, games, and spiritual encouragement with orphan children</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Educational sponsorships and stationery support</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Support Our Missions CTA Banner */}
      <section className="py-16 bg-[#17151C] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D6A72C] font-['Outfit'] block">
            Make An Eternal Difference
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] uppercase">
            Support Our Missions
          </h3>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
            Your generous financial partnership empowers us to transport teams, purchase sound systems, print tracts, and feed children in need.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenGiving}
              className="px-8 py-4 rounded-xl bg-[#B5122B] hover:bg-[#D71935] text-white font-extrabold text-xs uppercase tracking-widest font-['Outfit'] shadow-xl transition-all flex items-center gap-2 mx-auto"
            >
              <Smartphone size={16} className="text-[#FBD560]" />
              <span>Sponsor a Mission via M-Pesa</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
