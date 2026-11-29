import React, { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  Heart, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  Calendar 
} from 'lucide-react';
import { Logo } from '../components/brand/Logo';
import { PageRoute } from '../types';
import { FAQS_DATA, SOCIAL_MEDIA_CHANNELS } from '../data/mockData';
import { submitContactInquiry } from '../lib/supabase/database';
import { SocialPlatformIcon } from '../components/common/SocialPlatformIcon';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate: _onNavigate, onOpenGiving: _onOpenGiving }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await submitContactInquiry({
      name,
      email,
      phone,
      subject,
      message
    });
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div id="about-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Hero Header */}
      <section className="relative py-24 bg-[#17151C] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/annual thanks_giving/IMG-20261019-WA0037_d28e05c4.jpg"
            alt="About Ablaze Victorious Generations"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17151C] via-[#17151C]/90 to-[#17151C]/70" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="mb-6">
            <Logo size="2xl" theme="dark" variant="full" />
          </div>

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Flame size={14} className="text-[#B5122B]" />
            <span>Faith • Fire • Transformation</span>
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            About Ablaze Victorious Generations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-purple-200/90 max-w-2xl mx-auto font-serif italic">
            "Replenish. Refill. Revive."
          </p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 text-gray-700 leading-relaxed text-base sm:text-lg">
            <div className="p-6 rounded-3xl bg-[#F7F5FA] border border-purple-100/80 shadow-sm">
              <p className="text-lg sm:text-xl font-medium text-[#17151C] leading-relaxed">
                <strong className="text-[#B5122B] font-bold">Ablaze Victorious Generations (AVG)</strong> is a faith-based Christian organization committed to worship, spiritual guidance, mentorship, and healing to people from all walks of faith and origin.
              </p>
            </div>

            <p>
              Born out of a deep burden to see revival across families, marriages, youth, and society at large, Ablaze exists as a sanctuary where believers encounter the tangible presence of God. We believe that when lives are grounded in the Word of God and filled with the Holy Spirit, they become victorious instruments of light and change in their communities.
            </p>

            <p>
              From our monthly worship gatherings and mid-week prayer fellowships to open-air evangelistic crusades in rural and urban Kenya, our heartbeat is simple: to rekindle the fire of Jesus Christ in hearts, restore hope to the discouraged, and build solid, godly foundations that endure from generation to generation.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Grid */}
      <section className="py-20 bg-[#F7F5FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-purple-950/5">
              <div className="w-12 h-12 rounded-2xl bg-[#D6A72C] text-[#17151C] flex items-center justify-center font-bold mb-6">
                <Sparkles size={24} />
              </div>
              <h2 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase mb-4">
                Our Vision
              </h2>
              <blockquote className="text-base text-gray-700 italic border-l-4 border-[#D6A72C] pl-4 leading-relaxed font-serif">
                "To see a healed society, homes, marriages and young people's lives be set on fire for God."
              </blockquote>
            </div>

            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-red-950/5">
              <div className="w-12 h-12 rounded-2xl bg-[#B5122B] text-white flex items-center justify-center font-bold mb-6">
                <Flame size={24} />
              </div>
              <h2 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase mb-4">
                Our Mission
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                "To reach out to God's people from all walks of life, faith and origin with the love of Christ; to rekindle the fire of Christ in them, restoring Christ's hope and faith by spreading the Gospel through evangelistic crusades, church services, charity, street worship, youth outreach and evangelistic missions in communities across Kenya, Africa and beyond."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
              Our Foundations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
              The Three Pillars of Ablaze
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#F7F5FA] border border-purple-100">
              <div className="w-12 h-12 rounded-xl bg-[#4B3B72] text-white flex items-center justify-center mb-4">
                <Heart size={22} />
              </div>
              <h3 className="text-xl font-bold font-['Cinzel'] text-[#4B3B72] uppercase mb-3">
                1. Replenish
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                "When you take time in God's presence, you allow Him to replenish your spirit and empower you to serve others from an overflow."
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F7F5FA] border border-amber-100">
              <div className="w-12 h-12 rounded-xl bg-[#D6A72C] text-[#17151C] flex items-center justify-center mb-4">
                <Sparkles size={22} />
              </div>
              <h3 className="text-xl font-bold font-['Cinzel'] text-[#B48218] uppercase mb-3">
                2. Refill
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                "As we interact with the Holy Spirit, He strengthens our faith and keeps us rooted in the Word of God."
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F7F5FA] border border-red-100">
              <div className="w-12 h-12 rounded-xl bg-[#B5122B] text-white flex items-center justify-center mb-4">
                <Flame size={22} />
              </div>
              <h3 className="text-xl font-bold font-['Cinzel'] text-[#B5122B] uppercase mb-3">
                3. Revive
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                "The Lord revives the courage of those who wait upon Him. He gives strength to the tired and the exhausted."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scripture Anchor Banner */}
      <section className="py-16 bg-[#17151C] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold text-[#FBD560] tracking-widest uppercase font-['Outfit'] block">
            Biblical Foundation
          </span>
          <blockquote className="text-xl sm:text-2xl font-serif italic text-purple-100 leading-relaxed">
            "The fire on the altar shall be kept burning on it; it shall not go out."
          </blockquote>
          <span className="text-xs font-semibold text-gray-400 block tracking-widest uppercase">
            Leviticus 6:12
          </span>
        </div>
      </section>

      {/* Contact & Fellowship Location Section */}
      <section id="about-contact-section" className="py-20 bg-[#F7F5FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-[#B5122B] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              <Mail size={14} />
              <span>Connect & Fellowship</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase">
              Contact & Location
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
              We would love to hear from you, pray with you, or welcome you to our fellowship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info & Fellowship Timings */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#B5122B] font-['Outfit'] block mb-1">
                    Get In Touch
                  </span>
                  <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
                    Ablaze Ministry Office
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-[#B5122B] flex items-center justify-center shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">Main Gathering Center:</span>
                      <span className="font-semibold text-gray-900">Ablaze Victorious Generations Center, Nairobi, Kenya</span>
                      <p className="text-xs text-gray-500 mt-0.5">Off Thika Superhighway / CBD Hub, Nairobi</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#4B3B72] flex items-center justify-center shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">Phone & WhatsApp:</span>
                      <a href="tel:0792816300" className="font-semibold text-gray-900 hover:text-[#B5122B] block">
                        0792816300
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#D6A72C] flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">Official Emails:</span>
                      <a href="mailto:info@ablazegenerations.org" className="font-semibold text-gray-900 hover:text-[#B5122B] block">
                        info@ablazegenerations.org
                      </a>
                      <a href="mailto:prayer@ablazegenerations.org" className="font-semibold text-gray-900 hover:text-[#B5122B] block">
                        prayer@ablazegenerations.org
                      </a>
                    </div>
                  </div>
                </div>

                {/* Official Social Media Icons */}
                <div className="pt-5 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    {SOCIAL_MEDIA_CHANNELS.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.platform}: ${social.handle}`}
                        title={`${social.platform}: ${social.handle}`}
                        className="w-10 h-10 rounded-xl bg-[#F7F5FA] hover:bg-[#B5122B] text-[#B5122B] hover:text-white border border-gray-200/80 flex items-center justify-center transition-all"
                      >
                        <SocialPlatformIcon platform={social.platform} size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Weekly Fellowship Schedule Card */}
              <div className="bg-[#17151C] text-white rounded-3xl p-8 shadow-xl space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-[#FBD560] font-['Outfit']">
                  Regular Fellowship Schedule
                </h4>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <Calendar size={18} className="text-[#B5122B] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-white uppercase">Monthly Worship Experience</h5>
                      <p className="text-[11px] text-gray-300">Every Last Saturday of the Month • 10:00 AM – 2:00 PM</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">AEA PLAZA, Valley Road</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <Clock size={18} className="text-[#D6A72C] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-white uppercase">Wednesday Fellowships</h5>
                      <p className="text-[11px] text-gray-300">Every 2nd & 3rd Wednesday of the Month • 5:00 PM – 7:30 PM</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">Tumaini House 7th floor (behind KCB Kencom)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Message Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-xl shadow-purple-950/5">
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C]">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-sm text-gray-600 max-w-md mx-auto">
                      Thank you, <strong className="text-[#B5122B]">{name}</strong>. Our Secretariat team will review your message and reply back to <strong>{email || phone}</strong> shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="px-6 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 mt-4"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#B5122B] font-['Outfit'] block mb-1">
                        Online Desk
                      </span>
                      <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
                        Send Us A Message
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Inquire about our missions, youth outreach visits, or counseling appointments.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John / Mary Doe"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0792816300"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                          Subject / Inquiry Type
                        </label>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30 bg-white"
                        >
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Youth Outreach Invitation">Invite Ablaze for Youth Outreach / CU Mission</option>
                          <option value="Beyond the Wedding Counseling">Marriage & Family Counseling (Beyond the Wedding)</option>
                          <option value="Crusade Partnership">Community Crusade Partnership</option>
                          <option value="Giving Support">Giving & Sponsorship Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Your Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can we assist or minister to you?"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 disabled:opacity-60 text-white font-extrabold text-xs uppercase tracking-widest font-['Outfit'] shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Send size={15} />
                      <span>{isSubmitting ? 'Sending...' : 'Send Direct Message'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Accordion */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B5122B] font-['Outfit'] block mb-1">
              Visitor Information
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200/80 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 bg-[#F7F5FA] hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-sm font-bold font-['Cinzel'] text-[#17151C]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-gray-500 transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#B5122B]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 py-4 bg-white text-xs sm:text-sm text-gray-700 leading-relaxed border-t border-gray-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
