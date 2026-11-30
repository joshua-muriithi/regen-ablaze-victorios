import React, { useState } from 'react';
import { 
  Heart, 
  HandHeart, 
  Sparkles, 
  CheckCircle2, 
  Smartphone, 
  CreditCard, 
  Flame, 
  MessageSquare, 
  Send, 
  Users 
} from 'lucide-react';
import { PageRoute } from '../types';
import { GIVING_INFO } from '../data/mockData';
import { submitVolunteerApplication, submitPrayerRequest } from '../lib/supabase/database';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';

interface GetInvolvedPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
  initialDepartment?: string;
}

export const GetInvolvedPage: React.FC<GetInvolvedPageProps> = ({
  onNavigate,
  onOpenGiving,
  initialDepartment
}) => {
  const [activeFormTab, setActiveFormTab] = useState<'volunteer' | 'prayer' | 'partner'>('volunteer');

  // Volunteer form state
  const [vName, setVName] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vPhone, setVPhone] = useState('');
  const [vCity, setVCity] = useState('');
  const [vDept, setVDept] = useState(initialDepartment || 'Worship Team');
  const [vSkills, setVSkills] = useState('');
  const [vAvailability, setVAvailability] = useState('Monthly Sundays');
  const [vSubmitted, setVSubmitted] = useState(false);
  const [vSubmitting, setVSubmitting] = useState(false);

  // Prayer request state
  const [pName, setPName] = useState('');
  const [pPhone, setPPhone] = useState('');
  const [pCategory, setPCategory] = useState('Healing & Restoration');
  const [pRequest, setPRequest] = useState('');
  const [pConfidential, setPConfidential] = useState(true);
  const [pSubmitted, setPSubmitted] = useState(false);
  const [pSubmitting, setPSubmitting] = useState(false);

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVSubmitting(true);
    await submitVolunteerApplication({
      fullName: vName,
      email: vEmail,
      phone: vPhone,
      city: vCity,
      department: vDept,
      skills: vSkills,
      availability: vAvailability
    });
    setVSubmitting(false);
    setVSubmitted(true);
  };

  const handlePrayerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPSubmitting(true);
    await submitPrayerRequest({
      name: pName,
      phone: pPhone,
      category: pCategory,
      request: pRequest,
      isConfidential: pConfidential
    });
    setPSubmitting(false);
    setPSubmitted(true);
  };

  return (
    <div id="get-involved-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center py-16 bg-[#17151C] text-white text-center overflow-hidden">
        <HeroBackgroundSlideshow />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <HandHeart size={14} />
            <span>Serve • Partner • Intercede</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Get Involved & Partner
          </h1>
          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Use your gifts, time, and resources to ignite revival and heal broken homes.
          </p>
        </div>
      </section>

      {/* Main Tabs Navigation */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex p-1.5 rounded-2xl bg-[#F7F5FA] border border-gray-200/80">
              <button
                id="tab-volunteer"
                onClick={() => setActiveFormTab('volunteer')}
                className={`px-5 sm:px-8 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  activeFormTab === 'volunteer'
                    ? 'bg-[#B5122B] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users size={15} />
                <span>Join a Department</span>
              </button>

              <button
                id="tab-partner"
                onClick={() => setActiveFormTab('partner')}
                className={`px-5 sm:px-8 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  activeFormTab === 'partner'
                    ? 'bg-[#D6A72C] text-[#17151C] shadow-md font-extrabold'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Heart size={15} />
                <span>Financial Giving</span>
              </button>

              <button
                id="tab-prayer"
                onClick={() => setActiveFormTab('prayer')}
                className={`px-5 sm:px-8 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  activeFormTab === 'prayer'
                    ? 'bg-[#4B3B72] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Flame size={15} />
                <span>Send Prayer Request</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Forms Area */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* TAB 1: VOLUNTEER IN A DEPARTMENT */}
          {activeFormTab === 'volunteer' && (
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-xl shadow-purple-950/5">
              {vSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C]">
                    Application Submitted in Faith!
                  </h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Thank you, <strong className="text-[#B5122B]">{vName}</strong>. Our Ministry Coordination and Department Leader for <strong>{vDept}</strong> will reach out to you via WhatsApp / Phone ({vPhone}) shortly.
                  </p>
                  <button
                    onClick={() => {
                      setVSubmitted(false);
                      setVName('');
                      setVEmail('');
                      setVPhone('');
                      setVSkills('');
                    }}
                    className="px-6 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 mt-4"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#B5122B] font-['Outfit'] block mb-1">
                      Servant Heart
                    </span>
                    <h2 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
                      Volunteer Application
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Fill out this form to join one of the 8 active departments in Ablaze Victorious Generations.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={vName}
                        onChange={(e) => setVName(e.target.value)}
                        placeholder="Fraciah Njoki"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={vPhone}
                        onChange={(e) => setVPhone(e.target.value)}
                        placeholder="0792816300"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={vEmail}
                        onChange={(e) => setVEmail(e.target.value)}
                        placeholder="youremail@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Town / City of Residence *
                      </label>
                      <input
                        type="text"
                        required
                        value={vCity}
                        onChange={(e) => setVCity(e.target.value)}
                        placeholder="Nairobi, Thika, Nakuru, etc."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Department Selection *
                      </label>
                      <select
                        value={vDept}
                        onChange={(e) => setVDept(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30 bg-white"
                      >
                        <option value="Worship Team">Worship Team (Vocals / Instruments)</option>
                        <option value="Media">Media (Photography, Streaming, Socials)</option>
                        <option value="Technical Team">Technical Team (Sound & Lighting)</option>
                        <option value="Ushering & Protocol">Ushering & Protocol</option>
                        <option value="Intercessory">Intercessory & Prayer Altar</option>
                        <option value="Mission Team">Mission Team (Crusades, Youth Outreach & Charity)</option>
                        <option value="Finance">Finance & Stewardship</option>
                        <option value="Core Team">Core Team & Administration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        General Availability
                      </label>
                      <select
                        value={vAvailability}
                        onChange={(e) => setVAvailability(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30 bg-white"
                      >
                        <option value="Monthly Sundays">Monthly Worship Experiences (Sundays)</option>
                        <option value="Wednesdays">Wednesday Mid-week Fellowships</option>
                        <option value="Weekend Missions">Weekend Missions & Crusades</option>
                        <option value="Flexible">Anytime As Called Upon</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Skills, Musical Instruments, or Spiritual Gifts
                    </label>
                    <textarea
                      rows={3}
                      value={vSkills}
                      onChange={(e) => setVSkills(e.target.value)}
                      placeholder="e.g., Keyboardist, Graphic Designer, Sound Engineer, Intercessor, Hospitality..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest font-['Outfit'] shadow-lg transition-all"
                  >
                    Submit Volunteer Application
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: FINANCIAL GIVING / PARTNER */}
          {activeFormTab === 'partner' && (
            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-xl space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D6A72C] font-['Outfit'] block mb-1">
                    Covenant Partnership
                  </span>
                  <h2 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
                    Partner with the Fire
                  </h2>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    Every seed you sow facilitates youth outreach Bibles, open-air crusade sound rigs, and food baskets for orphanages.
                  </p>
                </div>

                {/* M-Pesa Direct Card */}
                <div className="p-6 rounded-2xl bg-emerald-50/80 border-2 border-emerald-300 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                      <Smartphone size={20} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-emerald-950 font-['Cinzel']">
                        Safaricom M-Pesa Giving
                      </h4>
                      <span className="text-[11px] text-emerald-700 font-semibold">Instant & Transparent</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                    <div className="p-3 bg-white rounded-xl border border-emerald-200">
                      <span className="text-[10px] text-gray-500 uppercase font-bold block">Paybill No</span>
                      <span className="text-base font-mono font-extrabold text-emerald-800">{GIVING_INFO.mpesa.paybillNumber}</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-emerald-200">
                      <span className="text-[10px] text-gray-500 uppercase font-bold block">Account No</span>
                      <span className="text-base font-mono font-extrabold text-emerald-800">{GIVING_INFO.mpesa.accountNumber}</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-emerald-200">
                      <span className="text-[10px] text-gray-500 uppercase font-bold block">Account Name</span>
                      <span className="text-xs font-bold text-emerald-900">{GIVING_INFO.mpesa.accountName}</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-emerald-200">
                      <span className="text-[10px] text-gray-500 uppercase font-bold block">Reference</span>
                      <span className="text-xs font-semibold text-gray-700">{GIVING_INFO.mpesa.referenceInstructions}</span>
                    </div>
                  </div>
                </div>

                {/* Bank Transfer Card */}
                <div className="p-6 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#4B3B72] text-white flex items-center justify-center font-bold">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#17151C] font-['Cinzel']">
                        Direct Bank Transfer
                      </h4>
                      <span className="text-[11px] text-[#4B3B72] font-semibold">For Local & Diaspora Partners</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-white rounded-xl border border-purple-100">
                      <span className="text-[10px] text-gray-400 uppercase font-bold block">Bank Name:</span>
                      <span className="font-bold text-gray-800">{GIVING_INFO.bank.bankName} ({GIVING_INFO.bank.branch})</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-purple-100">
                      <span className="text-[10px] text-gray-400 uppercase font-bold block">Account Number:</span>
                      <span className="font-mono font-bold text-gray-900">{GIVING_INFO.bank.accountNumber}</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-purple-100 sm:col-span-2">
                      <span className="text-[10px] text-gray-400 uppercase font-bold block">Account Name:</span>
                      <span className="font-bold text-gray-900">{GIVING_INFO.bank.accountName}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    onClick={onOpenGiving}
                    className="px-8 py-3.5 rounded-xl bg-[#B5122B] hover:bg-[#D71935] text-white text-xs font-bold uppercase tracking-wider shadow-lg"
                  >
                    Open Interactive Giving Modal
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRAYER REQUEST SUBMISSION */}
          {activeFormTab === 'prayer' && (
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-xl space-y-6">
              {pSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-purple-50 text-[#4B3B72] flex items-center justify-center mx-auto">
                    <Flame size={36} />
                  </div>
                  <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C]">
                    Your Altar Petition Has Been Received
                  </h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Our Intercessory Ministry Department meets weekly on prayer altars and will stand in prayer agreement with you. God is faithful.
                  </p>
                  <button
                    onClick={() => {
                      setPSubmitted(false);
                      setPRequest('');
                    }}
                    className="px-6 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 mt-4"
                  >
                    Submit Another Prayer Need
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePrayerSubmit} className="space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#4B3B72] font-['Outfit'] block mb-1">
                      Intercessory Altar
                    </span>
                    <h2 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] uppercase">
                      Submit Your Prayer Request
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      "For where two or three gather in my name, there am I with them." — Matthew 18:20
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Your Name (Optional / Anonymous)
                      </label>
                      <input
                        type="text"
                        value={pName}
                        onChange={(e) => setPName(e.target.value)}
                        placeholder="Leave blank for Anonymous"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B3B72]/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        value={pPhone}
                        onChange={(e) => setPPhone(e.target.value)}
                        placeholder="0792816300"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B3B72]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Prayer Need Category
                    </label>
                    <select
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B3B72]/30 bg-white"
                    >
                      <option value="Healing & Restoration">Healing & Physical Health</option>
                      <option value="Marriage & Relationship Restoration">Marriage & Relationship Restoration (Beyond the Wedding Day)</option>
                      <option value="Youth & Children Salvation">Children & Youth Deliverance</option>
                      <option value="Financial Breakthrough">Financial Breakthrough & Employment</option>
                      <option value="Spiritual Growth & Refilling">Spiritual Growth & Refilling</option>
                      <option value="National Peace & Revival">National Peace & Revival in Kenya</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Your Prayer Request / Petition *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={pRequest}
                      onChange={(e) => setPRequest(e.target.value)}
                      placeholder="Please share what you are trusting God for..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B3B72]/30"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="confidential"
                      checked={pConfidential}
                      onChange={(e) => setPConfidential(e.target.checked)}
                      className="rounded text-[#4B3B72] focus:ring-[#4B3B72]"
                    />
                    <label htmlFor="confidential" className="text-xs text-gray-600">
                      Keep this request confidential to the Intercessory Lead Pastoral Team only
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#4B3B72] hover:bg-[#3b2e5a] text-white font-extrabold text-xs uppercase tracking-widest font-['Outfit'] shadow-lg transition-all"
                  >
                    Send to Intercessory Altar
                  </button>
                </form>
              )}
            </div>
          )}

        </div>
      </section>
    </div>
  );
};
