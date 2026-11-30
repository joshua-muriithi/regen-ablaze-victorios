import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Heart, 
  Sparkles, 
  ChevronDown, 
  Flame, 
  Users, 
  Calendar, 
  Film, 
  Compass, 
  Info, 
  ShieldCheck 
} from 'lucide-react';
import { Logo } from '../brand/Logo';
import { PageRoute } from '../../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
  onOpenStaffPortal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenGiving,
  onOpenStaffPortal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 48) return true;
        if (prev && y < 12) return false;
        return prev;
      });
      ticking = false;
    };

    updateScrollState();

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { label: string; page: PageRoute }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Programmes', page: 'programs' },
    { label: 'Events', page: 'events' },
    { label: 'Missions', page: 'missions' },
    { label: 'Media', page: 'media' },
  ];

  const moreLinks: { label: string; page: PageRoute; icon: any; desc: string }[] = [
    { label: 'Our Leadership', page: 'leadership', icon: Users, desc: 'Serving with vision and integrity' },
    { label: 'Departments', page: 'departments', icon: ShieldCheck, desc: 'Explore the 8 ministry operational wings' },
  ];

  return (
    <>
      {/* Constant-height layout spacer prevents page reflow and scroll-threshold shaking */}
      <div
        aria-hidden="true"
        className="h-[96px] sm:h-[116px] lg:h-[132px] w-full shrink-0"
      />

      {/* Main Fixed Navbar with Ultra-Smooth GPU-Accelerated Transition */}
      <header
        id="main-navigation-header"
        className={`fixed top-0 inset-x-0 z-40 w-full backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? 'bg-white/95 dark:bg-[#17151C]/95 shadow-md border-b border-gray-200/70 dark:border-white/10'
            : 'bg-white dark:bg-[#17151C] border-b border-gray-100 dark:border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isScrolled
                ? 'h-[68px] sm:h-[76px] lg:h-[84px]'
                : 'h-[96px] sm:h-[116px] lg:h-[132px]'
            }`}
          >
            {/* Brand Logo with Smooth GPU Transform Scaling */}
            <div
              className={`shrink-0 origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                isScrolled ? 'scale-[0.68]' : 'scale-100'
              }`}
            >
              <Logo
                size="lg"
                onClick={() => handleNavClick('home')}
                theme="auto"
              />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    id={`nav-link-${link.page}`}
                    onClick={() => handleNavClick(link.page)}
                    className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                      isActive
                        ? 'text-[#B5122B] dark:text-red-400 font-bold'
                        : 'text-gray-700 dark:text-gray-200 hover:text-[#B5122B] hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-[#B5122B] via-[#D71935] to-[#D6A72C] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}

              {/* More Dropdown (Leadership, Departments) */}
              <div className="relative">
                <button
                  id="nav-more-dropdown-btn"
                  onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                  onBlur={() => setTimeout(() => setMoreDropdownOpen(false), 200)}
                  className={`flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                    ['leadership', 'departments'].includes(currentPage)
                      ? 'text-[#B5122B] font-bold'
                      : 'text-gray-700 dark:text-gray-200 hover:text-[#B5122B] hover:bg-gray-50 dark:hover:bg-white/5'
                  }`}
                >
                  <span>More</span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${moreDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {moreDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#1C1A24] shadow-2xl border border-gray-100 dark:border-white/10 p-2 z-50"
                    >
                      {moreLinks.map((item) => {
                        const Icon = item.icon;
                        const isSubActive = currentPage === item.page;
                        return (
                          <button
                            key={item.page}
                            onClick={() => handleNavClick(item.page)}
                            className={`w-full text-left p-2.5 rounded-xl flex items-start gap-3 transition-colors ${
                              isSubActive
                                ? 'bg-red-50 dark:bg-red-950/30 text-[#B5122B]'
                                : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-800 dark:text-gray-200'
                            }`}
                          >
                            <div className="p-2 rounded-lg bg-gray-100 dark:bg-white/10 text-[#B5122B] shrink-0 mt-0.5">
                              <Icon size={16} />
                            </div>
                            <div>
                              <div className="text-xs font-bold uppercase tracking-wider">{item.label}</div>
                              <div className="text-[11px] text-gray-500 dark:text-gray-400 leading-tight mt-0.5">{item.desc}</div>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right CTA: Giving */}
            <div className="hidden sm:flex items-center space-x-2.5">
              <button
                id="navbar-give-btn"
                onClick={onOpenGiving}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#4B3B72] dark:text-purple-200 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/50 border border-purple-200/60 dark:border-purple-800/40 transition-all shadow-sm"
              >
                <Heart size={14} className="text-[#B5122B] fill-[#B5122B]" />
                <span>Give / Support</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={onOpenGiving}
                className="p-2 rounded-xl text-[#B5122B] bg-red-50 dark:bg-red-950/40 sm:hidden"
                aria-label="Give"
              >
                <Heart size={18} className="fill-[#B5122B]" />
              </button>

              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className={`lg:hidden fixed inset-x-0 bottom-0 z-30 bg-white dark:bg-[#17151C] border-t border-gray-100 dark:border-white/10 overflow-y-auto px-6 py-6 transition-[top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isScrolled ? 'top-[68px] sm:top-[76px]' : 'top-[96px] sm:top-[116px]'
            }`}
          >
            <div className="flex flex-col space-y-1">

              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 pb-1">
                Main Menu
              </div>

              {navLinks.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-red-50 dark:bg-red-950/40 text-[#B5122B] font-bold'
                        : 'text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <div className="w-2 h-2 rounded-full bg-[#B5122B]" />}
                  </button>
                );
              })}

              <div className="pt-4 pb-1 text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3">
                Organization & Ministry
              </div>

              {moreLinks.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    onClick={() => handleNavClick(item.page)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors ${
                      isActive
                        ? 'bg-purple-50 dark:bg-purple-950/40 text-[#4B3B72] dark:text-purple-300 font-bold'
                        : 'text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <Icon size={18} className="text-[#B5122B]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Mobile CTA Buttons */}
              <div className="pt-6 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenGiving();
                  }}
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-[#4B3B72] dark:text-purple-200 bg-purple-50 dark:bg-purple-950/50 border border-purple-200/80 flex items-center justify-center gap-2"
                >
                  <Heart size={16} className="text-[#B5122B] fill-[#B5122B]" />
                  <span>Support The Mission (M-Pesa / Bank)</span>
                </button>

                <button
                  onClick={() => handleNavClick('get-involved')}
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#B5122B] via-[#D71935] to-[#B5122B] flex items-center justify-center gap-2 shadow-lg shadow-red-900/20"
                >
                  <Sparkles size={16} className="text-[#FBD560]" />
                  <span>Volunteer / Get Involved</span>
                </button>

                <button
                  onClick={() => handleNavClick('admin')}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-purple-300 bg-purple-950/60 border border-purple-800/40 flex items-center justify-center gap-2"
                >
                  <ShieldCheck size={15} className="text-[#D6A72C]" />
                  <span>Admin & Staff Command Center</span>
                </button>
              </div>

              <div className="pt-6 text-center text-xs text-gray-500">
                <p className="font-semibold text-gray-700 dark:text-gray-300">Replenish. Refill. Revive.</p>
                <p className="text-[11px] mt-0.5">© 2026 Ablaze Victorious Generations</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
