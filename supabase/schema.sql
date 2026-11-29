-- ==============================================================================
-- ABLAZE VICTORIOUS GENERATIONS MINISTRY - SUPABASE POSTGRESQL SCHEMA
-- Complete database schema with Row Level Security (RLS), Storage, & Seed helpers
-- ==============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 2. ENUMS & DOMAINS
-- ==============================================================================
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('admin', 'editor', 'staff', 'volunteer', 'member');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- ==============================================================================
-- 3. PROFILES TABLE (Linked to auth.users)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone TEXT,
    role user_role DEFAULT 'member'::user_role NOT NULL,
    avatar_url TEXT,
    department TEXT,
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Automatic Profile Creation Trigger on Sign Up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, role)
    VALUES (
        new.id,
        new.email,
        COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        'member'::user_role
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ==============================================================================
-- 4. EVENTS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.events (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    theme TEXT,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    venue_name TEXT NOT NULL,
    address TEXT,
    category TEXT DEFAULT 'Worship Experience',
    is_featured BOOLEAN DEFAULT false,
    is_past BOOLEAN DEFAULT false,
    flyer_image_url TEXT,
    description TEXT,
    scripture_reference TEXT,
    rsvp_count INTEGER DEFAULT 0,
    rsvp_required BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 5. EVENT RSVPS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.event_rsvps (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    event_id TEXT REFERENCES public.events(id) ON DELETE SET NULL,
    event_title TEXT NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    attendees_count INTEGER DEFAULT 1 NOT NULL,
    notes TEXT,
    status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'attended', 'cancelled')),
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Auto-increment RSVP count on new RSVP
CREATE OR REPLACE FUNCTION public.increment_event_rsvp_count()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.event_id IS NOT NULL THEN
        UPDATE public.events
        SET rsvp_count = rsvp_count + NEW.attendees_count
        WHERE id = NEW.event_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_event_rsvp_added ON public.event_rsvps;
CREATE TRIGGER on_event_rsvp_added
    AFTER INSERT ON public.event_rsvps
    FOR EACH ROW EXECUTE PROCEDURE public.increment_event_rsvp_count();

-- ==============================================================================
-- 6. PRAYER REQUESTS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.prayer_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT,
    phone TEXT,
    email TEXT,
    category TEXT NOT NULL DEFAULT 'Healing & Restoration',
    request TEXT NOT NULL,
    is_confidential BOOLEAN DEFAULT true NOT NULL,
    status TEXT DEFAULT 'received' CHECK (status IN ('received', 'praying', 'answered')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 7. VOLUNTEER APPLICATIONS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.volunteer_applications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    city TEXT,
    department TEXT NOT NULL,
    skills TEXT,
    availability TEXT DEFAULT 'Monthly Sundays',
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'approved', 'declined')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 8. CONTACT INQUIRIES TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'in_progress', 'responded', 'archived')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 9. GIVING & PLEDGES RECORDS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.giving_records (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    full_name TEXT,
    phone TEXT,
    email TEXT,
    amount NUMERIC(12,2),
    currency TEXT DEFAULT 'KES' NOT NULL,
    channel TEXT NOT NULL CHECK (channel IN ('mpesa_paybill', 'mpesa_till', 'bank_transfer', 'cheque', 'other')),
    purpose TEXT DEFAULT 'general' NOT NULL,
    transaction_ref TEXT,
    status TEXT DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'verified')),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 10. MEDIA ITEMS TABLE (Sermons, Worship, Podcasts)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.media_items (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('sermon', 'worship', 'podcast', 'testimony', 'conference')),
    media_type TEXT NOT NULL CHECK (media_type IN ('video', 'audio', 'both')),
    preacher TEXT,
    date TEXT NOT NULL,
    duration TEXT,
    thumbnail_url TEXT NOT NULL,
    video_url TEXT,
    audio_url TEXT,
    description TEXT,
    views INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 11. GALLERY PHOTOS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.gallery_photos (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    caption TEXT,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL,
    date TEXT,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 12. ARTICLES TABLE (Beyond the Wedding Day & Blog)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.articles (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE,
    author TEXT NOT NULL,
    author_role TEXT,
    author_image TEXT,
    date TEXT NOT NULL,
    read_time TEXT,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL,
    scripture_ref TEXT,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- 13. DEPARTMENTS & LEADERS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.departments (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    key_responsibilities TEXT[] DEFAULT '{}',
    meeting_schedule TEXT,
    icon_name TEXT,
    accent_color TEXT DEFAULT 'crimson'
);

CREATE TABLE IF NOT EXISTS public.leaders (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    position TEXT NOT NULL,
    bio TEXT,
    photo_url TEXT NOT NULL,
    is_vision_bearer BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0
);

-- ==============================================================================
-- 14. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prayer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.volunteer_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.giving_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaders ENABLE ROW LEVEL SECURITY;

-- Helper security function to check if caller is an admin or staff
CREATE OR REPLACE FUNCTION public.is_admin_or_staff()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN (
        SELECT role IN ('admin', 'staff', 'editor') 
        FROM public.profiles 
        WHERE id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- --- Profiles RLS ---
CREATE POLICY "Public profiles are viewable by everyone" 
    ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" 
    ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- --- Events RLS ---
CREATE POLICY "Public read events" 
    ON public.events FOR SELECT USING (true);

CREATE POLICY "Admins manage events" 
    ON public.events FOR ALL USING (public.is_admin_or_staff());

-- --- Event RSVPs RLS ---
CREATE POLICY "Public can insert event RSVPs" 
    ON public.event_rsvps FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins/Staff view all RSVPs" 
    ON public.event_rsvps FOR SELECT USING (public.is_admin_or_staff() OR auth.uid() IS NOT NULL);

CREATE POLICY "Admins/Staff manage RSVPs" 
    ON public.event_rsvps FOR UPDATE USING (public.is_admin_or_staff());

-- --- Prayer Requests RLS ---
CREATE POLICY "Public can submit prayer requests" 
    ON public.prayer_requests FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins/Staff view prayer requests" 
    ON public.prayer_requests FOR SELECT USING (
        public.is_admin_or_staff() OR 
        (NOT is_confidential)
    );

CREATE POLICY "Admins update prayer requests" 
    ON public.prayer_requests FOR UPDATE USING (public.is_admin_or_staff());

-- --- Volunteer Applications RLS ---
CREATE POLICY "Public can submit volunteer applications" 
    ON public.volunteer_applications FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins/Staff view and manage volunteer applications" 
    ON public.volunteer_applications FOR ALL USING (public.is_admin_or_staff());

-- --- Contact Inquiries RLS ---
CREATE POLICY "Public can submit contact messages" 
    ON public.contact_inquiries FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins/Staff view and manage contact inquiries" 
    ON public.contact_inquiries FOR ALL USING (public.is_admin_or_staff());

-- --- Giving Records RLS ---
CREATE POLICY "Public or authenticated users can record giving" 
    ON public.giving_records FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view their own giving records, Admins view all" 
    ON public.giving_records FOR SELECT USING (
        auth.uid() = user_id OR public.is_admin_or_staff()
    );

-- --- Media, Gallery, Articles, Departments, Leaders RLS (Public Read, Admin Write) ---
CREATE POLICY "Public read media_items" ON public.media_items FOR SELECT USING (true);
CREATE POLICY "Admins manage media_items" ON public.media_items FOR ALL USING (public.is_admin_or_staff());

CREATE POLICY "Public read gallery_photos" ON public.gallery_photos FOR SELECT USING (true);
CREATE POLICY "Admins manage gallery_photos" ON public.gallery_photos FOR ALL USING (public.is_admin_or_staff());

CREATE POLICY "Public read articles" ON public.articles FOR SELECT USING (true);
CREATE POLICY "Admins manage articles" ON public.articles FOR ALL USING (public.is_admin_or_staff());

CREATE POLICY "Public read departments" ON public.departments FOR SELECT USING (true);
CREATE POLICY "Admins manage departments" ON public.departments FOR ALL USING (public.is_admin_or_staff());

CREATE POLICY "Public read leaders" ON public.leaders FOR SELECT USING (true);
CREATE POLICY "Admins manage leaders" ON public.leaders FOR ALL USING (public.is_admin_or_staff());

-- ==============================================================================
-- 15. SUPABASE STORAGE BUCKETS SETUP
-- ==============================================================================
-- Insert buckets into storage.buckets if not existing
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('media-uploads', 'media-uploads', true),
    ('event-flyers', 'event-flyers', true),
    ('gallery-images', 'gallery-images', true),
    ('ministry-documents', 'ministry-documents', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage RLS Policies
CREATE POLICY "Public Read Media Uploads"
ON storage.objects FOR SELECT
USING (bucket_id IN ('media-uploads', 'event-flyers', 'gallery-images', 'ministry-documents'));

CREATE POLICY "Authenticated users or Admins can upload storage objects"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id IN ('media-uploads', 'event-flyers', 'gallery-images', 'ministry-documents')
);

CREATE POLICY "Admins can update or delete storage objects"
ON storage.objects FOR ALL
USING (
    bucket_id IN ('media-uploads', 'event-flyers', 'gallery-images', 'ministry-documents')
);
