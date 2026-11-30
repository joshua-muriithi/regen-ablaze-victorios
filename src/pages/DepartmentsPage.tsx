import React from 'react';
import { 
  ShieldCheck, 
  Music, 
  HeartHandshake, 
  Sliders, 
  Video, 
  Flame, 
  Globe, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles 
} from 'lucide-react';
import { DEPARTMENTS_DATA } from '../data/mockData';
import { PageRoute } from '../types';
import { HeroBackgroundSlideshow } from '../components/common/HeroBackgroundSlideshow';

interface DepartmentsPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectDepartmentForVolunteer?: (deptName: string) => void;
}

export const DepartmentsPage: React.FC<DepartmentsPageProps> = ({
  onNavigate,
  onSelectDepartmentForVolunteer
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck size={26} />;
      case 'Music': return <Music size={26} />;
      case 'HeartHandshake': return <HeartHandshake size={26} />;
      case 'Sliders': return <Sliders size={26} />;
      case 'Video': return <Video size={26} />;
      case 'Flame': return <Flame size={26} />;
      case 'Globe': return <Globe size={26} />;
      case 'TrendingUp': return <TrendingUp size={26} />;
      default: return <Sparkles size={26} />;
    }
  };

  const handleJoinDepartment = (deptName: string) => {
    if (onSelectDepartmentForVolunteer) {
      onSelectDepartmentForVolunteer(deptName);
    }
    onNavigate('get-involved');
  };

  return (
    <div id="departments-page-root" className="min-h-screen bg-[#F7F5FA]">
      {/* Header */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center py-16 bg-[#17151C] text-white text-center overflow-hidden">
        <HeroBackgroundSlideshow />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#FBD560] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <ShieldCheck size={14} />
            <span>Ministry Arms & Operational Teams</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Cinzel'] tracking-tight uppercase">
            Ministry Departments
          </h1>
          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Every department functions as a vital organ in the body of Christ, serving with excellence and devotion.
          </p>
        </div>
      </section>

      {/* 8 Department Cards Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DEPARTMENTS_DATA.map((dept) => {
              const isCrimson = dept.accentColor === 'crimson';
              const isPurple = dept.accentColor === 'purple';
              const isGold = dept.accentColor === 'gold';

              return (
                <div
                  key={dept.id}
                  className="rounded-3xl bg-white border border-gray-100 p-8 shadow-lg shadow-purple-950/5 hover:shadow-2xl transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${
                        isCrimson 
                          ? 'bg-[#B5122B] text-white' 
                          : isPurple 
                          ? 'bg-[#4B3B72] text-white' 
                          : 'bg-[#D6A72C] text-[#17151C]'
                      }`}>
                        {getIcon(dept.iconName)}
                      </div>

                      <span className="text-[11px] font-mono font-bold tracking-widest text-gray-400 bg-[#F7F5FA] px-3 py-1 rounded-full uppercase">
                        {dept.code}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] mb-3 group-hover:text-[#B5122B] transition-colors">
                      {dept.name}
                    </h3>

                    <p className="text-sm text-gray-600 leading-relaxed mb-6 font-normal">
                      {dept.description}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="space-y-2.5 mb-6">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block font-['Outfit']">
                        Core Responsibilities:
                      </span>
                      {dept.keyResponsibilities.map((resp, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-700">
                          <CheckCircle2 size={15} className={`shrink-0 mt-0.5 ${
                            isCrimson ? 'text-[#B5122B]' : isPurple ? 'text-[#4B3B72]' : 'text-[#D6A72C]'
                          }`} />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>

                    {dept.meetingSchedule && (
                      <div className="p-3 rounded-xl bg-[#F7F5FA] border border-gray-100 flex items-center gap-2 text-xs text-gray-600 mb-6">
                        <Clock size={14} className="text-[#D6A72C] shrink-0" />
                        <span>Schedule: <strong>{dept.meetingSchedule}</strong></span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-gray-100">
                    <button
                      onClick={() => handleJoinDepartment(dept.name)}
                      className="w-full py-3 rounded-xl bg-gray-50 hover:bg-[#B5122B] hover:text-white text-gray-800 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 font-['Outfit']"
                    >
                      <span>Apply to Serve in {dept.name}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
