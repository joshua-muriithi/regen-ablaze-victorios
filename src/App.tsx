import React, { useState, useEffect } from 'react';
import { PageRoute, EventItem } from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { GivingModal } from './components/common/GivingModal';
import { EventRSVPModal } from './components/common/EventRSVPModal';
import { StaffPortalModal } from './components/admin/StaffPortalModal';
import { AuthProvider } from './context/AuthContext';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { MissionsPage } from './pages/MissionsPage';
import { BeyondWeddingPage } from './pages/BeyondWeddingPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { EventsPage } from './pages/EventsPage';
import { MediaPage } from './pages/MediaPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [isGivingOpen, setIsGivingOpen] = useState(false);
  const [isStaffPortalOpen, setIsStaffPortalOpen] = useState(false);
  const [selectedEventForRSVP, setSelectedEventForRSVP] = useState<EventItem | null>(null);
  const [selectedDepartmentForVolunteer, setSelectedDepartmentForVolunteer] = useState<string>('Worship Team');

  // Smooth scroll to top when page changes
  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDepartmentForVolunteer = (deptName: string) => {
    setSelectedDepartmentForVolunteer(deptName);
  };

  // Full Screen Admin Command Center Mode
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
          onOpenStaffPortal={() => setIsStaffPortalOpen(true)}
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

          {currentPage === 'beyond-wedding' && (
            <BeyondWeddingPage
              onNavigate={handleNavigate}
              onSelectEventForRSVP={(event) => setSelectedEventForRSVP(event)}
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
          onOpenStaffPortal={() => setIsStaffPortalOpen(true)}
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

        <StaffPortalModal
          isOpen={isStaffPortalOpen}
          onClose={() => setIsStaffPortalOpen(false)}
        />
      </div>
    </AuthProvider>
  );
}
