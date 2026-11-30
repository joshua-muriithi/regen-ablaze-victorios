import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Sparkles, 
  Tv, 
  Heart, 
  MessageSquare, 
  DollarSign, 
  Settings, 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Upload, 
  Download, 
  ExternalLink, 
  Mail, 
  Phone, 
  Shield, 
  Flame, 
  LogOut, 
  ArrowLeft, 
  Filter, 
  RefreshCw, 
  Eye, 
  BookOpen, 
  UserCheck, 
  Building, 
  Music, 
  Video, 
  Check, 
  Lock,
  ChevronRight,
  AlertCircle,
  LayoutGrid
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase/client';
import { 
  fetchLiveEvents, 
  createLiveEvent, 
  updateLiveEvent, 
  deleteLiveEvent,
  subscribeToLiveEvents,
  fetchEventRSVPs,
  updateEventRSVPStatus,
  fetchLiveLeaders,
  createLiveLeader,
  updateLiveLeader,
  deleteLiveLeader,
  fetchLiveDepartments,
  createLiveDepartment,
  updateLiveDepartment,
  deleteLiveDepartment,
  fetchLiveMedia,
  createLiveMedia,
  updateLiveMedia,
  deleteLiveMedia,
  fetchVolunteerApplications,
  updateVolunteerAppStatus,
  deleteVolunteerApplication,
  fetchPrayerRequests,
  updatePrayerRequestStatus,
  deletePrayerRequest,
  fetchContactInquiries,
  updateContactInquiryStatus,
  deleteContactInquiry,
  fetchGivingRecords,
  updateGivingRecordStatus,
  deleteGivingRecord,
  uploadStorageAsset,
  SupabaseEventRSVPRecord,
  SupabaseVolunteerApp,
  SupabasePrayerRequest,
  SupabaseContactInquiry,
  SupabaseGivingRecord
} from '../lib/supabase/database';
import { EventItem, Leader, Department, MediaItem, PageRoute } from '../types';
import { EventScheduleCalendar } from '../components/events/EventScheduleCalendar';
import { formatEventDisplayDate, parseEventDate, toISODateKey } from '../utils/eventCalendar';

interface AdminDashboardPageProps {
  onNavigate: (page: PageRoute) => void;
}

type AdminTab = 
  | 'overview' 
  | 'events' 
  | 'leaders' 
  | 'departments' 
  | 'media' 
  | 'volunteers' 
  | 'prayers' 
  | 'inquiries' 
  | 'giving' 
  | 'settings';

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const { user, profile, isAdmin, isStaff, demoRole, setDemoStaffRole, signOut, signInWithEmail } = useAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Authentication Login State for direct login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Data states
  const [events, setEvents] = useState<EventItem[]>([]);
  const [rsvps, setRsvps] = useState<SupabaseEventRSVPRecord[]>([]);
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [volunteers, setVolunteers] = useState<SupabaseVolunteerApp[]>([]);
  const [prayers, setPrayers] = useState<SupabasePrayerRequest[]>([]);
  const [inquiries, setInquiries] = useState<SupabaseContactInquiry[]>([]);
  const [giving, setGiving] = useState<SupabaseGivingRecord[]>([]);

  // Search & Filter queries
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modal / Editing states
  const [eventsViewMode, setEventsViewMode] = useState<'calendar' | 'grid'>('calendar');
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [eventRawDate, setEventRawDate] = useState<string>(() => toISODateKey(new Date()));
  const [eventDisplayDate, setEventDisplayDate] = useState<string>(() => formatEventDisplayDate(toISODateKey(new Date())));
  const [eventIsUpcoming, setEventIsUpcoming] = useState<boolean>(true);

  const [editingLeader, setEditingLeader] = useState<Leader | null>(null);
  const [showLeaderModal, setShowLeaderModal] = useState(false);

  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [showDeptModal, setShowDeptModal] = useState(false);

  const [editingMedia, setEditingMedia] = useState<MediaItem | null>(null);
  const [showMediaModal, setShowMediaModal] = useState(false);

  const [selectedVolunteer, setSelectedVolunteer] = useState<SupabaseVolunteerApp | null>(null);
  const [selectedPrayer, setSelectedPrayer] = useState<SupabasePrayerRequest | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<SupabaseContactInquiry | null>(null);

  // Load all dashboard records
  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [
        evData,
        rsvpData,
        ldrData,
        deptData,
        medData,
        volData,
        prData,
        inqData,
        givData
      ] = await Promise.all([
        fetchLiveEvents(),
        fetchEventRSVPs(),
        fetchLiveLeaders(),
        fetchLiveDepartments(),
        fetchLiveMedia(),
        fetchVolunteerApplications(),
        fetchPrayerRequests(),
        fetchContactInquiries(),
        fetchGivingRecords()
      ]);

      setEvents(evData);
      setRsvps(rsvpData);
      setLeaders(ldrData);
      setDepartments(deptData);
      setMediaList(medData);
      setVolunteers(volData);
      setPrayers(prData);
      setInquiries(inqData);
      setGiving(givData);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
    const unsubscribe = subscribeToLiveEvents((updatedEvents) => {
      setEvents(updatedEvents);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const openCreateEventModal = (isoDate?: string) => {
    const targetIso = isoDate || toISODateKey(new Date());
    setEditingEvent(null);
    setEventRawDate(targetIso);
    setEventDisplayDate(formatEventDisplayDate(targetIso));
    setEventIsUpcoming(true);
    setShowEventModal(true);
  };

  const openEditEventModal = (event: EventItem) => {
    const parsed = parseEventDate(event);
    const iso = parsed ? toISODateKey(parsed) : (event.rawDate || toISODateKey(new Date()));
    setEditingEvent(event);
    setEventRawDate(iso);
    setEventDisplayDate(event.date || formatEventDisplayDate(iso));
    setEventIsUpcoming(event.isUpcoming !== false);
    setShowEventModal(true);
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleDirectLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await signInWithEmail(loginEmail, loginPassword);
    if (!res.success) {
      setLoginError(res.error || 'Failed to authenticate.');
    } else {
      showToast('Welcome back! Successfully logged into Ministry Command Center.');
    }
  };

  // If user is not staff/admin, display the secure credential challenge
  if (!isStaff && !isAdmin) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center p-6 bg-gradient-to-br from-[#2D2244] via-[#1F1730] to-[#17151C]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-[#1F1730] border border-purple-900/50 rounded-3xl p-8 shadow-2xl text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#B5122B]/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#B5122B] to-[#D6A72C] flex items-center justify-center text-white shadow-lg">
              <Flame size={24} className="animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight text-white">Staff & Ministry Portal</h2>
              <p className="text-xs text-purple-300">Ablaze Victorious Generations</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-purple-950/60 border border-purple-800/40 text-xs text-purple-200 mb-6 flex items-start gap-2.5">
            <Shield size={16} className="text-[#D6A72C] shrink-0 mt-0.5" />
            <span>Restricted pastoral and administrative area. Please enter your authorized credentials or use preview simulation below.</span>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-red-900/40 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle size={15} />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleDirectLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Staff Email Address</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="pastor@ablazechurch.or.ke"
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-purple-900/60 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D6A72C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-purple-900/60 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D6A72C]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#B5122B] to-[#4B3B72] hover:brightness-110 text-white font-bold text-sm tracking-wide shadow-lg transition-all"
            >
              Sign In to Command Center
            </button>
          </form>

          {/* Quick Preview Mode Testing Buttons */}
          <div className="mt-8 pt-6 border-t border-purple-900/40 text-center">
            <span className="text-[11px] uppercase tracking-wider text-purple-400 font-bold block mb-3">
              Developer & Preview Access
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setDemoStaffRole('admin');
                  showToast('Entered as Super Admin (Pastor / General Overseer)');
                }}
                className="py-2 px-3 rounded-lg bg-emerald-950/60 border border-emerald-700/50 hover:bg-emerald-900/60 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
              >
                <Shield size={13} />
                <span>Simulate Admin</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDemoStaffRole('staff');
                  showToast('Entered as Ministry Staff');
                }}
                className="py-2 px-3 rounded-lg bg-purple-950/60 border border-purple-700/50 hover:bg-purple-900/60 text-purple-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
              >
                <UserCheck size={13} />
                <span>Simulate Staff</span>
              </button>
            </div>
            
            <button
              onClick={() => onNavigate('home')}
              className="mt-4 text-xs text-gray-400 hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <ArrowLeft size={13} />
              <span>Back to Public Website</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Calculate totals for overview
  const totalRsvpCount = rsvps.reduce((acc, r) => acc + (r.attendees_count || 1), 0);
  const pendingVolunteers = volunteers.filter(v => v.status === 'pending').length;
  const openPrayers = prayers.filter(p => p.status !== 'answered').length;
  const unreadInquiries = inquiries.filter(i => i.status === 'unread').length;
  const totalGivingKES = giving.reduce((acc, g) => acc + (g.amount || 0), 0);

  return (
    <div className="min-h-screen bg-[#0F0D14] text-white flex flex-col font-['Outfit']">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-sm font-semibold border ${
              notification.type === 'success' 
                ? 'bg-emerald-900/90 border-emerald-500/60 text-emerald-100' 
                : 'bg-red-900/90 border-red-500/60 text-red-100'
            }`}
          >
            {notification.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation Bar */}
      <header className="border-b border-purple-900/40 bg-[#171322]/90 backdrop-blur-md sticky top-0 z-30 px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B5122B] to-[#D6A72C] flex items-center justify-center text-white shadow-md">
            <Flame size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black tracking-tight text-white">Ablaze Command Center</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-900/80 text-purple-300 border border-purple-700/50">
                Phase 3 Admin
              </span>
            </div>
            <p className="text-xs text-gray-400">Victorious Generations Church Administration</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Connection status badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 border border-purple-900/60 text-xs text-gray-300">
            <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured() ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span>{isSupabaseConfigured() ? 'Supabase Live Connected' : 'Local Persistence Sync'}</span>
          </div>

          {/* Role selector */}
          <div className="flex items-center gap-1 bg-purple-950/60 border border-purple-900/60 rounded-xl p-1 text-xs">
            <button
              onClick={() => { setDemoStaffRole('admin'); showToast('Active Role: Super Admin'); }}
              className={`px-2.5 py-1 rounded-lg transition-all font-semibold ${isAdmin ? 'bg-[#B5122B] text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Admin
            </button>
            <button
              onClick={() => { setDemoStaffRole('staff'); showToast('Active Role: Staff'); }}
              className={`px-2.5 py-1 rounded-lg transition-all font-semibold ${!isAdmin && isStaff ? 'bg-purple-700 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Staff
            </button>
          </div>

          {/* Website Return & Sign Out */}
          <button
            onClick={() => onNavigate('home')}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-white/10"
          >
            <ArrowLeft size={14} />
            <span className="hidden md:inline">View Public Site</span>
          </button>

          <button
            onClick={async () => {
              await signOut();
              onNavigate('home');
            }}
            className="p-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-900/40 transition-colors"
            title="Sign Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* Main Admin Layout: Sidebar + Workspace */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-[#14101E] border-r border-purple-900/30 p-4 space-y-1.5 shrink-0">
          <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-purple-400">
            Ministry Operations
          </div>

          {[
            { id: 'overview', label: 'Command Overview', icon: LayoutDashboard, badge: null },
            { id: 'events', label: 'Events & RSVPs', icon: Calendar, badge: totalRsvpCount > 0 ? `${totalRsvpCount} RSVPs` : null },
            { id: 'leaders', label: 'Pastoral Leadership', icon: Users, badge: `${leaders.length}` },
            { id: 'departments', label: 'Ministries & Depts', icon: Building, badge: `${departments.length}` },
            { id: 'media', label: 'Sermons & Media', icon: Tv, badge: `${mediaList.length}` },
            { id: 'volunteers', label: 'Volunteer Apps', icon: UserCheck, badge: pendingVolunteers > 0 ? `${pendingVolunteers} new` : null, highlight: pendingVolunteers > 0 },
            { id: 'prayers', label: 'Prayer Burdens', icon: Heart, badge: openPrayers > 0 ? `${openPrayers} open` : null, highlight: openPrayers > 0 },
            { id: 'inquiries', label: 'Contact Messages', icon: MessageSquare, badge: unreadInquiries > 0 ? `${unreadInquiries} unread` : null, highlight: unreadInquiries > 0 },
            { id: 'giving', label: 'Giving & Stewardship', icon: DollarSign, badge: `KES ${totalGivingKES.toLocaleString()}` },
            { id: 'settings', label: 'Database & Sync', icon: Settings, badge: null },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as AdminTab);
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#B5122B] to-[#4B3B72] text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={17} className={isActive ? 'text-[#D6A72C]' : 'text-gray-400'} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    item.highlight 
                      ? 'bg-[#B5122B] text-white animate-pulse' 
                      : isActive ? 'bg-black/30 text-purple-200' : 'bg-purple-950 text-purple-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-6 mt-6 border-t border-purple-900/30">
            <button
              onClick={loadAllData}
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-800/40 text-purple-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
            >
              <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
              <span>{isLoading ? 'Syncing Records...' : 'Refresh Live Database'}</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-4 lg:p-8 bg-[#0F0D14] overflow-y-auto max-h-[calc(100vh-65px)]">
          {/* ========================================================================= */}
          {/* TAB 1: OVERVIEW */}
          {/* ========================================================================= */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Header */}
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">Ministry Overview & Health Metrics</h2>
                <p className="text-sm text-gray-400">Live operational data for Ablaze Victorious Generations Church.</p>
              </div>

              {/* KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase text-purple-400">Total RSVPs</span>
                    <div className="p-2 rounded-xl bg-purple-900/40 text-purple-300">
                      <Calendar size={18} />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-white">{totalRsvpCount}</div>
                  <p className="text-xs text-gray-400 mt-1">Across {events.length} published events</p>
                </div>

                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase text-purple-400">Pending Volunteers</span>
                    <div className="p-2 rounded-xl bg-amber-900/40 text-amber-300">
                      <UserCheck size={18} />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-white">{pendingVolunteers}</div>
                  <p className="text-xs text-gray-400 mt-1">{volunteers.length} total signups in database</p>
                </div>

                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase text-purple-400">Active Intercessions</span>
                    <div className="p-2 rounded-xl bg-red-900/40 text-[#B5122B]">
                      <Heart size={18} />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-white">{openPrayers}</div>
                  <p className="text-xs text-gray-400 mt-1">{prayers.filter(p => p.is_confidential).length} marked strictly confidential</p>
                </div>

                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase text-purple-400">Recorded Giving</span>
                    <div className="p-2 rounded-xl bg-emerald-900/40 text-emerald-300">
                      <DollarSign size={18} />
                    </div>
                  </div>
                  <div className="text-2xl font-black text-white">KES {totalGivingKES.toLocaleString()}</div>
                  <p className="text-xs text-gray-400 mt-1">{giving.length} logged M-Pesa / Bank records</p>
                </div>
              </div>

              {/* Quick Actions Bar */}
              <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-4">Quick Executive Actions</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    onClick={() => openCreateEventModal()}
                    className="p-3.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-800/40 text-left transition-all group"
                  >
                    <Plus size={18} className="text-[#D6A72C] mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-sm text-white">New Event</div>
                    <div className="text-xs text-gray-400">Publish service or crusade</div>
                  </button>

                  <button
                    onClick={() => {
                      setEditingMedia(null);
                      setShowMediaModal(true);
                    }}
                    className="p-3.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-800/40 text-left transition-all group"
                  >
                    <Tv size={18} className="text-[#D6A72C] mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-sm text-white">Post Sermon</div>
                    <div className="text-xs text-gray-400">Add YouTube / Audio link</div>
                  </button>

                  <button
                    onClick={() => {
                      setEditingLeader(null);
                      setShowLeaderModal(true);
                    }}
                    className="p-3.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-800/40 text-left transition-all group"
                  >
                    <Users size={18} className="text-[#D6A72C] mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-sm text-white">Add Leader</div>
                    <div className="text-xs text-gray-400">Pastoral team member</div>
                  </button>

                  <button
                    onClick={() => setActiveTab('volunteers')}
                    className="p-3.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-800/40 text-left transition-all group"
                  >
                    <UserCheck size={18} className="text-[#D6A72C] mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-sm text-white">Review Signups</div>
                    <div className="text-xs text-gray-400">{pendingVolunteers} pending review</div>
                  </button>
                </div>
              </div>

              {/* Two Column Layout: Recent Registrations + Intercession Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent RSVPs */}
                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Latest Event RSVPs</h3>
                    <button 
                      onClick={() => setActiveTab('events')} 
                      className="text-xs text-[#D6A72C] hover:underline"
                    >
                      View All ({rsvps.length})
                    </button>
                  </div>

                  {rsvps.length === 0 ? (
                    <p className="text-xs text-gray-500 py-6 text-center">No event RSVPs received yet.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {rsvps.slice(0, 5).map((rsvp) => (
                        <div key={rsvp.id} className="p-3 rounded-xl bg-black/40 border border-purple-900/30 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-sm text-white">{rsvp.full_name}</div>
                            <div className="text-xs text-purple-300">{rsvp.event_title} ({rsvp.attendees_count} seats)</div>
                            <div className="text-[11px] text-gray-400">{rsvp.phone} • {rsvp.email}</div>
                          </div>
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800/40">
                            {rsvp.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Prayer Requests */}
                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Prayer Burdens</h3>
                    <button 
                      onClick={() => setActiveTab('prayers')} 
                      className="text-xs text-[#D6A72C] hover:underline"
                    >
                      View Intercessory ({prayers.length})
                    </button>
                  </div>

                  {prayers.length === 0 ? (
                    <p className="text-xs text-gray-500 py-6 text-center">No prayer requests in database.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {prayers.slice(0, 5).map((pr) => (
                        <div key={pr.id} className="p-3 rounded-xl bg-black/40 border border-purple-900/30">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-sm text-white">{pr.name}</span>
                            <div className="flex items-center gap-1.5">
                              {pr.is_confidential && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-950 text-red-300 border border-red-900/50 flex items-center gap-1">
                                  <Lock size={9} /> Confidential
                                </span>
                              )}
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-950 text-purple-300">
                                {pr.status}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-300 line-clamp-2">{pr.request}</p>
                          <span className="text-[10px] text-[#D6A72C] font-semibold mt-1 inline-block">{pr.category}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: EVENTS & RSVPS */}
          {/* ========================================================================= */}
          {activeTab === 'events' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Events Calendar & Sanctuary Services</h2>
                  <p className="text-sm text-gray-400">Schedule worship experiences, conferences, and outreaches—updates appear on the public calendar in real time.</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-black/40 border border-purple-900/50">
                    <button
                      type="button"
                      onClick={() => setEventsViewMode('calendar')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                        eventsViewMode === 'calendar'
                          ? 'bg-purple-800 text-white'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <Calendar size={13} />
                      <span>Calendar View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEventsViewMode('grid')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                        eventsViewMode === 'grid'
                          ? 'bg-purple-800 text-white'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <LayoutGrid size={13} />
                      <span>Card Grid ({events.length})</span>
                    </button>
                  </div>

                  <button
                    onClick={() => openCreateEventModal()}
                    className="px-4 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg transition-colors"
                  >
                    <Plus size={15} />
                    <span>Create New Event</span>
                  </button>
                </div>
              </div>

              {eventsViewMode === 'calendar' ? (
                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-4 sm:p-6">
                  <EventScheduleCalendar
                    events={events}
                    mode="admin"
                    onCreateEventOnDate={(isoDate) => openCreateEventModal(isoDate)}
                    onEditEvent={(event) => openEditEventModal(event)}
                    onDeleteEvent={async (event) => {
                      if (confirm(`Are you sure you want to delete "${event.title}"?`)) {
                        await deleteLiveEvent(event.id);
                        showToast(`Deleted event "${event.title}"`);
                        loadAllData();
                      }
                    }}
                  />
                </div>
              ) : events.length === 0 ? (
                <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-12 text-center space-y-3">
                  <Calendar size={36} className="mx-auto text-purple-400" />
                  <h3 className="text-base font-bold text-white">No Events Scheduled Yet</h3>
                  <p className="text-xs text-gray-400 max-w-md mx-auto">
                    Add your first church event, fellowship, or outreach here and it will publish immediately to the public Events & Calendar page.
                  </p>
                  <button
                    type="button"
                    onClick={() => openCreateEventModal()}
                    className="px-4 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Plus size={14} />
                    <span>Create First Event</span>
                  </button>
                </div>
              ) : (
                /* Events Grid */
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {events.map((event) => {
                    const eventRsvps = rsvps.filter(r => r.event_id === event.id || r.event_title === event.title);
                    const totalEventAttendees = eventRsvps.reduce((sum, r) => sum + (r.attendees_count || 1), 0);

                    return (
                      <div key={event.id} className="bg-[#171322] border border-purple-900/40 rounded-2xl overflow-hidden flex flex-col">
                        <div className="h-40 relative bg-purple-950">
                          <img 
                            src={event.imageUrl} 
                            alt={event.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#171322] via-black/40 to-transparent" />
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#B5122B] text-white">
                              {event.category}
                            </span>
                          </div>
                          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-amber-300">
                            <Users size={12} />
                            <span>{totalEventAttendees} RSVPs</span>
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <h3 className="text-base font-bold text-white">{event.title}</h3>
                            <div className="text-xs text-purple-300 flex items-center gap-1.5 mt-1">
                              <Clock size={13} />
                              <span>{event.date} • {event.time}</span>
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              {event.venueName || event.location}
                            </div>
                            {event.speaker && (
                              <div className="text-xs text-[#D6A72C] font-medium mt-1">
                                Minister: {event.speaker}
                              </div>
                            )}
                          </div>

                          <div className="pt-4 border-t border-purple-900/30 flex items-center justify-between">
                            <button
                              onClick={() => openEditEventModal(event)}
                              className="text-xs text-purple-300 hover:text-white flex items-center gap-1 font-semibold"
                            >
                              <Edit3 size={13} />
                              <span>Edit</span>
                            </button>

                            <button
                              onClick={async () => {
                                if (confirm(`Are you sure you want to delete "${event.title}"?`)) {
                                  await deleteLiveEvent(event.id);
                                  showToast(`Deleted event "${event.title}"`);
                                  loadAllData();
                                }
                              }}
                              className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
                            >
                              <Trash2 size={13} />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Event RSVPs Full Table */}
              <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-6 mt-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className="text-base font-bold text-white">Event RSVP Guest List</h3>
                    <p className="text-xs text-gray-400">Total registered guests and reservations recorded across all ministry services.</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      const csvHeader = 'Name,Email,Phone,Event,Attendees,Status,Notes\n';
                      const csvRows = rsvps.map(r => `"${r.full_name}","${r.email}","${r.phone}","${r.event_title}",${r.attendees_count},"${r.status}","${r.notes || ''}"`).join('\n');
                      const blob = new Blob([csvHeader + csvRows], { type: 'text/csv' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `ablaze-rsvps-${Date.now()}.csv`;
                      a.click();
                      showToast('Exported RSVP Guest List CSV');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-800/40 text-purple-200 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Download size={13} />
                    <span>Export Guest CSV</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-purple-900/40 text-purple-400 font-bold uppercase tracking-wider">
                        <th className="pb-3 px-3">Guest Name</th>
                        <th className="pb-3 px-3">Contact</th>
                        <th className="pb-3 px-3">Service / Event</th>
                        <th className="pb-3 px-3">Seats</th>
                        <th className="pb-3 px-3">Status</th>
                        <th className="pb-3 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-900/20">
                      {rsvps.map((r) => (
                        <tr key={r.id} className="hover:bg-white/5">
                          <td className="py-3 px-3 font-bold text-white">{r.full_name}</td>
                          <td className="py-3 px-3 text-gray-400">
                            <div>{r.phone}</div>
                            <div className="text-[11px] text-purple-300">{r.email}</div>
                          </td>
                          <td className="py-3 px-3 text-white font-medium">{r.event_title}</td>
                          <td className="py-3 px-3 font-bold text-[#D6A72C]">{r.attendees_count || 1}</td>
                          <td className="py-3 px-3">
                            <select
                              value={r.status}
                              onChange={async (e) => {
                                await updateEventRSVPStatus(r.id, e.target.value as any);
                                showToast(`RSVP status updated to ${e.target.value}`);
                                loadAllData();
                              }}
                              className="bg-black/60 border border-purple-900/60 rounded-lg px-2 py-1 text-xs text-purple-200"
                            >
                              <option value="confirmed">Confirmed</option>
                              <option value="attended">Attended</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <a
                              href={`tel:${r.phone}`}
                              className="p-1.5 rounded-lg bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 inline-flex items-center mr-1"
                              title="Call Guest"
                            >
                              <Phone size={12} />
                            </a>
                            <a
                              href={`mailto:${r.email}?subject=Ablaze Church RSVP Confirmation`}
                              className="p-1.5 rounded-lg bg-purple-950/60 text-purple-300 hover:bg-purple-900/60 inline-flex items-center"
                              title="Email Guest"
                            >
                              <Mail size={12} />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: LEADERS */}
          {/* ========================================================================= */}
          {activeTab === 'leaders' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Pastoral Leadership & Vision Bearers</h2>
                  <p className="text-sm text-gray-400">Manage ministry bishops, apostles, department pastors, and their biographical profiles.</p>
                </div>

                <button
                  onClick={() => {
                    setEditingLeader(null);
                    setShowLeaderModal(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg transition-colors"
                >
                  <Plus size={15} />
                  <span>Add Leader</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {leaders.map((leader) => (
                  <div key={leader.id} className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                    {leader.isVisionBearer && (
                      <div className="absolute top-3 right-3 bg-gradient-to-r from-[#B5122B] to-[#D6A72C] text-white text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shadow-md">
                        Vision Bearer
                      </div>
                    )}

                    <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#D6A72C] mb-3 bg-purple-950">
                        <img 
                          src={leader.photoUrl || '/assets/photos/fellowship/fellowship-001.jpg'} 
                          alt={leader.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h3 className="font-bold text-sm text-white">{leader.name}</h3>
                      <span className="text-xs text-[#D6A72C] font-semibold">{leader.position}</span>
                      <p className="text-xs text-gray-400 mt-2 line-clamp-3">{leader.roleDescription}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-purple-900/30 flex items-center justify-between">
                      <button
                        onClick={() => {
                          setEditingLeader(leader);
                          setShowLeaderModal(true);
                        }}
                        className="text-xs text-purple-300 hover:text-white font-semibold flex items-center gap-1"
                      >
                        <Edit3 size={12} />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={async () => {
                          if (confirm(`Delete leader "${leader.name}"?`)) {
                            await deleteLiveLeader(leader.id);
                            showToast(`Deleted ${leader.name}`);
                            loadAllData();
                          }
                        }}
                        className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1"
                      >
                        <Trash2 size={12} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: DEPARTMENTS */}
          {/* ========================================================================= */}
          {activeTab === 'departments' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Ministries & Service Departments</h2>
                  <p className="text-sm text-gray-400">Manage worship, ushering, media, intercession, Beyond Wedding, and children ministries.</p>
                </div>

                <button
                  onClick={() => {
                    setEditingDept(null);
                    setShowDeptModal(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg transition-colors"
                >
                  <Plus size={15} />
                  <span>Create Department</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {departments.map((dept) => (
                  <div key={dept.id} className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D6A72C] bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40">
                          {dept.code}
                        </span>
                        {dept.leadPerson && (
                          <span className="text-xs text-purple-300">Lead: {dept.leadPerson}</span>
                        )}
                      </div>

                      <h3 className="text-base font-bold text-white mb-1">{dept.name}</h3>
                      <p className="text-xs text-gray-400 line-clamp-2 mb-3">{dept.description}</p>

                      {dept.keyResponsibilities && dept.keyResponsibilities.length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-bold text-gray-500">Key Roles:</span>
                          <ul className="text-xs text-gray-300 space-y-0.5">
                            {dept.keyResponsibilities.slice(0, 3).map((r, i) => (
                              <li key={i} className="flex items-center gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-[#D6A72C]" />
                                <span className="truncate">{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-purple-900/30 flex items-center justify-between">
                      <button
                        onClick={() => {
                          setEditingDept(dept);
                          setShowDeptModal(true);
                        }}
                        className="text-xs text-purple-300 hover:text-white font-semibold flex items-center gap-1"
                      >
                        <Edit3 size={12} />
                        <span>Edit Dept</span>
                      </button>

                      <button
                        onClick={async () => {
                          if (confirm(`Delete department "${dept.name}"?`)) {
                            await deleteLiveDepartment(dept.id);
                            showToast(`Deleted department "${dept.name}"`);
                            loadAllData();
                          }
                        }}
                        className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1"
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 5: MEDIA & SERMONS */}
          {/* ========================================================================= */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Sermons, Worship & Media Archives</h2>
                  <p className="text-sm text-gray-400">Manage YouTube sermon broadcasts, live recordings, and podcast teachings.</p>
                </div>

                <button
                  onClick={() => {
                    setEditingMedia(null);
                    setShowMediaModal(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg transition-colors"
                >
                  <Plus size={15} />
                  <span>Add Media / Sermon</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mediaList.map((media) => (
                  <div key={media.id} className="bg-[#171322] border border-purple-900/40 rounded-2xl overflow-hidden flex flex-col justify-between">
                    <div className="h-40 relative bg-purple-950">
                      <img 
                        src={media.thumbnailUrl} 
                        alt={media.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-[#B5122B]/90 text-white flex items-center justify-center shadow-lg">
                          <Tv size={18} />
                        </div>
                      </div>
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-black/80 text-purple-300">
                        {media.category}
                      </span>
                      {media.duration && (
                        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-black/80 text-white">
                          {media.duration}
                        </span>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-sm text-white line-clamp-1">{media.title}</h3>
                        <div className="text-xs text-[#D6A72C] mt-0.5">{media.speakerOrLeader}</div>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{media.description}</p>
                      </div>

                      <div className="pt-3 border-t border-purple-900/30 flex items-center justify-between">
                        <button
                          onClick={() => {
                            setEditingMedia(media);
                            setShowMediaModal(true);
                          }}
                          className="text-xs text-purple-300 hover:text-white font-semibold flex items-center gap-1"
                        >
                          <Edit3 size={12} />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={async () => {
                            if (confirm(`Delete media item "${media.title}"?`)) {
                              await deleteLiveMedia(media.id);
                              showToast(`Deleted "${media.title}"`);
                              loadAllData();
                            }
                          }}
                          className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1"
                        >
                          <Trash2 size={12} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 6: VOLUNTEERS */}
          {/* ========================================================================= */}
          {activeTab === 'volunteers' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Volunteer Department Applications</h2>
                  <p className="text-sm text-gray-400">Review member applications, assign department roles, and track interview progress.</p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-black/60 border border-purple-900/60 rounded-xl px-3 py-1.5 text-xs text-white"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending ({volunteers.filter(v => v.status === 'pending').length})</option>
                    <option value="contacted">Contacted</option>
                    <option value="approved">Approved</option>
                    <option value="declined">Declined</option>
                  </select>
                </div>
              </div>

              <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-purple-900/40 text-purple-400 font-bold uppercase tracking-wider">
                        <th className="pb-3 px-3">Applicant Name</th>
                        <th className="pb-3 px-3">Contact</th>
                        <th className="pb-3 px-3">Target Department</th>
                        <th className="pb-3 px-3">Skills & Availability</th>
                        <th className="pb-3 px-3">Status</th>
                        <th className="pb-3 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-900/20">
                      {volunteers
                        .filter(v => statusFilter === 'all' || v.status === statusFilter)
                        .map((vol) => (
                          <tr key={vol.id} className="hover:bg-white/5">
                            <td className="py-3 px-3 font-bold text-white">
                              <div>{vol.full_name}</div>
                              <div className="text-[10px] text-gray-500">{new Date(vol.created_at).toLocaleDateString()}</div>
                            </td>
                            <td className="py-3 px-3 text-gray-300">
                              <div>{vol.phone}</div>
                              <div className="text-[11px] text-purple-300">{vol.email}</div>
                            </td>
                            <td className="py-3 px-3">
                              <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 font-semibold">
                                {vol.department}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-gray-300">
                              <div className="truncate max-w-xs">{vol.skills || 'General Ministry'}</div>
                              <div className="text-[11px] text-gray-400">{vol.availability}</div>
                            </td>
                            <td className="py-3 px-3">
                              <select
                                value={vol.status}
                                onChange={async (e) => {
                                  await updateVolunteerAppStatus(vol.id, e.target.value as any);
                                  showToast(`Application updated to ${e.target.value}`);
                                  loadAllData();
                                }}
                                className="bg-black/60 border border-purple-900/60 rounded-lg px-2 py-1 text-xs text-purple-200"
                              >
                                <option value="pending">Pending</option>
                                <option value="contacted">Contacted</option>
                                <option value="approved">Approved</option>
                                <option value="declined">Declined</option>
                              </select>
                            </td>
                            <td className="py-3 px-3 text-right">
                              <a
                                href={`https://wa.me/${vol.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-lg bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 inline-flex items-center mr-1"
                                title="WhatsApp Applicant"
                              >
                                <MessageSquare size={12} />
                              </a>
                              <button
                                onClick={async () => {
                                  if (confirm(`Remove applicant "${vol.full_name}"?`)) {
                                    await deleteVolunteerApplication(vol.id);
                                    showToast('Application deleted');
                                    loadAllData();
                                  }
                                }}
                                className="p-1.5 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900/60 inline-flex items-center"
                                title="Delete application"
                              >
                                <Trash2 size={12} />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 7: PRAYER REQUESTS */}
          {/* ========================================================================= */}
          {activeTab === 'prayers' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Intercessory Prayer Burdens</h2>
                  <p className="text-sm text-gray-400">Spiritual requests, healing burdens, and confidential pastoral intercession.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prayers.map((pr) => (
                  <div key={pr.id} className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">{pr.name}</span>
                          {pr.phone && <span className="text-xs text-gray-400">• {pr.phone}</span>}
                        </div>
                        {pr.is_confidential && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-950 text-red-300 border border-red-900/50 flex items-center gap-1">
                            <Lock size={10} /> Confidential
                          </span>
                        )}
                      </div>

                      <div className="text-xs text-[#D6A72C] font-semibold mb-2">{pr.category}</div>
                      <p className="text-xs text-gray-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-purple-900/30">
                        {pr.request}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-purple-900/30 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Status:</span>
                        <select
                          value={pr.status}
                          onChange={async (e) => {
                            await updatePrayerRequestStatus(pr.id, e.target.value as any);
                            showToast(`Prayer status marked as ${e.target.value}`);
                            loadAllData();
                          }}
                          className="bg-black/60 border border-purple-900/60 rounded-lg px-2 py-1 text-xs text-purple-200"
                        >
                          <option value="received">Received</option>
                          <option value="praying">Currently Praying</option>
                          <option value="answered">Answered Praise Report</option>
                        </select>
                      </div>

                      <button
                        onClick={async () => {
                          if (confirm('Delete prayer request?')) {
                            await deletePrayerRequest(pr.id);
                            showToast('Prayer record removed');
                            loadAllData();
                          }
                        }}
                        className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 8: CONTACT INQUIRIES */}
          {/* ========================================================================= */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Contact Messages & Pastoral Inquiries</h2>
                  <p className="text-sm text-gray-400">Inbound messages from visitors, marriage seminar hosts, and ministry partners.</p>
                </div>
              </div>

              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="bg-[#171322] border border-purple-900/40 rounded-2xl p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="font-bold text-sm text-white mr-2">{inq.name}</span>
                        <span className="text-xs text-purple-300">({inq.email} {inq.phone ? `• ${inq.phone}` : ''})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={async (e) => {
                            await updateContactInquiryStatus(inq.id, e.target.value as any);
                            showToast(`Inquiry status updated to ${e.target.value}`);
                            loadAllData();
                          }}
                          className="bg-black/60 border border-purple-900/60 rounded-lg px-2 py-1 text-xs text-purple-200"
                        >
                          <option value="unread">Unread</option>
                          <option value="in_progress">In Progress</option>
                          <option value="responded">Responded</option>
                          <option value="archived">Archived</option>
                        </select>

                        <button
                          onClick={async () => {
                            if (confirm('Delete inquiry message?')) {
                              await deleteContactInquiry(inq.id);
                              showToast('Message removed');
                              loadAllData();
                            }
                          }}
                          className="text-red-400 hover:text-red-300 p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="text-xs font-bold text-[#D6A72C] mb-1">Subject: {inq.subject}</div>
                    <p className="text-xs text-gray-300 bg-black/40 p-3 rounded-xl border border-purple-900/30">
                      {inq.message}
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <a
                        href={`mailto:${inq.email}?subject=Re: ${inq.subject} - Ablaze Church`}
                        className="px-3 py-1.5 rounded-lg bg-purple-950 hover:bg-purple-900 text-purple-200 text-xs font-bold flex items-center gap-1.5"
                      >
                        <Mail size={12} />
                        <span>Reply by Email</span>
                      </a>
                      {inq.phone && (
                        <a
                          href={`tel:${inq.phone}`}
                          className="px-3 py-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-200 text-xs font-bold flex items-center gap-1.5"
                        >
                          <Phone size={12} />
                          <span>Call Inquirer</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 9: GIVING & STEWARDSHIP */}
          {/* ========================================================================= */}
          {activeTab === 'giving' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Financial Stewardship & Giving Logs</h2>
                  <p className="text-sm text-gray-400">Track M-Pesa Paybill notifications, direct bank pledges, and crusade mission contributions.</p>
                </div>

                <div className="bg-[#171322] border border-purple-900/40 px-4 py-2 rounded-xl text-right">
                  <span className="text-[10px] font-bold uppercase text-purple-400 block">Total Logged Offerings</span>
                  <span className="text-xl font-black text-[#D6A72C]">KES {totalGivingKES.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-purple-900/40 text-purple-400 font-bold uppercase tracking-wider">
                        <th className="pb-3 px-3">Giver / Partner</th>
                        <th className="pb-3 px-3">Channel & Ref</th>
                        <th className="pb-3 px-3">Purpose</th>
                        <th className="pb-3 px-3">Amount</th>
                        <th className="pb-3 px-3">Status</th>
                        <th className="pb-3 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-900/20">
                      {giving.map((g) => (
                        <tr key={g.id} className="hover:bg-white/5">
                          <td className="py-3 px-3 font-bold text-white">
                            <div>{g.full_name || 'Anonymous Giver'}</div>
                            <div className="text-[11px] text-gray-400">{g.phone || g.email || 'Direct Transfer'}</div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="font-mono text-[11px] text-purple-300 font-bold uppercase bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800/40">
                              {g.transaction_ref || g.channel}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-gray-300 font-medium">{g.purpose}</td>
                          <td className="py-3 px-3 font-bold text-emerald-400">
                            {g.amount ? `KES ${g.amount.toLocaleString()}` : 'Pledge / Undisclosed'}
                          </td>
                          <td className="py-3 px-3">
                            <select
                              value={g.status}
                              onChange={async (e) => {
                                await updateGivingRecordStatus(g.id, e.target.value as any);
                                showToast(`Giving status updated to ${e.target.value}`);
                                loadAllData();
                              }}
                              className="bg-black/60 border border-purple-900/60 rounded-lg px-2 py-1 text-xs text-purple-200"
                            >
                              <option value="completed">Completed</option>
                              <option value="verified">Verified with Bank/M-Pesa</option>
                              <option value="pending">Pending</option>
                            </select>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={async () => {
                                if (confirm('Delete giving record?')) {
                                  await deleteGivingRecord(g.id);
                                  showToast('Giving record removed');
                                  loadAllData();
                                }
                              }}
                              className="text-red-400 hover:text-red-300 p-1"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 10: SETTINGS & DATABASE SYNC */}
          {/* ========================================================================= */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">Supabase & Database Configuration</h2>
                <p className="text-sm text-gray-400">Review PostgreSQL database tables, Row Level Security (RLS) policies, and storage bucket endpoints.</p>
              </div>

              <div className="bg-[#171322] border border-purple-900/40 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Shield size={18} className="text-[#D6A72C]" />
                  <span>Connection Status</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-black/40 border border-purple-900/30">
                    <span className="text-gray-400 block mb-1">Target Platform</span>
                    <span className="text-white font-bold">Supabase PostgreSQL 15+ & RLS</span>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-purple-900/30">
                    <span className="text-gray-400 block mb-1">Sync Architecture</span>
                    <span className="text-emerald-400 font-bold">Dual-Tier (Supabase + LocalStorage Fallback)</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-800/40 text-xs text-purple-200 space-y-2">
                  <div className="font-bold text-white">Configured Storage Buckets:</div>
                  <ul className="list-disc list-inside space-y-1 text-purple-300">
                    <li><code>media-uploads</code> - Audio, sermon recordings and video thumbnails</li>
                    <li><code>event-flyers</code> - Worship flyers, crusade posters and banner artwork</li>
                    <li><code>gallery-images</code> - Community outreach and church photo archives</li>
                    <li><code>ministry-documents</code> - PDF brochures, leadership guidelines and seminar notes</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================================= */}
      {/* MODAL: EVENT CREATE / EDIT */}
      {/* ========================================================================= */}
      {showEventModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-xl bg-[#171322] border border-purple-900/60 rounded-3xl p-6 text-white space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-purple-900/40">
              <h3 className="text-lg font-black">{editingEvent ? 'Edit Sanctuary Event' : 'Create New Worship Event'}</h3>
              <button onClick={() => setShowEventModal(false)} className="text-gray-400 hover:text-white">
                <XCircle size={20} />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as any;
                const newEv = {
                  title: form.title.value,
                  category: form.category.value,
                  date: eventDisplayDate || formatEventDisplayDate(eventRawDate),
                  time: form.time.value,
                  venueName: form.venueName.value,
                  location: form.location.value,
                  speaker: form.speaker.value,
                  themeVerse: form.themeVerse.value,
                  imageUrl: form.imageUrl.value || '/assets/photos/fellowship/fellowship-089.jpg',
                  description: form.description.value,
                  isUpcoming: eventIsUpcoming,
                  registrationRequired: true,
                  rawDate: eventRawDate
                };

                if (editingEvent) {
                  await updateLiveEvent(editingEvent.id, newEv);
                  showToast(`Updated event "${newEv.title}"`);
                } else {
                  await createLiveEvent(newEv);
                  showToast(`Published event "${newEv.title}"`);
                }
                setShowEventModal(false);
                loadAllData();
              }}
              className="space-y-3.5 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-300 mb-1">Event Title</label>
                <input
                  name="title"
                  required
                  defaultValue={editingEvent?.title || ''}
                  placeholder="e.g. Beyond the Wedding Day Seminar"
                  className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Category</label>
                  <select
                    name="category"
                    defaultValue={editingEvent?.category || 'worship'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  >
                    <option value="worship">Sunday Worship Experience</option>
                    <option value="fellowship">Wednesday Midweek Service</option>
                    <option value="crusade">Open-Air Miracle Crusade</option>
                    <option value="family">Beyond the Wedding Day</option>
                    <option value="conference">Kingdom Leaders Conference</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-300 mb-1">Minister / Speaker</label>
                  <input
                    name="speaker"
                    defaultValue={editingEvent?.speaker || 'Pastor & Team'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Calendar Date</label>
                  <input
                    type="date"
                    name="rawDate"
                    required
                    value={eventRawDate}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEventRawDate(val);
                      if (val) {
                        setEventDisplayDate(formatEventDisplayDate(val));
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Display Date Label</label>
                  <input
                    name="date"
                    required
                    value={eventDisplayDate}
                    onChange={(e) => setEventDisplayDate(e.target.value)}
                    placeholder="Sun, Dec 6, 2026"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Time</label>
                  <input
                    name="time"
                    required
                    defaultValue={editingEvent?.time || '10:00 AM - 1:00 PM'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Schedule Status</label>
                  <select
                    value={eventIsUpcoming ? 'upcoming' : 'past'}
                    onChange={(e) => setEventIsUpcoming(e.target.value === 'upcoming')}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  >
                    <option value="upcoming">Upcoming (Open for RSVP)</option>
                    <option value="past">Past / Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Venue Name</label>
                  <input
                    name="venueName"
                    required
                    defaultValue={editingEvent?.venueName || 'Main Sanctuary, Nairobi'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Address / City</label>
                  <input
                    name="location"
                    defaultValue={editingEvent?.location || 'Nairobi, Kenya'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Flyer Artwork Image URL</label>
                <input
                  name="imageUrl"
                  defaultValue={editingEvent?.imageUrl || ''}
                  placeholder="/assets/photos/fellowship/fellowship-089.jpg"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Scripture Theme Verse</label>
                <input
                  name="themeVerse"
                  defaultValue={editingEvent?.themeVerse || 'Romans 8:37'}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Event Description</label>
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={editingEvent?.description || ''}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div className="pt-3 border-t border-purple-900/40 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowEventModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white font-bold"
                >
                  {editingEvent ? 'Save Changes' : 'Publish Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: LEADER CREATE / EDIT */}
      {/* ========================================================================= */}
      {showLeaderModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#171322] border border-purple-900/60 rounded-3xl p-6 text-white space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-purple-900/40">
              <h3 className="text-lg font-black">{editingLeader ? 'Edit Leader Profile' : 'Add Pastoral Leader'}</h3>
              <button onClick={() => setShowLeaderModal(false)} className="text-gray-400 hover:text-white">
                <XCircle size={20} />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as any;
                const newLdr = {
                  name: form.name.value,
                  position: form.position.value,
                  roleDescription: form.roleDescription.value,
                  photoUrl: form.photoUrl.value || '/assets/photos/fellowship/fellowship-091.jpg',
                  isVisionBearer: form.isVisionBearer.checked
                };

                if (editingLeader) {
                  await updateLiveLeader(editingLeader.id, newLdr);
                  showToast(`Updated ${newLdr.name}`);
                } else {
                  await createLiveLeader(newLdr);
                  showToast(`Added leader ${newLdr.name}`);
                }
                setShowLeaderModal(false);
                loadAllData();
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-300 mb-1">Full Name & Title</label>
                <input
                  name="name"
                  required
                  defaultValue={editingLeader?.name || ''}
                  placeholder="e.g. Pastor John Doe"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Ministry Position</label>
                <input
                  name="position"
                  required
                  defaultValue={editingLeader?.position || ''}
                  placeholder="e.g. Senior Pastor & Vision Bearer"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Photo URL</label>
                <input
                  name="photoUrl"
                  defaultValue={editingLeader?.photoUrl || ''}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Biography / Role</label>
                <textarea
                  name="roleDescription"
                  rows={3}
                  defaultValue={editingLeader?.roleDescription || ''}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isVisionBearer"
                  name="isVisionBearer"
                  defaultChecked={editingLeader?.isVisionBearer || false}
                  className="rounded text-[#B5122B]"
                />
                <label htmlFor="isVisionBearer" className="text-xs text-gray-300 font-semibold cursor-pointer">
                  Mark as Ministry Vision Bearer / Founder
                </label>
              </div>

              <div className="pt-3 border-t border-purple-900/40 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLeaderModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white font-bold"
                >
                  {editingLeader ? 'Save' : 'Add Leader'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: DEPARTMENT CREATE / EDIT */}
      {/* ========================================================================= */}
      {showDeptModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#171322] border border-purple-900/60 rounded-3xl p-6 text-white space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-purple-900/40">
              <h3 className="text-lg font-black">{editingDept ? 'Edit Department' : 'Create Department'}</h3>
              <button onClick={() => setShowDeptModal(false)} className="text-gray-400 hover:text-white">
                <XCircle size={20} />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as any;
                const rolesArray = form.keyResponsibilities.value
                  .split('\n')
                  .map((r: string) => r.trim())
                  .filter(Boolean);

                const newDept = {
                  name: form.name.value,
                  code: form.code.value,
                  description: form.description.value,
                  leadPerson: form.leadPerson.value,
                  keyResponsibilities: rolesArray,
                  iconName: 'Flame',
                  accentColor: 'crimson' as const
                };

                if (editingDept) {
                  await updateLiveDepartment(editingDept.id, newDept);
                  showToast(`Updated department "${newDept.name}"`);
                } else {
                  await createLiveDepartment(newDept);
                  showToast(`Created department "${newDept.name}"`);
                }
                setShowDeptModal(false);
                loadAllData();
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-300 mb-1">Department Name</label>
                <input
                  name="name"
                  required
                  defaultValue={editingDept?.name || ''}
                  placeholder="e.g. Media & Sound Tech"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Short Code</label>
                  <input
                    name="code"
                    required
                    defaultValue={editingDept?.code || ''}
                    placeholder="MEDIA_PROD"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Department Head</label>
                  <input
                    name="leadPerson"
                    defaultValue={editingDept?.leadPerson || ''}
                    placeholder="Minister Jane"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Description</label>
                <textarea
                  name="description"
                  rows={2}
                  defaultValue={editingDept?.description || ''}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Key Responsibilities (One per line)</label>
                <textarea
                  name="keyResponsibilities"
                  rows={3}
                  defaultValue={editingDept?.keyResponsibilities?.join('\n') || ''}
                  placeholder="Live streaming audio&#10;Camera setup&#10;Social clips"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white font-mono text-[11px]"
                />
              </div>

              <div className="pt-3 border-t border-purple-900/40 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowDeptModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white font-bold"
                >
                  {editingDept ? 'Save' : 'Create Department'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: MEDIA CREATE / EDIT */}
      {/* ========================================================================= */}
      {showMediaModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#171322] border border-purple-900/60 rounded-3xl p-6 text-white space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-purple-900/40">
              <h3 className="text-lg font-black">{editingMedia ? 'Edit Media Item' : 'Publish Sermon or Video'}</h3>
              <button onClick={() => setShowMediaModal(false)} className="text-gray-400 hover:text-white">
                <XCircle size={20} />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as any;
                const newMed = {
                  title: form.title.value,
                  category: form.category.value,
                  type: 'video' as const,
                  duration: form.duration.value || '45 mins',
                  date: form.date.value || 'Recently Preached',
                  speakerOrLeader: form.speakerOrLeader.value,
                  thumbnailUrl: form.thumbnailUrl.value || '/assets/photos/fellowship/fellowship-088.jpg',
                  youtubeId: form.youtubeId.value,
                  description: form.description.value
                };

                if (editingMedia) {
                  await updateLiveMedia(editingMedia.id, newMed);
                  showToast(`Updated "${newMed.title}"`);
                } else {
                  await createLiveMedia(newMed);
                  showToast(`Published sermon "${newMed.title}"`);
                }
                setShowMediaModal(false);
                loadAllData();
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-300 mb-1">Sermon / Media Title</label>
                <input
                  name="title"
                  required
                  defaultValue={editingMedia?.title || ''}
                  placeholder="e.g. Walking in Victorious Grace"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Category</label>
                  <select
                    name="category"
                    defaultValue={editingMedia?.category || 'sermon'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  >
                    <option value="sermon">Sunday Sermon</option>
                    <option value="worship">Worship Encounter</option>
                    <option value="crusade">Miracle Crusade</option>
                    <option value="fellowship">Midweek Exhortation</option>
                    <option value="interview">Beyond Wedding Podcast</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-300 mb-1">Speaker / Preacher</label>
                  <input
                    name="speakerOrLeader"
                    required
                    defaultValue={editingMedia?.speakerOrLeader || 'Pastor & Team'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-300 mb-1">YouTube Video ID</label>
                  <input
                    name="youtubeId"
                    defaultValue={editingMedia?.youtubeId || ''}
                    placeholder="HwobJeSfdag"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-300 mb-1">Duration</label>
                  <input
                    name="duration"
                    defaultValue={editingMedia?.duration || '52 mins'}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Thumbnail Artwork URL</label>
                <input
                  name="thumbnailUrl"
                  defaultValue={editingMedia?.thumbnailUrl || ''}
                  placeholder="/assets/photos/fellowship/fellowship-089.jpg"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Date</label>
                <input
                  name="date"
                  defaultValue={editingMedia?.date || 'August 2026'}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Short Description</label>
                <textarea
                  name="description"
                  rows={2}
                  defaultValue={editingMedia?.description || ''}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-900/60 text-white"
                />
              </div>

              <div className="pt-3 border-t border-purple-900/40 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowMediaModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#B5122B] hover:bg-[#8e0e22] text-white font-bold"
                >
                  {editingMedia ? 'Save' : 'Publish Media'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
