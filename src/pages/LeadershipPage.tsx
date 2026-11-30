import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  Sparkles, 
  Flame, 
  Heart, 
  ArrowRight 
} from 'lucide-react';
import { LEADERS_DATA, DEPARTMENT_LEADERS_DATA } from '../data/mockData';
import { PageRoute } from '../types';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';

interface LeadershipPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const LeadershipPage: React.FC<LeadershipPageProps> = ({ onNavigate }) => {
  return (
    <div id="leadership-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header Banner */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center py-16 bg-[#17151C] text-white text-center overflow-hidden">
        <HeroBackgroundSlideshow />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <ShieldCheck size={15} />
            <span>Ministry Governance</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Our Leadership
          </h1>

          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Serving with vision, integrity and commitment.
          </p>
        </div>
      </section>

      {/* Leadership Profile Cards Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
              Executive Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase mb-3">
              Board Members
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Meet the servant leaders ordained and appointed to steer the vision, operations, and spiritual oversight of Ablaze Victorious Generations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {LEADERS_DATA.map((leader) => (
              <div
                key={leader.id}
                className={`rounded-3xl bg-white border overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${
                  leader.isVisionBearer
                    ? 'border-2 border-[#B5122B]/50 ring-4 ring-[#B5122B]/10 shadow-red-950/10'
                    : 'border-gray-100 shadow-purple-950/5 hover:border-purple-200'
                }`}
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative h-72 sm:h-80 overflow-hidden bg-gray-100">
                    <img
                      src={leader.photoUrl}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#17151C]/80 via-transparent to-transparent" />
                    
                    {leader.isVisionBearer && (
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#B5122B] text-white text-[10px] font-extrabold uppercase tracking-widest shadow-md flex items-center gap-1.5">
                        <Flame size={12} className="fill-white" />
                        <span>Vision Bearer</span>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-bold font-['Cinzel'] leading-tight">
                        {leader.name}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#FBD560] mt-1 font-['Outfit']">
                        {leader.position}
                      </p>
                    </div>
                  </div>

                  {/* Profile Details Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
                      <span className="font-semibold text-[#4B3B72]">Ablaze Executive Board</span>
                      <span className="text-[10px] bg-purple-50 text-[#4B3B72] px-2 py-0.5 rounded-full font-bold uppercase">
                        Active
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <div className="w-full py-2.5 rounded-xl bg-[#F7F5FA] border border-gray-100 text-center text-xs font-semibold text-gray-600">
                    {leader.position}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Departmental Heads Section */}
          <div className="mt-20 pt-16 border-t border-gray-200/80">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#B5122B] font-['Outfit'] block mb-2">
                Ministry Operations
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cinzel'] text-[#17151C] uppercase mb-3">
                Departmental Heads
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Dedicated department leaders stewarding ministry protocols, administration, worship music, missions, and counseling &amp; welfare.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {DEPARTMENT_LEADERS_DATA.map((leader) => (
                <div
                  key={leader.id}
                  className="rounded-3xl bg-white border border-gray-100 overflow-hidden shadow-lg shadow-purple-950/5 hover:border-purple-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    {/* Photo Container */}
                    <div className="relative h-72 sm:h-80 overflow-hidden bg-gradient-to-br from-[#241E30] via-[#1C1826] to-[#17151C]">
                      {leader.photoUrl ? (
                        <img
                          src={leader.photoUrl}
                          alt={leader.name}
                          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#17151C]/80 via-transparent to-transparent" />

                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="text-xl font-bold font-['Cinzel'] leading-tight">
                          {leader.name}
                        </h3>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#FBD560] mt-1 font-['Outfit']">
                          {leader.position}
                        </p>
                      </div>
                    </div>

                    {/* Profile Details Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
                        <span className="font-semibold text-[#4B3B72]">Ablaze Departmental Head</span>
                        <span className="text-[10px] bg-purple-50 text-[#4B3B72] px-2 py-0.5 rounded-full font-bold uppercase">
                          Active
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <div className="w-full py-2.5 rounded-xl bg-[#F7F5FA] border border-gray-100 text-center text-xs font-semibold text-gray-600">
                      {leader.position}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scripture on Servant Leadership */}
          <div className="mt-16 p-8 rounded-3xl bg-white border border-gray-100 text-center max-w-3xl mx-auto shadow-sm">
            <h4 className="text-xs font-bold text-[#B5122B] uppercase tracking-widest mb-2 font-['Outfit']">
              Biblical Foundation for Leadership
            </h4>
            <blockquote className="text-base text-gray-700 italic font-serif leading-relaxed">
              "Whoever wants to become great among you must be your servant, and whoever wants to be first must be your slave—just as the Son of Man did not come to be served, but to serve, and to give his life as a ransom for many."
            </blockquote>
            <span className="text-xs font-bold text-gray-500 block mt-2 uppercase tracking-wider">
              Matthew 20:26-28
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
