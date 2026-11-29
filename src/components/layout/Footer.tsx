import React from 'react';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Flame, 
  ArrowUpRight, 
  Smartphone, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { Logo } from '../brand/Logo';
import { PageRoute } from '../../types';
import { GIVING_CHANNELS, SOCIAL_MEDIA_CHANNELS } from '../../data/mockData';
import { SocialPlatformIcon } from '../common/SocialPlatformIcon';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
  onOpenStaffPortal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onNavigate, 
  onOpenGiving,
  onOpenStaffPortal
}) => {
  const handleLinkClick = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="relative bg-[#17151C] text-gray-300 border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Decorative flame background ambient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#B5122B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#4B3B72]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Callout / Partner Banner */}
        <div className="mb-14 p-8 rounded-3xl bg-gradient-to-r from-[#B5122B] via-[#4B3B72] to-[#17151C] text-white shadow-2xl border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} />
              <span>Partner With God's Fire</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-['Cinzel'] tracking-wide">
              Setting Lives, Homes & Generations Ablaze
            </h3>
            <p className="text-sm text-purple-100/80 max-w-xl">
              Join us in spreading the Gospel through crusades, church services, youth outreach, and charity across Kenya and Africa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenGiving}
              className="px-6 py-3.5 rounded-xl bg-[#D6A72C] hover:bg-[#e0b439] text-[#17151C] font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
            >
              <Smartphone size={16} />
              <span>Give via M-Pesa</span>
            </button>
            <button
              onClick={() => handleLinkClick('get-involved')}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/30 transition-all flex items-center gap-2"
            >
              <span>Join As Volunteer</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* 4 Column Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Slogan */}
          <div className="space-y-4">
            <Logo size="xl" theme="dark" onClick={() => handleLinkClick('home')} />

            <div className="pt-2">
              <span className="text-xs font-bold text-[#FBD560] tracking-widest uppercase block font-['Outfit']">
                Replenish. Refill. Revive.
              </span>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                A faith-based organization committed to worship, spiritual growth, mentorship, healing, evangelism, and transforming communities through the love of Jesus Christ.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold text-[#B5122B] uppercase tracking-wider mb-1">
                <Flame size={14} className="fill-[#B5122B]" />
                <span>Our Motto Anchor</span>
              </div>
              <p className="text-[11px] text-gray-300 italic font-serif">
                "The Lord revives the courage of those who wait upon Him. He gives strength to the tired and exhausted."
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links & Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6A72C] font-['Outfit'] mb-4 flex items-center gap-2">
              <span>Quick Navigation</span>
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Home', page: 'home' },
                { label: 'About Ablaze', page: 'about' },
                { label: 'Our Leadership', page: 'leadership' },
                { label: 'Ministry Programmes', page: 'programs' },
                { label: 'Missions & Outreach', page: 'missions' },
                { label: 'Beyond the Wedding Day', page: 'beyond-wedding' },
                { label: 'Ministry Departments', page: 'departments' },
              ].map((item) => (
                <li key={item.page}>
                  <button
                    onClick={() => handleLinkClick(item.page as PageRoute)}
                    className="text-gray-400 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1.5"
                  >
                    <span className="text-gray-600">›</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Ministries & Engage */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6A72C] font-['Outfit'] mb-4 flex items-center gap-2">
              <span>Media & Experiences</span>
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Upcoming Events & Calendar', page: 'events' },
                { label: 'Video Sermons & Worship', page: 'media' },
                { label: 'Audio Podcasts & Teachings', page: 'media' },
                { label: 'Ministry Photo Gallery', page: 'media' },
                { label: 'Volunteer / Serve', page: 'get-involved' },
                { label: 'Contact & Fellowship Locations', page: 'contact' },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(item.page as PageRoute)}
                    className="text-gray-400 hover:text-white hover:translate-x-1 transition-all flex items-center gap-1.5"
                  >
                    <span className="text-gray-600">›</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6A72C] font-['Outfit'] mb-4">
              Connect With Ablaze
            </h4>

            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#B5122B] shrink-0 mt-0.5" />
                <span className="text-gray-400 leading-relaxed">
                  {GIVING_CHANNELS.contactOffice.officeAddress}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#D6A72C] shrink-0" />
                <span className="text-gray-400">
                  {GIVING_CHANNELS.contactOffice.phone}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#8D7DB8] shrink-0" />
                <span className="text-gray-400">
                  {GIVING_CHANNELS.contactOffice.email}
                </span>
              </div>
            </div>

            {/* M-Pesa Quick Giving Box */}
            <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs">
              <div className="flex items-center justify-between text-[11px] font-bold text-gray-300 mb-1">
                <span className="text-emerald-400">M-Pesa Paybill:</span>
                <span className="font-mono text-[#FBD560]">{GIVING_CHANNELS.mpesaPaybill.businessNumber}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-gray-400">
                <span>Account:</span>
                <span className="font-mono text-gray-200">{GIVING_CHANNELS.mpesaPaybill.accountNumber}</span>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="pt-2">
              <div className="flex items-center gap-2.5">
                {SOCIAL_MEDIA_CHANNELS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.platform}: ${social.handle}`}
                    title={`${social.platform}: ${social.handle}`}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#B5122B] text-[#FBD560] hover:text-white border border-white/10 flex items-center justify-center transition-all"
                  >
                    <SocialPlatformIcon platform={social.platform} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Faith Statement */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p className="text-center sm:text-left">
            © 2026 <strong className="text-gray-300">Ablaze Victorious Generations</strong>. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-purple-400/80 font-medium">
              Replenish • Refill • Revive
            </span>
            <span className="text-gray-700">|</span>
            <span className="text-gray-400">
              Kenya & Worldwide Missions
            </span>
            <button
              onClick={() => handleLinkClick('admin')}
              className="text-purple-300 hover:text-white transition-colors flex items-center gap-1 font-semibold"
            >
              <ShieldCheck size={13} className="text-[#D6A72C]" />
              <span>Admin Command Center</span>
            </button>
            {onOpenStaffPortal && (
              <>
                <span className="text-gray-700">|</span>
                <button
                  onClick={onOpenStaffPortal}
                  className="text-gray-500 hover:text-[#FBD560] transition-colors underline decoration-dotted underline-offset-2"
                >
                  Quick DB Portal
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
