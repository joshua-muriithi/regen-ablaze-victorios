import React, { useState, useEffect, useLayoutEffect } from 'react';
import { PageRoute, EventItem } from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { GivingModal } from './components/common/GivingModal';
import { EventRSVPModal } from './components/common/EventRSVPModal';
import { AuthProvider } from './context/AuthContext';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { MissionsPage } from './pages/MissionsPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { EventsPage } from './pages/EventsPage';
import { MediaPage } from './pages/MediaPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'leadership',
  'programs',
  'missions',
  'departments',
  'events',
  'media',
  'get-involved',
  'contact',
  'admin',
];

const getRouteFromUrl = (): PageRoute => {
  if (typeof window === 'undefined') return 'home';

  const params = new URLSearchParams(window.location.search);
  const queryPage = params.get('page')?.toLowerCase() as PageRoute | undefined;
  if (queryPage && VALID_ROUTES.includes(queryPage)) {
    return queryPage;
  }

  const hashSlug = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase() as PageRoute;
  if (hashSlug && VALID_ROUTES.includes(hashSlug)) {
    return hashSlug;
  }

  const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() as PageRoute;
  if (pathSlug && VALID_ROUTES.includes(pathSlug)) {
    return pathSlug;
  }

  return 'home';
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromUrl);
  const [isGivingOpen, setIsGivingOpen] = useState(false);
  const [selectedEventForRSVP, setSelectedEventForRSVP] = useState<EventItem | null>(null);
  const [selectedDepartmentForVolunteer, setSelectedDepartmentForVolunteer] = useState<string>('Worship Team');

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const syncRouteFromLocation = () => {
      setCurrentPage(getRouteFromUrl());
    };
    window.addEventListener('popstate', syncRouteFromLocation);
    window.addEventListener('hashchange', syncRouteFromLocation);
    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation);
      window.removeEventListener('hashchange', syncRouteFromLocation);
    };
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [currentPage]);

  // Navigate cleanly to the top of the target page and keep URL in sync
  const handleNavigate = (page: PageRoute) => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setCurrentPage(page);
    const targetPath = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== targetPath || window.location.hash || window.location.search) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleSelectDepartmentForVolunteer = (deptName: string) => {
    setSelectedDepartmentForVolunteer(deptName);
  };

  // Full Screen Admin Command Center Mode (URL-accessed)
  if (currentPage === 'admin') {
    return (
      <AuthProvider>
        <AdminDashboardPage onNavigate={handleNavigate} />
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-[#F7F5FA] text-[#17151C] font-['Outfit'] selection:bg-[#B5122B] selection:text-white">
        {/* Primary Sticky Header */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenGiving={() => setIsGivingOpen(true)}
        />

        {/* Main Content Router */}
        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onOpenGiving={() => setIsGivingOpen(true)}
              onSelectEventForRSVP={(event) => setSelectedEventForRSVP(event)}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage
              onNavigate={handleNavigate}
              onOpenGiving={() => setIsGivingOpen(true)}
            />
          )}

          {currentPage === 'leadership' && (
            <LeadershipPage
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'programs' && (
            <ProgramsPage
              onNavigate={handleNavigate}
              onOpenGiving={() => setIsGivingOpen(true)}
              onSelectEventForRSVP={(event) => setSelectedEventForRSVP(event)}
            />
          )}

          {currentPage === 'missions' && (
            <MissionsPage
              onNavigate={handleNavigate}
              onOpenGiving={() => setIsGivingOpen(true)}
            />
          )}

          {currentPage === 'departments' && (
            <DepartmentsPage
              onNavigate={handleNavigate}
              onSelectDepartmentForVolunteer={handleSelectDepartmentForVolunteer}
            />
          )}

          {currentPage === 'events' && (
            <EventsPage
              onNavigate={handleNavigate}
              onSelectEventForRSVP={(event) => setSelectedEventForRSVP(event)}
            />
          )}

          {currentPage === 'media' && (
            <MediaPage
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'get-involved' && (
            <GetInvolvedPage
              onNavigate={handleNavigate}
              onOpenGiving={() => setIsGivingOpen(true)}
              initialDepartment={selectedDepartmentForVolunteer}
            />
          )}

          {currentPage === 'contact' && (
            <ContactPage
              onNavigate={handleNavigate}
            />
          )}
        </main>

        {/* Footer */}
        <Footer
          onNavigate={handleNavigate}
          onOpenGiving={() => setIsGivingOpen(true)}
        />

        {/* Global Modals */}
        <GivingModal
          isOpen={isGivingOpen}
          onClose={() => setIsGivingOpen(false)}
        />

        <EventRSVPModal
          event={selectedEventForRSVP}
          isOpen={!!selectedEventForRSVP}
          onClose={() => setSelectedEventForRSVP(null)}
        />
      </div>
    </AuthProvider>
  );
}
