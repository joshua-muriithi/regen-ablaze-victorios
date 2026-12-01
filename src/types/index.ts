export type PageRoute = 
  | 'home'
  | 'about'
  | 'leadership'
  | 'programs'
  | 'missions'
  | 'departments'
  | 'events'
  | 'media'
  | 'get-involved'
  | 'contact'
  | 'admin';

export interface Leader {
  id: string;
  name: string;
  position: string;
  roleDescription?: string;
  photoUrl?: string;
  isVisionBearer?: boolean;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
  keyResponsibilities: string[];
  meetingSchedule?: string;
  leadPerson?: string;
  iconName: string;
  accentColor: 'crimson' | 'purple' | 'gold';
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  category: 'worship' | 'fellowship' | 'mission' | 'family';
  shortDescription: string;
  fullDescription: string;
  schedule: string;
  location: string;
  imageUrl: string;
  highlights: string[];
}

export interface EventItem {
  id: string;
  title: string;
  category: 'worship' | 'fellowship' | 'crusade' | 'family' | 'conference';
  date: string;
  rawDate: string;
  time: string;
  location: string;
  venueName: string;
  description: string;
  imageUrl: string;
  isUpcoming: boolean;
  registrationRequired: boolean;
  speaker?: string;
  themeVerse?: string;
  promoVideoUrl?: string;
}

export interface EventPoster {
  id: string;
  eventId: string;
  title: string;
  date: string;
  rawDate: string;
  time: string;
  venue: string;
  imageUrl: string;
  promoVideoUrl?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  category: 'sermon' | 'worship' | 'crusade' | 'fellowship' | 'interview';
  type: 'video' | 'audio';
  duration: string;
  date: string;
  speakerOrLeader: string;
  thumbnailUrl: string;
  youtubeId?: string;
  audioUrl?: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'worship' | 'fellowship' | 'mission' | 'family';
  imageUrl: string;
  date: string;
  caption: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'marriage' | 'dating' | 'parenting' | 'spiritual-growth';
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
}

export interface VolunteerFormData {
  fullName: string;
  phone: string;
  email: string;
  department: string;
  areaOfInterest: string;
  message: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface EventRSVPData {
  eventId: string;
  eventTitle: string;
  fullName: string;
  phone: string;
  email: string;
  attendeesCount: number;
  notes?: string;
}
