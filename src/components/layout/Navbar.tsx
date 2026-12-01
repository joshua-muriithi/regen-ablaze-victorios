import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Heart, 
  Sparkles
} from 'lucide-react';
import { Logo } from '../brand/Logo';
import { PageRoute } from '../../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenGiving: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenGiving,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { label: string; page: PageRoute }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Programmes', page: 'programs' },
    { label: 'Events', page: 'events' },
    { label: 'Media', page: 'media' },
    { label: 'Leadership', page: 'leadership' },
    { label: 'Departments', page: 'departments' },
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
            <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1.5">
              {navLinks.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    id={`nav-link-${link.page}`}
                    onClick={() => handleNavClick(link.page)}
                    className={`relative px-2.5 xl:px-3 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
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
            </nav>

            {/* Right CTA: Giving */}
            <div className="hidden sm:flex items-center space-x-2.5">
              <button
                id="navbar-give-btn"
                onClick={onOpenGiving}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#4B3B72] dark:text-purple-200 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/50 border border-purple-200/60 dark:border-purple-800/40 transition-all shadow-sm cursor-pointer"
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
                  <span>Support (M-Pesa / Bank)</span>
                </button>

                <button
                  onClick={() => handleNavClick('get-involved')}
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#B5122B] via-[#D71935] to-[#B5122B] flex items-center justify-center gap-2 shadow-lg shadow-red-900/20"
                >
                  <Sparkles size={16} className="text-[#FBD560]" />
                  <span>Get Involved</span>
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
