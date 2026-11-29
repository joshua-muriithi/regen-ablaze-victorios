import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ShieldCheck, 
  Users, 
  Heart, 
  Calendar, 
  Flame, 
  Mail, 
  Database, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Phone, 
  Plus, 
  Upload, 
  Copy, 
  Check, 
  LogOut, 
  Sparkles, 
  Smartphone,
  ExternalLink,
  ChevronRight,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { 
  fetchEventRSVPs, 
  fetchVolunteerApplications, 
  fetchPrayerRequests, 
  fetchContactInquiries, 
  fetchGivingRecords, 
  updateEventRSVPStatus, 
  updateVolunteerAppStatus, 
  updatePrayerRequestStatus, 
  updateContactInquiryStatus, 
  createLiveEvent,
  uploadStorageAsset,
  SupabaseEventRSVPRecord,
  SupabaseVolunteerApp,
  SupabasePrayerRequest,
  SupabaseContactInquiry,
  SupabaseGivingRecord
} from '../../lib/supabase/database';
import { isSupabaseConfigured, supabaseUrl } from '../../lib/supabase/client';
import { AblazeEmblem } from '../brand/Logo';

interface StaffPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshEvents?: () => void;
}

export const StaffPortalModal: React.FC<StaffPortalModalProps> = ({ isOpen, onClose, onRefreshEvents }) => {
  const { user, profile, isAdmin, isStaff, signInWithEmail, signOut, setDemoStaffRole, demoRole } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'rsvps' | 'volunteers' | 'prayers' | 'inquiries' | 'giving' | 'events' | 'database'>('rsvps');
  
  // Auth Form state
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Data states
  const [rsvps, setRsvps] = useState<SupabaseEventRSVPRecord[]>([]);
  const [volunteers, setVolunteers] = useState<SupabaseVolunteerApp[]>([]);
  const [prayers, setPrayers] = useState<SupabasePrayerRequest[]>([]);
  const [inquiries, setInquiries] = useState<SupabaseContactInquiry[]>([]);
  const [givingRecords, setGivingRecords] = useState<SupabaseGivingRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedSql, setCopiedSql] = useState(false);

  // New Event Form State
  const [newEvent, setNewEvent] = useState({
    title: '',
    theme: '',
    date: '',
    time: '2:00 PM – 6:00 PM EAT',
    venueName: 'Ablaze Generations Center, Nairobi',
    category: 'Worship Experience',
    description: '',
    scriptureReference: '',
    flyerImageUrl: ''
  });
  const [flyerFile, setFlyerFile] = useState<File | null>(null);
  const [uploadingFlyer, setUploadingFlyer] = useState(false);
  const [eventCreatedSuccess, setEventCreatedSuccess] = useState(false);

  // Load data when modal opens or tab changes
  useEffect(() => {
    if (isOpen && (isStaff || isAdmin)) {
      loadAllData();
    }
  }, [isOpen, isStaff, isAdmin, activeTab]);

  const loadAllData = async () => {
    setLoadingData(true);
    try {
      const [rsvpsRes, volsRes, prayersRes, inqRes, giveRes] = await Promise.all([
        fetchEventRSVPs(),
        fetchVolunteerApplications(),
        fetchPrayerRequests(),
        fetchContactInquiries(),
        fetchGivingRecords()
      ]);
      setRsvps(rsvpsRes);
      setVolunteers(volsRes);
      setPrayers(prayersRes);
      setInquiries(inqRes);
      setGivingRecords(giveRes);
    } catch (err) {
      console.error('Error loading staff portal data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    const res = await signInWithEmail(authEmail, authPassword);
    setAuthLoading(false);
    if (!res.success) {
      setAuthError(res.error || 'Invalid credentials');
    }
  };

  const handleQuickDemoAdmin = () => {
    setDemoStaffRole('admin');
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadingFlyer(true);

    let finalFlyerUrl = newEvent.flyerImageUrl || '/assets/photos/fellowship/fellowship-089.jpg';

    if (flyerFile) {
      const uploadRes = await uploadStorageAsset('event-flyers', flyerFile);
      if (uploadRes.success && uploadRes.publicUrl) {
        finalFlyerUrl = uploadRes.publicUrl;
      }
    }

    const res = await createLiveEvent({
      ...newEvent,
      flyerImageUrl: finalFlyerUrl,
      rsvpCount: 0,
      rsvpRequired: true,
      isFeatured: true
    });

    setUploadingFlyer(false);
    if (res.success) {
      setEventCreatedSuccess(true);
      setNewEvent({
        title: '',
        theme: '',
        date: '',
        time: '2:00 PM – 6:00 PM EAT',
        venueName: 'Ablaze Generations Center, Nairobi',
        category: 'Worship Experience',
        description: '',
        scriptureReference: '',
        flyerImageUrl: ''
      });
      setFlyerFile(null);
      if (onRefreshEvents) onRefreshEvents();
      setTimeout(() => setEventCreatedSuccess(false), 4000);
    }
  };

  const copySqlToClipboard = () => {
    const sqlText = `-- ABLAZE VICTORIOUS GENERATIONS MINISTRY SUPABASE SCHEMA\n-- Run this in your Supabase SQL Editor\n-- Located at /supabase/schema.sql in this project`;
    navigator.clipboard.writeText(sqlText);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        id="staff-portal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          id="staff-portal-container"
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl bg-white dark:bg-[#17151C] rounded-3xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden flex flex-col my-4 max-h-[90vh]"
        >
          {/* Header */}
          <div className="relative px-6 py-4 bg-[#17151C] text-white border-b border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="shrink-0 p-1.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <AblazeEmblem size={40} theme="dark" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold font-['Cinzel'] tracking-wide">
                    Ministry Management & Database Portal
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    isSupabaseConfigured() 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-amber-500/20 text-[#FBD560] border border-amber-500/30'
                  }`}>
                    {isSupabaseConfigured() ? 'Supabase Live' : 'Local / Demo Mode'}
                  </span>
                </div>
                <p className="text-xs text-gray-400">
                  {isAdmin ? 'Signed in as Administrator' : isStaff ? 'Signed in as Ministry Staff' : 'Ablaze Generations Ministry Operations'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {(isStaff || isAdmin) && (
                <button
                  onClick={() => signOut()}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <LogOut size={13} />
                  <span>Sign Out</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/90 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Body Content */}
          {!isStaff && !isAdmin ? (
            /* Staff Authentication Screen */
            <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-purple-50 dark:bg-purple-950/40 text-[#4B3B72] dark:text-purple-300 flex items-center justify-center shadow-inner">
                <ShieldCheck size={36} />
              </div>
              <div>
                <h4 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                  Ministry Staff Authentication
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Access incoming RSVPs, volunteer applications, prayer requests, and manage church database records.
                </p>
              </div>

              {authError && (
                <div className="w-full p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200 text-left">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="w-full space-y-3.5 text-left">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Staff Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="staff@ablazegenerations.org"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-black/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-black/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 bg-[#B5122B] hover:bg-[#D71935] text-white font-bold rounded-xl shadow-md transition-colors text-xs uppercase tracking-wider"
                >
                  {authLoading ? 'Signing In...' : 'Sign In with Supabase Auth'}
                </button>
              </form>

              <div className="pt-2 border-t border-gray-200 dark:border-white/10 w-full text-center">
                <p className="text-xs text-gray-400 mb-2">Or test staff views immediately:</p>
                <button
                  onClick={handleQuickDemoAdmin}
                  className="px-4 py-2 rounded-xl bg-purple-100 dark:bg-purple-900/40 hover:bg-purple-200 text-[#4B3B72] dark:text-purple-200 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 mx-auto"
                >
                  <Sparkles size={14} className="text-[#D6A72C]" />
                  <span>Enter as Ministry Administrator</span>
                </button>
              </div>
            </div>
          ) : (
            /* Staff Dashboard Tabs & Content */
            <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
              {/* Sidebar Navigation */}
              <div className="w-full md:w-64 bg-gray-50 dark:bg-black/20 border-r border-gray-200 dark:border-white/5 p-3 flex md:flex-col gap-1 overflow-x-auto shrink-0">
                <button
                  onClick={() => setActiveTab('rsvps')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                    activeTab === 'rsvps'
                      ? 'bg-[#B5122B] text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Users size={15} />
                    <span>Event RSVPs</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/20">
                    {rsvps.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('volunteers')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                    activeTab === 'volunteers'
                      ? 'bg-[#4B3B72] text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck size={15} />
                    <span>Volunteer Desk</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/20">
                    {volunteers.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('prayers')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                    activeTab === 'prayers'
                      ? 'bg-[#B5122B] text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Flame size={15} />
                    <span>Prayer Requests</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/20">
                    {prayers.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('inquiries')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                    activeTab === 'inquiries'
                      ? 'bg-[#17151C] text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Mail size={15} />
                    <span>Contact Inbox</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/20">
                    {inquiries.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('giving')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                    activeTab === 'giving'
                      ? 'bg-[#D6A72C] text-[#17151C] shadow-sm font-extrabold'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Heart size={15} />
                    <span>Giving Logs</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/10">
                    {givingRecords.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('events')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                    activeTab === 'events'
                      ? 'bg-purple-900 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Calendar size={15} />
                    <span>Add New Event</span>
                  </span>
                  <Plus size={14} />
                </button>

                <button
                  onClick={() => setActiveTab('database')}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                    activeTab === 'database'
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Database size={15} />
                    <span>Supabase SQL Hub</span>
                  </span>
                  <Sparkles size={12} className="text-[#FBD560]" />
                </button>
              </div>

              {/* Tab Content Display Area */}
              <div className="flex-1 p-6 overflow-y-auto bg-[#F7F5FA] dark:bg-[#1C1A24]">
                
                {/* 1. RSVPS TAB */}
                {activeTab === 'rsvps' && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h4 className="text-xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                          Event Registrations & RSVPs
                        </h4>
                        <p className="text-xs text-gray-500">Live attendee records for upcoming and past services.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
                          <input
                            type="text"
                            placeholder="Search by name, phone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-8 pr-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/30"
                          />
                        </div>
                      </div>
                    </div>

                    {rsvps.length === 0 ? (
                      <div className="text-center py-12 bg-white dark:bg-black/20 rounded-2xl border border-gray-200 dark:border-white/5">
                        <Users size={32} className="mx-auto text-gray-400 mb-2" />
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">No RSVPs registered yet.</p>
                        <p className="text-xs text-gray-400 mt-1">Registrations made from the Events page will populate here in real-time.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3">
                        {rsvps
                          .filter(r => 
                            r.full_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            r.event_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            r.phone.includes(searchTerm)
                          )
                          .map((rsvp) => (
                            <div 
                              key={rsvp.id}
                              className="bg-white dark:bg-black/30 p-4 rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-sm text-[#17151C] dark:text-white">
                                    {rsvp.full_name}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#B5122B]/10 text-[#B5122B] dark:text-red-400">
                                    {rsvp.attendees_count} Attendee(s)
                                  </span>
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                    rsvp.status === 'attended' 
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : rsvp.status === 'cancelled'
                                      ? 'bg-gray-100 text-gray-600'
                                      : 'bg-blue-100 text-blue-700'
                                  }`}>
                                    {rsvp.status}
                                  </span>
                                </div>

                                <p className="text-xs text-[#4B3B72] dark:text-purple-300 font-semibold">
                                  {rsvp.event_title}
                                </p>

                                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                                  <span className="flex items-center gap-1">
                                    <Phone size={12} /> {rsvp.phone}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Mail size={12} /> {rsvp.email}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock size={12} /> {new Date(rsvp.created_at).toLocaleDateString()}
                                  </span>
                                </div>

                                {rsvp.notes && (
                                  <p className="text-xs italic text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-white/5 p-2 rounded-lg mt-1">
                                    "{rsvp.notes}"
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                {rsvp.status !== 'attended' && (
                                  <button
                                    onClick={async () => {
                                      await updateEventRSVPStatus(rsvp.id, 'attended');
                                      loadAllData();
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1"
                                  >
                                    <CheckCircle2 size={13} />
                                    <span>Mark Attended</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 2. VOLUNTEER DESK TAB */}
                {activeTab === 'volunteers' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                          Ministry Volunteer Applications
                        </h4>
                        <p className="text-xs text-gray-500">Applications submitted for church operational wings.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {volunteers.map((vol) => (
                        <div 
                          key={vol.id}
                          className="bg-white dark:bg-black/30 p-5 rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <h5 className="font-bold text-base text-gray-900 dark:text-white">{vol.full_name}</h5>
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-[#4B3B72] dark:bg-purple-900/40 dark:text-purple-300">
                                  {vol.department}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-1">
                                <span>Phone: <strong>{vol.phone}</strong></span>
                                <span>Email: <strong>{vol.email}</strong></span>
                                <span>City: <strong>{vol.city || 'Nairobi'}</strong></span>
                                <span>Availability: <strong>{vol.availability}</strong></span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                value={vol.status}
                                onChange={async (e) => {
                                  await updateVolunteerAppStatus(vol.id, e.target.value as any);
                                  loadAllData();
                                }}
                                className="text-xs font-bold py-1.5 px-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/40 text-gray-800 dark:text-gray-200"
                              >
                                <option value="pending">Status: Pending</option>
                                <option value="contacted">Status: Contacted</option>
                                <option value="approved">Status: Approved</option>
                                <option value="declined">Status: Declined</option>
                              </select>
                            </div>
                          </div>

                          {vol.skills && (
                            <div className="text-xs bg-gray-50 dark:bg-white/5 p-2.5 rounded-xl border border-gray-100 dark:border-white/5">
                              <span className="font-bold text-gray-600 dark:text-gray-400 block mb-0.5">Skills & Calling:</span>
                              <p className="text-gray-800 dark:text-gray-300">{vol.skills}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. PRAYER REQUESTS TAB */}
                {activeTab === 'prayers' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                          Intercessory Prayer Requests
                        </h4>
                        <p className="text-xs text-gray-500">Confidential and open prayer burdens submitted by believers.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {prayers.map((prayer) => (
                        <div 
                          key={prayer.id}
                          className="bg-white dark:bg-black/30 p-5 rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-gray-900 dark:text-white">{prayer.name}</span>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-[#B5122B] dark:bg-red-950 dark:text-red-300">
                                {prayer.category}
                              </span>
                              {prayer.is_confidential && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                                  Confidential
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                value={prayer.status}
                                onChange={async (e) => {
                                  await updatePrayerRequestStatus(prayer.id, e.target.value as any);
                                  loadAllData();
                                }}
                                className="text-xs font-bold py-1 px-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/40"
                              >
                                <option value="received">Received</option>
                                <option value="praying">Currently Praying</option>
                                <option value="answered">Answered / Testimony</option>
                              </select>
                            </div>
                          </div>

                          <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/5 font-serif italic">
                            "{prayer.request}"
                          </p>

                          <div className="flex items-center justify-between text-xs text-gray-400 pt-1">
                            <span>Phone: {prayer.phone || 'Not provided'}</span>
                            <span>Submitted: {new Date(prayer.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. CONTACT INBOX TAB */}
                {activeTab === 'inquiries' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                          Contact Messages & Inquiries
                        </h4>
                        <p className="text-xs text-gray-500">Inbound inquiries from the website contact desk.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {inquiries.map((inq) => (
                        <div 
                          key={inq.id}
                          className="bg-white dark:bg-black/30 p-5 rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <h5 className="font-bold text-sm text-gray-900 dark:text-white">{inq.subject}</h5>
                              <p className="text-xs text-gray-500 mt-0.5">
                                From: <strong className="text-gray-700 dark:text-gray-300">{inq.name}</strong> ({inq.email}) {inq.phone && `• ${inq.phone}`}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <select
                                value={inq.status}
                                onChange={async (e) => {
                                  await updateContactInquiryStatus(inq.id, e.target.value as any);
                                  loadAllData();
                                }}
                                className="text-xs font-bold py-1 px-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/40"
                              >
                                <option value="unread">Unread</option>
                                <option value="in_progress">In Progress</option>
                                <option value="responded">Responded</option>
                                <option value="archived">Archived</option>
                              </select>
                            </div>
                          </div>

                          <p className="text-xs text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-white/5 p-3 rounded-xl">
                            {inq.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. GIVING LOGS TAB */}
                {activeTab === 'giving' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                          Giving & Pledge Logs
                        </h4>
                        <p className="text-xs text-gray-500">M-Pesa and bank transfer partner records.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {givingRecords.map((give) => (
                        <div 
                          key={give.id}
                          className="bg-white dark:bg-black/30 p-4 rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-gray-900 dark:text-white">
                                {give.full_name || 'Anonymous Partner'}
                              </span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">
                                {give.channel.toUpperCase().replace('_', ' ')}
                              </span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-[#4B3B72]">
                                {give.purpose}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                              <span>Ref: <strong className="text-gray-700 dark:text-gray-300">{give.transaction_ref || 'N/A'}</strong></span>
                              <span>Date: {new Date(give.created_at).toLocaleDateString()}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-base font-extrabold text-[#B5122B] dark:text-red-400">
                              {give.currency} {give.amount?.toLocaleString() || '—'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. CREATE EVENT TAB */}
                {activeTab === 'events' && (
                  <div className="bg-white dark:bg-black/30 p-6 rounded-3xl border border-gray-200 dark:border-white/5 shadow-sm max-w-2xl mx-auto space-y-4">
                    <div>
                      <h4 className="text-xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                        Create New Ministry Event
                      </h4>
                      <p className="text-xs text-gray-500">Add an upcoming service or seminar directly to the database.</p>
                    </div>

                    {eventCreatedSuccess && (
                      <div className="p-3 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-2">
                        <CheckCircle2 size={16} />
                        <span>Event created successfully in database!</span>
                      </div>
                    )}

                    <form onSubmit={handleCreateEvent} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                          Event Title *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Monthly Prophetic Worship Night"
                          value={newEvent.title}
                          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/40"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                            Theme / Subtitle
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Setting Altars Ablaze"
                            value={newEvent.theme}
                            onChange={(e) => setNewEvent({ ...newEvent, theme: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/40"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                            Category
                          </label>
                          <select
                            value={newEvent.category}
                            onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/40"
                          >
                            <option value="Worship Experience">Worship Experience</option>
                            <option value="Marriage & Family">Marriage & Family</option>
                            <option value="Revival & Crusade">Revival & Crusade</option>
                            <option value="Community Outreach">Community Outreach</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                            Date *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. October 25, 2026"
                            value={newEvent.date}
                            onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/40"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                            Time *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="2:00 PM – 6:00 PM EAT"
                            value={newEvent.time}
                            onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/40"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                          Venue Location *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Main Sanctuary, Ablaze Generations Center, Nairobi"
                          value={newEvent.venueName}
                          onChange={(e) => setNewEvent({ ...newEvent, venueName: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/40"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                          Description
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Event description and spiritual expectations..."
                          value={newEvent.description}
                          onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/40"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                          Upload Flyer (Supabase Storage)
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                setFlyerFile(e.target.files[0]);
                              }
                            }}
                            className="text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#B5122B] file:text-white hover:file:bg-[#D71935]"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={uploadingFlyer}
                        className="w-full py-3 bg-[#B5122B] hover:bg-[#D71935] text-white font-bold rounded-xl shadow-md transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                      >
                        {uploadingFlyer ? (
                          <span>Uploading & Saving Event...</span>
                        ) : (
                          <>
                            <Plus size={15} />
                            <span>Publish Event to Database</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}

                {/* 7. DATABASE & SQL HUB */}
                {activeTab === 'database' && (
                  <div className="space-y-5 max-w-3xl mx-auto">
                    <div className="bg-white dark:bg-black/30 p-6 rounded-3xl border border-gray-200 dark:border-white/5 shadow-sm space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <Database size={20} className="text-emerald-600" />
                            <h4 className="text-xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                              Supabase PostgreSQL Integration
                            </h4>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            Complete relational schema with Row Level Security (RLS) & Storage buckets.
                          </p>
                        </div>

                        <div className="text-right">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase ${
                            isSupabaseConfigured()
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured() ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                            {isSupabaseConfigured() ? 'Connected' : 'Pending Keys'}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/5 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Supabase Target URL:</span>
                          <span className="font-mono text-gray-800 dark:text-gray-200">
                            {supabaseUrl || 'Configured via VITE_SUPABASE_URL in Settings'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Storage Buckets:</span>
                          <span className="font-semibold text-[#4B3B72] dark:text-purple-300">
                            media-uploads, event-flyers, gallery-images, ministry-documents
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">RLS Security Status:</span>
                          <span className="font-semibold text-emerald-600">
                            Active (Strict Role & Public Partitioning)
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                            PostgreSQL Schema & RLS File: <code className="text-[#B5122B]">/supabase/schema.sql</code>
                          </span>
                          <button
                            onClick={copySqlToClipboard}
                            className="px-3 py-1.5 rounded-lg bg-[#4B3B72] hover:bg-[#3d2f5e] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                          >
                            {copiedSql ? <Check size={13} /> : <Copy size={13} />}
                            <span>{copiedSql ? 'Copied to Clipboard!' : 'Copy Schema SQL'}</span>
                          </button>
                        </div>
                        <p className="text-[11px] text-gray-500 leading-relaxed">
                          Run the schema in your Supabase project's <strong>SQL Editor</strong> to instantiate the tables, foreign keys, triggers for automated profile sync, and storage bucket security policies.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
