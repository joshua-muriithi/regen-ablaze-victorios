import { supabase, isSupabaseConfigured } from './client';
import { 
  EventItem, 
  EventRSVPData, 
  Leader, 
  Department, 
  MediaItem, 
  GalleryPhoto, 
  ArticleItem 
} from '../../types';
import { 
  EVENTS_DATA, 
  LEADERS_DATA, 
  DEPARTMENTS_DATA, 
  MEDIA_DATA, 
  GALLERY_PHOTOS as GALLERY_DATA, 
  ARTICLES_DATA 
} from '../../data/mockData';

// Types for Supabase models
export interface SupabaseProfile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  role: 'admin' | 'editor' | 'staff' | 'volunteer' | 'member';
  avatar_url: string | null;
  department?: string | null;
  bio?: string | null;
  created_at: string;
}

export interface SupabasePrayerRequest {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  category: string;
  request: string;
  is_confidential: boolean;
  status: 'received' | 'praying' | 'answered';
  admin_notes?: string;
  created_at: string;
}

export interface SupabaseVolunteerApp {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city?: string;
  department: string;
  skills?: string;
  availability?: string;
  status: 'pending' | 'contacted' | 'approved' | 'declined';
  admin_notes?: string;
  created_at: string;
}

export interface SupabaseContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'unread' | 'in_progress' | 'responded' | 'archived';
  admin_notes?: string;
  created_at: string;
}

export interface SupabaseGivingRecord {
  id: string;
  user_id?: string;
  full_name?: string;
  phone?: string;
  email?: string;
  amount?: number;
  currency: string;
  channel: 'mpesa_paybill' | 'mpesa_till' | 'bank_transfer' | 'other';
  purpose: string;
  transaction_ref?: string;
  status: 'pending' | 'completed' | 'verified';
  notes?: string;
  created_at: string;
}

export interface SupabaseEventRSVPRecord {
  id: string;
  event_id: string;
  event_title: string;
  full_name: string;
  phone: string;
  email: string;
  attendees_count: number;
  notes?: string;
  status: 'confirmed' | 'attended' | 'cancelled';
  created_at: string;
}

// Local Storage Fallback Store Keys
const LOCAL_STORAGE_KEYS = {
  RSVPS: 'ablaze_db_rsvps',
  PRAYERS: 'ablaze_db_prayers',
  VOLUNTEERS: 'ablaze_db_volunteers',
  INQUIRIES: 'ablaze_db_inquiries',
  GIVING: 'ablaze_db_giving',
  EVENTS: 'ablaze_db_events',
};

const getLocalStore = <T>(key: string, defaultVal: T[] = []): T[] => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch {
    return defaultVal;
  }
};

const setLocalStore = <T>(key: string, data: T[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('LocalStorage write error:', err);
  }
};

// ==============================================================================
// 1. EVENT RSVPS
// ==============================================================================
export async function submitEventRSVP(rsvp: EventRSVPData): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('event_rsvps')
        .insert({
          event_id: rsvp.eventId,
          event_title: rsvp.eventTitle,
          full_name: rsvp.fullName,
          phone: rsvp.phone,
          email: rsvp.email,
          attendees_count: rsvp.attendeesCount || 1,
          notes: rsvp.notes || '',
          status: 'confirmed'
        })
        .select()
        .single();

      if (error) {
        console.warn('Supabase RSVP insert error, fallback to local storage:', error.message);
      } else {
        return { success: true, data };
      }
    } catch (err: any) {
      console.warn('Supabase RSVP exception, fallback to local storage:', err);
    }
  }

  // Fallback Local Storage Persistence
  const newRecord: SupabaseEventRSVPRecord = {
    id: 'local-rsvp-' + Date.now(),
    event_id: rsvp.eventId,
    event_title: rsvp.eventTitle,
    full_name: rsvp.fullName,
    phone: rsvp.phone,
    email: rsvp.email,
    attendees_count: rsvp.attendeesCount || 1,
    notes: rsvp.notes || '',
    status: 'confirmed',
    created_at: new Date().toISOString()
  };

  const existing = getLocalStore<SupabaseEventRSVPRecord>(LOCAL_STORAGE_KEYS.RSVPS);
  setLocalStore(LOCAL_STORAGE_KEYS.RSVPS, [newRecord, ...existing]);
  return { success: true, data: newRecord };
}

export async function fetchEventRSVPs(): Promise<SupabaseEventRSVPRecord[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('event_rsvps')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data as SupabaseEventRSVPRecord[];
      }
    } catch (err) {
      console.warn('Supabase fetchEventRSVPs failed, using local store:', err);
    }
  }

  return getLocalStore<SupabaseEventRSVPRecord>(LOCAL_STORAGE_KEYS.RSVPS);
}

export async function updateEventRSVPStatus(id: string, status: 'confirmed' | 'attended' | 'cancelled'): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('event_rsvps')
        .update({ status })
        .eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<SupabaseEventRSVPRecord>(LOCAL_STORAGE_KEYS.RSVPS);
  const updated = existing.map(item => item.id === id ? { ...item, status } : item);
  setLocalStore(LOCAL_STORAGE_KEYS.RSVPS, updated);
  return true;
}

// ==============================================================================
// 2. VOLUNTEER APPLICATIONS
// ==============================================================================
export async function submitVolunteerApplication(app: {
  fullName: string;
  email: string;
  phone: string;
  city?: string;
  department: string;
  skills?: string;
  availability?: string;
}): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .insert({
          full_name: app.fullName,
          email: app.email,
          phone: app.phone,
          city: app.city || 'Nairobi',
          department: app.department,
          skills: app.skills || '',
          availability: app.availability || 'Monthly Sundays',
          status: 'pending'
        })
        .select()
        .single();

      if (!error && data) {
        return { success: true, data };
      }
    } catch (err: any) {
      console.warn('Supabase volunteer insert error:', err);
    }
  }

  // Fallback Local Storage Persistence
  const newApp: SupabaseVolunteerApp = {
    id: 'local-vol-' + Date.now(),
    full_name: app.fullName,
    email: app.email,
    phone: app.phone,
    city: app.city || 'Nairobi',
    department: app.department,
    skills: app.skills || '',
    availability: app.availability || 'Monthly Sundays',
    status: 'pending',
    created_at: new Date().toISOString()
  };

  const existing = getLocalStore<SupabaseVolunteerApp>(LOCAL_STORAGE_KEYS.VOLUNTEERS);
  setLocalStore(LOCAL_STORAGE_KEYS.VOLUNTEERS, [newApp, ...existing]);
  return { success: true, data: newApp };
}

export async function fetchVolunteerApplications(): Promise<SupabaseVolunteerApp[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data as SupabaseVolunteerApp[];
      }
    } catch (err) {
      console.warn('Supabase fetchVolunteerApplications failed:', err);
    }
  }

  return getLocalStore<SupabaseVolunteerApp>(LOCAL_STORAGE_KEYS.VOLUNTEERS, [
    {
      id: 'mock-vol-1',
      full_name: 'Kevin Otieno',
      email: 'kevin.otieno@gmail.com',
      phone: '0712345678',
      city: 'Nairobi',
      department: 'Worship Team',
      skills: 'Acoustic Guitar, Vocal Harmony',
      availability: 'Every Weekend',
      status: 'pending',
      created_at: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      id: 'mock-vol-2',
      full_name: 'Esther Mwangi',
      email: 'esther.m@yahoo.com',
      phone: '0723456789',
      city: 'Thika',
      department: 'Ushering & Protocol',
      skills: 'Guest Relations, Hospitality',
      availability: 'Monthly Sundays',
      status: 'contacted',
      created_at: new Date(Date.now() - 86400000 * 4).toISOString()
    }
  ]);
}

export async function updateVolunteerAppStatus(
  id: string, 
  status: 'pending' | 'contacted' | 'approved' | 'declined',
  notes?: string
): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('volunteer_applications')
        .update({ status, admin_notes: notes })
        .eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<SupabaseVolunteerApp>(LOCAL_STORAGE_KEYS.VOLUNTEERS);
  const updated = existing.map(item => item.id === id ? { ...item, status, admin_notes: notes } : item);
  setLocalStore(LOCAL_STORAGE_KEYS.VOLUNTEERS, updated);
  return true;
}

// ==============================================================================
// 3. PRAYER REQUESTS
// ==============================================================================
export async function submitPrayerRequest(req: {
  name: string;
  phone?: string;
  email?: string;
  category: string;
  request: string;
  isConfidential: boolean;
}): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('prayer_requests')
        .insert({
          name: req.name || 'Anonymous',
          phone: req.phone || '',
          email: req.email || '',
          category: req.category,
          request: req.request,
          is_confidential: req.isConfidential,
          status: 'received'
        })
        .select()
        .single();

      if (!error && data) {
        return { success: true, data };
      }
    } catch (err: any) {
      console.warn('Supabase prayer insert error:', err);
    }
  }

  const newPrayer: SupabasePrayerRequest = {
    id: 'local-prayer-' + Date.now(),
    name: req.name || 'Anonymous Intercession',
    phone: req.phone,
    email: req.email,
    category: req.category,
    request: req.request,
    is_confidential: req.isConfidential,
    status: 'received',
    created_at: new Date().toISOString()
  };

  const existing = getLocalStore<SupabasePrayerRequest>(LOCAL_STORAGE_KEYS.PRAYERS);
  setLocalStore(LOCAL_STORAGE_KEYS.PRAYERS, [newPrayer, ...existing]);
  return { success: true, data: newPrayer };
}

export async function fetchPrayerRequests(): Promise<SupabasePrayerRequest[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('prayer_requests')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data as SupabasePrayerRequest[];
      }
    } catch (err) {
      console.warn('Supabase fetchPrayerRequests failed:', err);
    }
  }

  return getLocalStore<SupabasePrayerRequest>(LOCAL_STORAGE_KEYS.PRAYERS, [
    {
      id: 'mock-pr-1',
      name: 'Grace & John',
      phone: '0733112233',
      category: 'Marriage & Family Peace',
      request: 'Please pray for restoration in our marriage and spiritual alignment in our home.',
      is_confidential: true,
      status: 'praying',
      created_at: new Date(Date.now() - 86400000 * 1).toISOString()
    },
    {
      id: 'mock-pr-2',
      name: 'David K.',
      phone: '0711998877',
      category: 'Healing & Restoration',
      request: 'Seeking God for physical healing and recovery after hospital diagnosis.',
      is_confidential: false,
      status: 'received',
      created_at: new Date(Date.now() - 86400000 * 3).toISOString()
    }
  ]);
}

export async function updatePrayerRequestStatus(
  id: string, 
  status: 'received' | 'praying' | 'answered',
  adminNotes?: string
): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('prayer_requests')
        .update({ status, admin_notes: adminNotes })
        .eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<SupabasePrayerRequest>(LOCAL_STORAGE_KEYS.PRAYERS);
  const updated = existing.map(item => item.id === id ? { ...item, status, admin_notes: adminNotes } : item);
  setLocalStore(LOCAL_STORAGE_KEYS.PRAYERS, updated);
  return true;
}

// ==============================================================================
// 4. CONTACT INQUIRIES
// ==============================================================================
export async function submitContactInquiry(inquiry: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('contact_inquiries')
        .insert({
          name: inquiry.name,
          email: inquiry.email,
          phone: inquiry.phone || '',
          subject: inquiry.subject,
          message: inquiry.message,
          status: 'unread'
        })
        .select()
        .single();

      if (!error && data) {
        return { success: true, data };
      }
    } catch (err: any) {
      console.warn('Supabase inquiry error:', err);
    }
  }

  const newInquiry: SupabaseContactInquiry = {
    id: 'local-inq-' + Date.now(),
    name: inquiry.name,
    email: inquiry.email,
    phone: inquiry.phone,
    subject: inquiry.subject,
    message: inquiry.message,
    status: 'unread',
    created_at: new Date().toISOString()
  };

  const existing = getLocalStore<SupabaseContactInquiry>(LOCAL_STORAGE_KEYS.INQUIRIES);
  setLocalStore(LOCAL_STORAGE_KEYS.INQUIRIES, [newInquiry, ...existing]);
  return { success: true, data: newInquiry };
}

export async function fetchContactInquiries(): Promise<SupabaseContactInquiry[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('contact_inquiries')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data as SupabaseContactInquiry[];
      }
    } catch (err) {
      console.warn('Supabase fetchContactInquiries error:', err);
    }
  }

  return getLocalStore<SupabaseContactInquiry>(LOCAL_STORAGE_KEYS.INQUIRIES, [
    {
      id: 'mock-inq-1',
      name: 'Bishop Robert Karanja',
      email: 'bishop.karanja@church.or.ke',
      phone: '0700112233',
      subject: 'Beyond the Wedding Day Seminar Partnership',
      message: 'Warm Christian greetings. We would love to host your couples seminar in our regional church next quarter.',
      status: 'unread',
      created_at: new Date(Date.now() - 86400000 * 2).toISOString()
    }
  ]);
}

export async function updateContactInquiryStatus(
  id: string, 
  status: 'unread' | 'in_progress' | 'responded' | 'archived'
): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('contact_inquiries')
        .update({ status })
        .eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<SupabaseContactInquiry>(LOCAL_STORAGE_KEYS.INQUIRIES);
  const updated = existing.map(item => item.id === id ? { ...item, status } : item);
  setLocalStore(LOCAL_STORAGE_KEYS.INQUIRIES, updated);
  return true;
}

// ==============================================================================
// 5. GIVING & PLEDGE RECORDS
// ==============================================================================
export async function submitGivingRecord(record: {
  fullName?: string;
  phone?: string;
  email?: string;
  amount?: number;
  channel: 'mpesa_paybill' | 'mpesa_till' | 'bank_transfer' | 'other';
  purpose: string;
  transactionRef?: string;
  notes?: string;
}): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('giving_records')
        .insert({
          full_name: record.fullName || 'Anonymous Partner',
          phone: record.phone || '',
          email: record.email || '',
          amount: record.amount || 0,
          currency: 'KES',
          channel: record.channel,
          purpose: record.purpose,
          transaction_ref: record.transactionRef || '',
          status: 'completed',
          notes: record.notes || ''
        })
        .select()
        .single();

      if (!error && data) {
        return { success: true, data };
      }
    } catch (err: any) {
      console.warn('Supabase giving record error:', err);
    }
  }

  const newGiving: SupabaseGivingRecord = {
    id: 'local-give-' + Date.now(),
    full_name: record.fullName || 'Anonymous Partner',
    phone: record.phone,
    email: record.email,
    amount: record.amount,
    currency: 'KES',
    channel: record.channel,
    purpose: record.purpose,
    transaction_ref: record.transactionRef,
    status: 'completed',
    notes: record.notes,
    created_at: new Date().toISOString()
  };

  const existing = getLocalStore<SupabaseGivingRecord>(LOCAL_STORAGE_KEYS.GIVING);
  setLocalStore(LOCAL_STORAGE_KEYS.GIVING, [newGiving, ...existing]);
  return { success: true, data: newGiving };
}

export async function fetchGivingRecords(): Promise<SupabaseGivingRecord[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('giving_records')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data as SupabaseGivingRecord[];
      }
    } catch (err) {
      console.warn('Supabase fetchGivingRecords error:', err);
    }
  }

  return getLocalStore<SupabaseGivingRecord>(LOCAL_STORAGE_KEYS.GIVING, [
    {
      id: 'mock-give-1',
      full_name: 'Faith Chebet',
      phone: '0722334455',
      amount: 5000,
      currency: 'KES',
      channel: 'mpesa_paybill',
      purpose: 'Crusades & Missions',
      transaction_ref: 'RKH789XX12',
      status: 'completed',
      created_at: new Date(Date.now() - 86400000 * 1).toISOString()
    }
  ]);
}

// ==============================================================================
// 6. EVENTS FETCH / SYNC + REAL-TIME SUBSCRIPTION
// ==============================================================================
const EVENTS_SYNC_CHANNEL = 'ablaze_events_sync';
const EVENTS_UPDATED_EVENT = 'ablaze:events-updated';

export function notifyEventsChanged(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(EVENTS_UPDATED_EVENT));
  } catch {
    // ignore custom event dispatch issues
  }
  try {
    if ('BroadcastChannel' in window) {
      const bc = new BroadcastChannel(EVENTS_SYNC_CHANNEL);
      bc.postMessage({ type: 'events_updated', at: Date.now() });
      bc.close();
    }
  } catch {
    // ignore BroadcastChannel issues
  }
}

const enrichWithPromoVideos = (items: EventItem[]): EventItem[] => {
  const promoMap = new Map(
    EVENTS_DATA.filter((e) => e.promoVideoUrl).map((e) => [e.id, e.promoVideoUrl])
  );
  return items.map((ev) => ({
    ...ev,
    promoVideoUrl: ev.promoVideoUrl || promoMap.get(ev.id),
  }));
};

export async function fetchLiveEvents(): Promise<EventItem[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('raw_date', { ascending: true });
      if (!error && data) {
        const mapped: EventItem[] = data.map((d: any) => ({
          id: d.id,
          title: d.title,
          category: d.category || 'worship',
          date: d.date,
          rawDate: d.raw_date || d.date,
          time: d.time,
          location: d.location || d.address || 'Nairobi, Kenya',
          venueName: d.venue_name || d.venueName || 'Main Sanctuary',
          description: d.description || '',
          imageUrl: d.image_url || d.flyer_image_url || '/assets/photos/fellowship/fellowship-089.jpg',
          isUpcoming: d.is_upcoming !== undefined ? d.is_upcoming : !d.is_past,
          registrationRequired: d.registration_required !== undefined ? d.registration_required : (d.rsvp_required !== false),
          speaker: d.speaker,
          themeVerse: d.theme_verse || d.scripture_reference,
          promoVideoUrl: d.promo_video_url || d.promoVideoUrl,
        }));
        if (mapped.length > 0) {
          const enriched = enrichWithPromoVideos(mapped);
          setLocalStore(LOCAL_STORAGE_KEYS.EVENTS, enriched);
          return enriched;
        }
        // Check if local store has unpublished/local events, otherwise return EVENTS_DATA
        const local = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
        return enrichWithPromoVideos(local.length > 0 ? local : EVENTS_DATA);
      }
    } catch (err) {
      console.warn('Supabase fetchLiveEvents failed, falling back to local store:', err);
    }
  }

  const local = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
  return enrichWithPromoVideos(local.length > 0 ? local : EVENTS_DATA);
}

export function subscribeToLiveEvents(onUpdate: (events: EventItem[]) => void): () => void {
  let isActive = true;

  const refresh = async () => {
    const latest = await fetchLiveEvents();
    if (isActive) {
      onUpdate(latest);
    }
  };

  const handleWindowEvent = () => {
    void refresh();
  };

  const handleStorageEvent = (e: StorageEvent) => {
    if (e.key === LOCAL_STORAGE_KEYS.EVENTS || e.key === null) {
      void refresh();
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener(EVENTS_UPDATED_EVENT, handleWindowEvent);
    window.addEventListener('storage', handleStorageEvent);
  }

  let bc: BroadcastChannel | null = null;
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    try {
      bc = new BroadcastChannel(EVENTS_SYNC_CHANNEL);
      bc.onmessage = () => {
        void refresh();
      };
    } catch {
      bc = null;
    }
  }

  let supabaseChannel: any = null;
  if (isSupabaseConfigured() && supabase) {
    try {
      supabaseChannel = supabase
        .channel(`events-realtime-${Date.now()}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'events' },
          () => {
            void refresh();
          }
        )
        .subscribe();
    } catch {
      supabaseChannel = null;
    }
  }

  return () => {
    isActive = false;
    if (typeof window !== 'undefined') {
      window.removeEventListener(EVENTS_UPDATED_EVENT, handleWindowEvent);
      window.removeEventListener('storage', handleStorageEvent);
    }
    if (bc) {
      bc.close();
    }
    if (supabaseChannel && supabase) {
      try {
        supabase.removeChannel(supabaseChannel);
      } catch {
        // ignore cleanup errors
      }
    }
  };
}

export async function createLiveEvent(event: Omit<EventItem, 'id'> & { id?: string }): Promise<{ success: boolean; data?: any; error?: string }> {
  const eventId = event.id || 'event-' + Date.now();
  const createdEvent: EventItem = {
    id: eventId,
    title: event.title,
    category: event.category || 'worship',
    date: event.date,
    rawDate: event.rawDate || event.date,
    time: event.time,
    location: event.location || 'Nairobi, Kenya',
    venueName: event.venueName || 'Main Sanctuary',
    description: event.description || '',
    imageUrl: event.imageUrl || '/assets/photos/fellowship/fellowship-089.jpg',
    isUpcoming: event.isUpcoming !== false,
    registrationRequired: event.registrationRequired !== false,
    speaker: event.speaker,
    themeVerse: event.themeVerse,
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('events')
        .insert({
          id: eventId,
          title: createdEvent.title,
          date: createdEvent.date,
          raw_date: createdEvent.rawDate,
          time: createdEvent.time,
          venue_name: createdEvent.venueName,
          location: createdEvent.location,
          category: createdEvent.category,
          is_upcoming: createdEvent.isUpcoming,
          image_url: createdEvent.imageUrl,
          description: createdEvent.description,
          speaker: createdEvent.speaker || '',
          theme_verse: createdEvent.themeVerse || '',
          registration_required: createdEvent.registrationRequired
        })
        .select()
        .single();
      if (!error && data) {
        const existing = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
        setLocalStore(LOCAL_STORAGE_KEYS.EVENTS, [...existing, createdEvent]);
        notifyEventsChanged();
        return { success: true, data };
      }
    } catch (err: any) {
      console.error('Supabase createEvent error:', err);
    }
  }

  const existing = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
  setLocalStore(LOCAL_STORAGE_KEYS.EVENTS, [...existing, createdEvent]);
  notifyEventsChanged();
  return { success: true, data: createdEvent };
}

export async function updateLiveEvent(
  id: string,
  event: Partial<EventItem>
): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const updatePayload: any = {};
      if (event.title !== undefined) updatePayload.title = event.title;
      if (event.date !== undefined) updatePayload.date = event.date;
      if (event.rawDate !== undefined) updatePayload.raw_date = event.rawDate;
      if (event.time !== undefined) updatePayload.time = event.time;
      if (event.venueName !== undefined) updatePayload.venue_name = event.venueName;
      if (event.location !== undefined) updatePayload.location = event.location;
      if (event.category !== undefined) updatePayload.category = event.category;
      if (event.isUpcoming !== undefined) updatePayload.is_upcoming = event.isUpcoming;
      if (event.imageUrl !== undefined) updatePayload.image_url = event.imageUrl;
      if (event.description !== undefined) updatePayload.description = event.description;
      if (event.speaker !== undefined) updatePayload.speaker = event.speaker;
      if (event.themeVerse !== undefined) updatePayload.theme_verse = event.themeVerse;
      if (event.registrationRequired !== undefined) updatePayload.registration_required = event.registrationRequired;

      const { data, error } = await supabase
        .from('events')
        .update(updatePayload)
        .eq('id', id)
        .select()
        .single();
      if (!error) {
        const existing = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
        const updated = existing.map(ev => ev.id === id ? { ...ev, ...event } : ev);
        setLocalStore(LOCAL_STORAGE_KEYS.EVENTS, updated);
        notifyEventsChanged();
        return { success: true, data };
      }
    } catch (err: any) {
      console.error('Supabase updateEvent error:', err);
    }
  }

  const existing = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
  const updated = existing.map(ev => ev.id === id ? { ...ev, ...event } : ev);
  setLocalStore(LOCAL_STORAGE_KEYS.EVENTS, updated);
  notifyEventsChanged();
  return { success: true, data: { ...event, id } };
}

export async function deleteLiveEvent(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id);
      if (!error) {
        const existing = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
        const filtered = existing.filter(ev => ev.id !== id);
        setLocalStore(LOCAL_STORAGE_KEYS.EVENTS, filtered);
        notifyEventsChanged();
        return true;
      }
    } catch (err) {
      console.error('Supabase deleteLiveEvent error:', err);
    }
  }

  const existing = getLocalStore<EventItem>(LOCAL_STORAGE_KEYS.EVENTS, EVENTS_DATA);
  const filtered = existing.filter(ev => ev.id !== id);
  setLocalStore(LOCAL_STORAGE_KEYS.EVENTS, filtered);
  notifyEventsChanged();
  return true;
}

// ==============================================================================
// 7. LEADERS CRUD
// ==============================================================================
const LEADERS_STORAGE_KEY = 'ablaze_db_leaders';

export async function fetchLiveLeaders(): Promise<Leader[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('leaders')
        .select('*')
        .order('is_vision_bearer', { ascending: false });
      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          name: d.name,
          position: d.position || d.title,
          roleDescription: d.role_description || d.bio,
          photoUrl: d.photo_url,
          isVisionBearer: !!d.is_vision_bearer
        }));
      }
    } catch (err) {
      console.warn('Supabase fetchLiveLeaders failed:', err);
    }
  }

  return getLocalStore<Leader>(LEADERS_STORAGE_KEY, LEADERS_DATA);
}

export async function createLiveLeader(leader: Omit<Leader, 'id'> & { id?: string }): Promise<{ success: boolean; data?: Leader; error?: string }> {
  const leaderId = leader.id || 'ldr-' + Date.now();
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('leaders')
        .insert({
          id: leaderId,
          name: leader.name,
          position: leader.position,
          role_description: leader.roleDescription || '',
          photo_url: leader.photoUrl || '',
          is_vision_bearer: !!leader.isVisionBearer
        })
        .select()
        .single();
      if (!error && data) {
        return { 
          success: true, 
          data: {
            id: data.id,
            name: data.name,
            position: data.position,
            roleDescription: data.role_description,
            photoUrl: data.photo_url,
            isVisionBearer: data.is_vision_bearer
          }
        };
      }
    } catch (err: any) {
      console.error('Supabase createLiveLeader error:', err);
    }
  }

  const newLeader: Leader = { ...leader, id: leaderId };
  const existing = getLocalStore<Leader>(LEADERS_STORAGE_KEY, LEADERS_DATA);
  setLocalStore(LEADERS_STORAGE_KEY, [newLeader, ...existing]);
  return { success: true, data: newLeader };
}

export async function updateLiveLeader(id: string, leader: Partial<Leader>): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: any = {};
      if (leader.name !== undefined) payload.name = leader.name;
      if (leader.position !== undefined) payload.position = leader.position;
      if (leader.roleDescription !== undefined) payload.role_description = leader.roleDescription;
      if (leader.photoUrl !== undefined) payload.photo_url = leader.photoUrl;
      if (leader.isVisionBearer !== undefined) payload.is_vision_bearer = leader.isVisionBearer;

      const { data, error } = await supabase
        .from('leaders')
        .update(payload)
        .eq('id', id)
        .select()
        .single();
      if (!error) return { success: true, data };
    } catch (err: any) {
      console.error('Supabase updateLiveLeader error:', err);
    }
  }

  const existing = getLocalStore<Leader>(LEADERS_STORAGE_KEY, LEADERS_DATA);
  const updated = existing.map(l => l.id === id ? { ...l, ...leader } : l);
  setLocalStore(LEADERS_STORAGE_KEY, updated);
  return { success: true, data: { ...leader, id } };
}

export async function deleteLiveLeader(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('leaders').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<Leader>(LEADERS_STORAGE_KEY, LEADERS_DATA);
  setLocalStore(LEADERS_STORAGE_KEY, existing.filter(l => l.id !== id));
  return true;
}

// ==============================================================================
// 8. DEPARTMENTS CRUD
// ==============================================================================
const DEPARTMENTS_STORAGE_KEY = 'ablaze_db_departments';

export async function fetchLiveDepartments(): Promise<Department[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('*')
        .order('name', { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          name: d.name,
          code: d.code,
          description: d.description,
          keyResponsibilities: d.responsibilities || d.key_responsibilities || [],
          meetingSchedule: d.meeting_schedule,
          leadPerson: d.lead_person,
          iconName: d.icon_name || 'Flame',
          accentColor: d.accent_color || 'crimson'
        }));
      }
    } catch (err) {
      console.warn('Supabase fetchLiveDepartments error:', err);
    }
  }

  return getLocalStore<Department>(DEPARTMENTS_STORAGE_KEY, DEPARTMENTS_DATA);
}

export async function createLiveDepartment(dept: Omit<Department, 'id'> & { id?: string }): Promise<{ success: boolean; data?: Department; error?: string }> {
  const deptId = dept.id || 'dept-' + Date.now();
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('departments')
        .insert({
          id: deptId,
          name: dept.name,
          code: dept.code || dept.name.toUpperCase().replace(/\s+/g, '_'),
          description: dept.description,
          key_responsibilities: dept.keyResponsibilities || [],
          meeting_schedule: dept.meetingSchedule || '',
          lead_person: dept.leadPerson || '',
          icon_name: dept.iconName || 'Flame',
          accent_color: dept.accentColor || 'crimson'
        })
        .select()
        .single();
      if (!error && data) {
        return {
          success: true,
          data: {
            id: data.id,
            name: data.name,
            code: data.code,
            description: data.description,
            keyResponsibilities: data.key_responsibilities || [],
            meetingSchedule: data.meeting_schedule,
            leadPerson: data.lead_person,
            iconName: data.icon_name,
            accentColor: data.accent_color
          }
        };
      }
    } catch (err: any) {
      console.error('Supabase createLiveDepartment error:', err);
    }
  }

  const newDept: Department = { ...dept, id: deptId };
  const existing = getLocalStore<Department>(DEPARTMENTS_STORAGE_KEY, DEPARTMENTS_DATA);
  setLocalStore(DEPARTMENTS_STORAGE_KEY, [...existing, newDept]);
  return { success: true, data: newDept };
}

export async function updateLiveDepartment(id: string, dept: Partial<Department>): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: any = {};
      if (dept.name !== undefined) payload.name = dept.name;
      if (dept.code !== undefined) payload.code = dept.code;
      if (dept.description !== undefined) payload.description = dept.description;
      if (dept.keyResponsibilities !== undefined) payload.key_responsibilities = dept.keyResponsibilities;
      if (dept.meetingSchedule !== undefined) payload.meeting_schedule = dept.meetingSchedule;
      if (dept.leadPerson !== undefined) payload.lead_person = dept.leadPerson;
      if (dept.iconName !== undefined) payload.icon_name = dept.iconName;
      if (dept.accentColor !== undefined) payload.accent_color = dept.accentColor;

      const { data, error } = await supabase
        .from('departments')
        .update(payload)
        .eq('id', id)
        .select()
        .single();
      if (!error) return { success: true, data };
    } catch (err: any) {
      console.error('Supabase updateLiveDepartment error:', err);
    }
  }

  const existing = getLocalStore<Department>(DEPARTMENTS_STORAGE_KEY, DEPARTMENTS_DATA);
  const updated = existing.map(d => d.id === id ? { ...d, ...dept } : d);
  setLocalStore(DEPARTMENTS_STORAGE_KEY, updated);
  return { success: true, data: { ...dept, id } };
}

export async function deleteLiveDepartment(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('departments').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<Department>(DEPARTMENTS_STORAGE_KEY, DEPARTMENTS_DATA);
  setLocalStore(DEPARTMENTS_STORAGE_KEY, existing.filter(d => d.id !== id));
  return true;
}

// ==============================================================================
// 9. MEDIA & SERMONS CRUD
// ==============================================================================
const MEDIA_STORAGE_KEY = 'ablaze_db_media';

export async function fetchLiveMedia(): Promise<MediaItem[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('media_items')
        .select('*')
        .order('date', { ascending: false });
      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          title: d.title,
          category: d.category || 'sermon',
          type: d.type || 'video',
          duration: d.duration || '45 mins',
          date: d.date,
          speakerOrLeader: d.speaker_or_leader || d.speaker || 'Pastor & Team',
          thumbnailUrl: d.thumbnail_url || '/assets/photos/fellowship/fellowship-091.jpg',
          youtubeId: d.youtube_id || d.youtube_video_id,
          audioUrl: d.audio_url,
          description: d.description || ''
        }));
      }
    } catch (err) {
      console.warn('Supabase fetchLiveMedia failed:', err);
    }
  }

  return getLocalStore<MediaItem>(MEDIA_STORAGE_KEY, MEDIA_DATA);
}

export async function createLiveMedia(media: Omit<MediaItem, 'id'> & { id?: string }): Promise<{ success: boolean; data?: MediaItem; error?: string }> {
  const mediaId = media.id || 'med-' + Date.now();
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('media_items')
        .insert({
          id: mediaId,
          title: media.title,
          category: media.category,
          type: media.type,
          duration: media.duration,
          date: media.date,
          speaker_or_leader: media.speakerOrLeader,
          thumbnail_url: media.thumbnailUrl,
          youtube_video_id: media.youtubeId,
          audio_url: media.audioUrl,
          description: media.description
        })
        .select()
        .single();
      if (!error && data) {
        return { success: true, data: { ...media, id: data.id } };
      }
    } catch (err: any) {
      console.error('Supabase createLiveMedia error:', err);
    }
  }

  const newMedia: MediaItem = { ...media, id: mediaId };
  const existing = getLocalStore<MediaItem>(MEDIA_STORAGE_KEY, MEDIA_DATA);
  setLocalStore(MEDIA_STORAGE_KEY, [newMedia, ...existing]);
  return { success: true, data: newMedia };
}

export async function updateLiveMedia(id: string, media: Partial<MediaItem>): Promise<{ success: boolean; data?: any; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: any = {};
      if (media.title !== undefined) payload.title = media.title;
      if (media.category !== undefined) payload.category = media.category;
      if (media.type !== undefined) payload.type = media.type;
      if (media.duration !== undefined) payload.duration = media.duration;
      if (media.date !== undefined) payload.date = media.date;
      if (media.speakerOrLeader !== undefined) payload.speaker_or_leader = media.speakerOrLeader;
      if (media.thumbnailUrl !== undefined) payload.thumbnail_url = media.thumbnailUrl;
      if (media.youtubeId !== undefined) payload.youtube_video_id = media.youtubeId;
      if (media.audioUrl !== undefined) payload.audio_url = media.audioUrl;
      if (media.description !== undefined) payload.description = media.description;

      const { data, error } = await supabase
        .from('media_items')
        .update(payload)
        .eq('id', id)
        .select()
        .single();
      if (!error) return { success: true, data };
    } catch (err: any) {
      console.error('Supabase updateLiveMedia error:', err);
    }
  }

  const existing = getLocalStore<MediaItem>(MEDIA_STORAGE_KEY, MEDIA_DATA);
  const updated = existing.map(m => m.id === id ? { ...m, ...media } : m);
  setLocalStore(MEDIA_STORAGE_KEY, updated);
  return { success: true, data: { ...media, id } };
}

export async function deleteLiveMedia(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('media_items').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<MediaItem>(MEDIA_STORAGE_KEY, MEDIA_DATA);
  setLocalStore(MEDIA_STORAGE_KEY, existing.filter(m => m.id !== id));
  return true;
}

// ==============================================================================
// 10. ARTICLES & RESOURCES CRUD
// ==============================================================================
const ARTICLES_STORAGE_KEY = 'ablaze_db_articles';

export async function fetchLiveArticles(): Promise<ArticleItem[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('date', { ascending: false });
      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          title: d.title,
          subtitle: d.subtitle || '',
          category: d.category || 'marriage',
          author: d.author || 'Pastor & Team',
          date: d.date,
          readTime: d.read_time || '5 min read',
          imageUrl: d.image_url || '/assets/annual thanks_giving/IMG-20261019-WA0037_d28e05c4.jpg',
          excerpt: d.excerpt || '',
          content: Array.isArray(d.content) ? d.content : [d.content || ''],
          keyTakeaways: d.key_takeaways || []
        }));
      }
    } catch (err) {
      console.warn('Supabase fetchLiveArticles error:', err);
    }
  }

  return getLocalStore<ArticleItem>(ARTICLES_STORAGE_KEY, ARTICLES_DATA);
}

export async function createLiveArticle(article: Omit<ArticleItem, 'id'> & { id?: string }): Promise<{ success: boolean; data?: ArticleItem; error?: string }> {
  const articleId = article.id || 'art-' + Date.now();
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('articles')
        .insert({
          id: articleId,
          title: article.title,
          subtitle: article.subtitle,
          category: article.category,
          author: article.author,
          date: article.date,
          read_time: article.readTime,
          image_url: article.imageUrl,
          excerpt: article.excerpt,
          content: article.content,
          key_takeaways: article.keyTakeaways
        })
        .select()
        .single();
      if (!error && data) {
        return { success: true, data: { ...article, id: data.id } };
      }
    } catch (err: any) {
      console.error('Supabase createLiveArticle error:', err);
    }
  }

  const newArt: ArticleItem = { ...article, id: articleId };
  const existing = getLocalStore<ArticleItem>(ARTICLES_STORAGE_KEY, ARTICLES_DATA);
  setLocalStore(ARTICLES_STORAGE_KEY, [newArt, ...existing]);
  return { success: true, data: newArt };
}

export async function deleteLiveArticle(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('articles').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }

  const existing = getLocalStore<ArticleItem>(ARTICLES_STORAGE_KEY, ARTICLES_DATA);
  setLocalStore(ARTICLES_STORAGE_KEY, existing.filter(a => a.id !== id));
  return true;
}

// ==============================================================================
// 11. DELETION & UPDATE HELPERS FOR ADMIN
// ==============================================================================
export async function deleteVolunteerApplication(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('volunteer_applications').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }
  const existing = getLocalStore<SupabaseVolunteerApp>(LOCAL_STORAGE_KEYS.VOLUNTEERS);
  setLocalStore(LOCAL_STORAGE_KEYS.VOLUNTEERS, existing.filter(v => v.id !== id));
  return true;
}

export async function deletePrayerRequest(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('prayer_requests').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }
  const existing = getLocalStore<SupabasePrayerRequest>(LOCAL_STORAGE_KEYS.PRAYERS);
  setLocalStore(LOCAL_STORAGE_KEYS.PRAYERS, existing.filter(p => p.id !== id));
  return true;
}

export async function deleteContactInquiry(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('contact_inquiries').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }
  const existing = getLocalStore<SupabaseContactInquiry>(LOCAL_STORAGE_KEYS.INQUIRIES);
  setLocalStore(LOCAL_STORAGE_KEYS.INQUIRIES, existing.filter(i => i.id !== id));
  return true;
}

export async function updateGivingRecordStatus(id: string, status: 'pending' | 'completed' | 'verified', notes?: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('giving_records').update({ status, notes }).eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }
  const existing = getLocalStore<SupabaseGivingRecord>(LOCAL_STORAGE_KEYS.GIVING);
  setLocalStore(LOCAL_STORAGE_KEYS.GIVING, existing.map(g => g.id === id ? { ...g, status, notes: notes !== undefined ? notes : g.notes } : g));
  return true;
}

export async function deleteGivingRecord(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('giving_records').delete().eq('id', id);
      if (!error) return true;
    } catch (err) {
      console.error(err);
    }
  }
  const existing = getLocalStore<SupabaseGivingRecord>(LOCAL_STORAGE_KEYS.GIVING);
  setLocalStore(LOCAL_STORAGE_KEYS.GIVING, existing.filter(g => g.id !== id));
  return true;
}

// ==============================================================================
// 12. SUPABASE STORAGE FILE UPLOAD HELPER
// ==============================================================================
export async function uploadStorageAsset(
  bucket: 'media-uploads' | 'event-flyers' | 'gallery-images' | 'ministry-documents',
  file: File,
  customPath?: string
): Promise<{ success: boolean; publicUrl?: string; error?: string }> {
  if (!isSupabaseConfigured() || !supabase) {
    // For local preview without Supabase credentials, generate an object URL or base64
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          success: true,
          publicUrl: reader.result as string
        });
      };
      reader.onerror = () => {
        resolve({
          success: false,
          error: 'Failed to read file locally'
        });
      };
      reader.readAsDataURL(file);
    });
  }

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = customPath || `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) {
      return { success: false, error: error.message };
    }

    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    return {
      success: true,
      publicUrl: publicUrlData.publicUrl
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'File upload failed'
    };
  }
}

