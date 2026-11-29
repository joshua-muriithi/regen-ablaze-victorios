import { 
  Leader, 
  Department, 
  Program, 
  EventItem, 
  MediaItem, 
  ArticleItem 
} from '../types';
export { GALLERY_PHOTOS } from './galleryPhotos';

export const LEADERS_DATA: Leader[] = [
  {
    id: 'leader-1',
    name: 'Fraciah Njoki Muiruri',
    position: 'Founder & Vision Bearer',
    photoUrl: '/assets/aistudio/fraciah_c3947076.jpeg',
    isVisionBearer: true,
  },
  {
    id: 'leader-2',
    name: 'Pastor Paul Achilles',
    position: 'Chairman',
    photoUrl: '/assets/aistudio/pastor_paul_achilles_29db17cd.jpeg',
  },
  {
    id: 'leader-3',
    name: 'Sospeter Nyenjeri',
    position: 'Vice Chairman',
    photoUrl: '/assets/aistudio/sospeter_nyenjeri_f509c0a7.jpeg',
  },
  {
    id: 'leader-4',
    name: 'Alphonza Wambugu',
    position: 'General Secretary',
    photoUrl: '/assets/aistudio/alphonza_wambugu_0232d710.jpeg',
  },
  {
    id: 'leader-5',
    name: 'Isaiah Njunge Muiruri',
    position: 'Treasurer',
    photoUrl: '/assets/aistudio/isaiah_njunge_d8c7eaeb.jpeg',
  },
  {
    id: 'leader-6',
    name: 'James Onsongo',
    position: 'Security Coordinator',
    photoUrl: '/assets/aistudio/james_onsongo_015609c6.jpeg',
  },
];

export const DEPARTMENT_LEADERS_DATA: Leader[] = [
  {
    id: 'dept-leader-1',
    name: 'Carolyne Wanjiku Njunge',
    position: 'Head of Protocols',
    photoUrl: '/assets/leader-placeholder.svg',
  },
  {
    id: 'dept-leader-2',
    name: 'Florence Nyambura',
    position: 'Head of Administration',
    photoUrl: '/assets/leader-placeholder.svg',
  },
  {
    id: 'dept-leader-3',
    name: 'Ann Chep',
    position: 'Music Department',
    photoUrl: '/assets/leader-placeholder.svg',
  },
  {
    id: 'dept-leader-4',
    name: 'Peter Wanjala',
    position: 'Mission Coordinator',
    photoUrl: '/assets/leader-placeholder.svg',
  },
];

export const DEPARTMENTS_DATA: Department[] = [
  {
    id: 'core-team',
    code: 'CORE',
    name: 'Core Team',
    description: 'Responsible for formulating policies, strategic direction, and overseeing the overall running of the ministry with biblical integrity.',
    keyResponsibilities: [
      'Policy formulation and ministry governance',
      'Strategic planning and vision alignment',
      'Overseeing leadership execution and department accountability',
      'Long-term ministry expansion across Kenya and East Africa'
    ],
    meetingSchedule: 'Bi-weekly Executive Briefings',
    iconName: 'ShieldCheck',
    accentColor: 'crimson'
  },
  {
    id: 'worship-team',
    code: 'WORSHIP',
    name: 'Worship Team',
    description: 'Leads congregational worship and coordinates vocalists, instrumentalists, and choir members to foster deep encounters in God\'s presence.',
    keyResponsibilities: [
      'Leading high-energy, spirit-filled congregational praise and worship',
      'Coordinating vocalists, instrumentalists, and acoustic arrangements',
      'Hosting monthly worship experiences and live studio worship recordings',
      'Continuous spiritual and musical development'
    ],
    meetingSchedule: 'Saturdays, 3:00 PM - 6:00 PM (Rehearsals & Prayer)',
    iconName: 'Music',
    accentColor: 'purple'
  },
  {
    id: 'ushering-protocol',
    code: 'USHER',
    name: 'Ushering & Protocol',
    description: 'Welcomes guests with warmth and love, manages seating arrangements, provides visitor information, and coordinates the smooth flow of services.',
    keyResponsibilities: [
      'Warm greeting and orderly congregation seating',
      'Welcoming and registering first-time visitors and VIP guests',
      'Distributing ministry materials and coordinating communion/offering',
      'Managing auditorium safety, comfort, and service protocols'
    ],
    meetingSchedule: '1 Hour Prior to Every Service & Monthly Briefing',
    iconName: 'HeartHandshake',
    accentColor: 'gold'
  },
  {
    id: 'technical-team',
    code: 'TECH',
    name: 'Technical Team',
    description: 'Manages sound systems, stage lighting, acoustics, and technical production to ensure pristine auditory and visual ministry delivery.',
    keyResponsibilities: [
      'Sound engineering, mixing, and microphone management',
      'Stage lighting design and ambient illumination',
      'Power backups, generator monitoring, and hardware maintenance',
      'Crusade and outdoor sound setup logistics'
    ],
    meetingSchedule: 'Pre-service checks and Weekly Audio Calibration',
    iconName: 'Sliders',
    accentColor: 'crimson'
  },
  {
    id: 'media-team',
    code: 'MEDIA',
    name: 'Media Department',
    description: 'Manages live streaming, audio/visual records, social media, photography, video production, newsletters, and overall ministry branding.',
    keyResponsibilities: [
      'Multi-camera high-definition live streaming for online congregants',
      'Event photography, sermon clipping, and visual storytelling',
      'Social media management, YouTube broadcasting, and content curation',
      'Graphic design, publication production, and brand consistency'
    ],
    meetingSchedule: 'Thursdays, 7:00 PM (Content Planning & Review)',
    iconName: 'Video',
    accentColor: 'purple'
  },
  {
    id: 'intercessory',
    code: 'PRAYER',
    name: 'Intercessory Team',
    description: 'Leads prayer chains, intercessory services, spiritual warfare, and stays on the altar to cover the vision, leaders, and members in prayer.',
    keyResponsibilities: [
      'Continuous prayer covering for ministry services and crusades',
      'Coordinating 24/7 prayer chains and fasting vigils',
      'Ministering healing and deliverance in coordination with pastors',
      'Standing in the gap for homes, marriages, and young generations'
    ],
    meetingSchedule: 'Wednesdays & Fridays, 6:00 AM & Midnight Watches',
    iconName: 'Flame',
    accentColor: 'crimson'
  },
  {
    id: 'mission-team',
    code: 'MISSION',
    name: 'Mission Team',
    description: 'Organizes and coordinates local and global mission activities, rural crusades, youth outreach, street worship, and charity interventions.',
    keyResponsibilities: [
      'Planning and executing open-air evangelistic crusades',
      'Youth outreach, campus, and community fellowship programs',
      'Street worship rallies in urban and trading centers',
      'Charity partnerships with children\'s homes and vulnerable communities'
    ],
    meetingSchedule: 'Monthly Mission Planning & Field Mobilization',
    iconName: 'Globe',
    accentColor: 'gold'
  },
  {
    id: 'finance-team',
    code: 'FINANCE',
    name: 'Finance Department',
    description: 'Handles financial matters, budgeting, accountability, audits, payments, and stewardship to ensure transparent and godly resource management.',
    keyResponsibilities: [
      'Prudent financial bookkeeping, receipting, and bank reconciliations',
      'Budget planning for crusades, worship experiences, and projects',
      'Transparent financial reporting to the Board and members',
      'Managing tithes, offerings, M-Pesa channels, and donor accountability'
    ],
    meetingSchedule: 'Monthly Financial Audit & Budget Review',
    iconName: 'TrendingUp',
    accentColor: 'purple'
  },
];

export const PROGRAMS_DATA: Program[] = [
  {
    id: 'monthly-worship-experience',
    title: 'Monthly Worship Experiences',
    slug: 'monthly-worship-experiences',
    category: 'worship',
    shortDescription: 'Consistent monthly gatherings in God\'s presence every last Saturday of the month for passionate worship, spiritual nourishment, and life-changing prophetic encounters.',
    fullDescription: 'Our Monthly Worship Experiences bring together believers from all walks of life every last Saturday of the month from 10:00 AM to 2:00 PM at AEA PLAZA, Valley Road for deep, uninterrupted fellowship with God. It is an intentional sanctuary where you are replenished by the Holy Spirit, refilled with supernatural strength, and revived to triumph over life\'s battles.',
    schedule: 'Every Last Saturday of the Month, 10:00 AM - 2:00 PM',
    location: 'AEA PLAZA, Valley Road',
    imageUrl: '/assets/indoor_photos/WhatsApp Image 2026-09-01 at 11.13.13 (9).jpeg',
    highlights: [
      'Deep congregational worship led by the Ablaze Worship Team',
      'Prophetic Word and spiritual empowerment',
      'Dedicated times of personal altar prayer and healing ministry',
      'Interdenominational fellowship uniting the body of Christ'
    ]
  },
  {
    id: 'wednesday-fellowships',
    title: 'Wednesday Fellowships',
    slug: 'wednesday-fellowships',
    category: 'fellowship',
    shortDescription: 'Mid-week gatherings centered on in-depth study of the Word of God, fervent prayer, and mutual spiritual lifting.',
    fullDescription: 'These fellowships are centered around the Word and prayer for spiritual lifting. Gathering every 2nd & 3rd Wednesday of the month from 5:00 PM to 7:30 PM at Tumaini House 7th floor (behind KCB Kencom), we share the Word, pray together, and grow together in faith to the glory of God.',
    schedule: 'Every 2nd & 3rd Wednesday of the Month, 5:00 PM - 7:30 PM',
    location: 'Tumaini House 7th floor (behind KCB Kencom)',
    imageUrl: '/assets/indoor_photos/WhatsApp Image 2026-09-01 at 11.13.13 (10).jpeg',
    highlights: [
      'Verse-by-verse scriptural breakdowns and interactive Q&A',
      'Corporate intercession and spiritual warfare for families and nation',
      'Testimonies of answered prayers and God\'s faithfulness',
      'Close-knit community support and mentorship'
    ]
  },
  {
    id: 'missions-and-outreaches',
    title: 'Missions & Outreaches',
    slug: 'missions-and-outreaches',
    category: 'mission',
    shortDescription: 'Taking the fiery love of Christ beyond church walls through open-air crusades, youth outreach, street worship, and charity.',
    fullDescription: 'Taking the Gospel beyond the walls is the heartbeat of Ablaze. We mobilize believers into rural towns, urban streets, educational institutions, and children\'s homes. We demonstrate the tangible love of Christ through word, miraculous power, food, clothing, and eternal salvation.',
    schedule: 'Quarterly Major Missions & Monthly Community Outreaches',
    location: 'Various Counties across Kenya and East Africa',
    imageUrl: '/assets/ablaze_bus/IMG-20261019-WA0095_5e94ff0e.jpg',
    highlights: [
      'Evangelistic open-air crusades reaching the lost and broken',
      'Youth Outreach & Mentorship Summits',
      'Vibrant Street Worship taking praise to public spaces',
      'Compassionate charity care and supply distribution for orphanages'
    ]
  },
  {
    id: 'beyond-the-wedding-day',
    title: 'Beyond the Wedding Day',
    slug: 'beyond-the-wedding-day',
    category: 'family',
    shortDescription: 'Marriage, Family, & Relationships Mentorship Program.',
    fullDescription: 'Beyond the Wedding Day is a quarterly Marriage, Family, & Relationships Mentorship Program hosted at AEA PLAZA, Valley Road. We create safe, honest, and biblically rooted conversations around marriage, relationships, and family challenges and explore practical ways to overcome them, ensuring homes thrive for generations.',
    schedule: 'Quarterly',
    location: 'AEA PLAZA, Valley Road',
    imageUrl: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47__1__a85f79c7.jpeg',
    highlights: [
      'Pre-marital counseling and courtship guidance for singles and dating couples',
      'Healing and restoration retreats for strained marriages',
      'Biblical communication, conflict resolution, and intimacy workshops',
      'Parenting seminars raising godly children in contemporary society'
    ]
  }
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'event-1',
    title: 'Ablaze Monthly Worship Experience: The Overflow Encounter',
    category: 'worship',
    date: 'Sunday, March 29, 2026',
    rawDate: '2026-03-29',
    time: '2:00 PM - 6:00 PM EAT',
    location: 'Nairobi, Kenya',
    venueName: 'Ablaze Victory Sanctuary, Upper Hill, Nairobi',
    description: 'Join hundreds of worshipers for an afternoon of deep worship, prophetic breakthrough, and divine renewal under the theme "Replenish in His Presence". Come with your family and friends expecting an outpouring of the Holy Spirit.',
    imageUrl: '/assets/photos/fellowship/fellowship-089.jpg',
    isUpcoming: true,
    registrationRequired: true,
    speaker: 'Fraciah Njoki Muiruri & Guest Ministers',
    themeVerse: 'Psalm 23:5 — "Thou anointest my head with oil; my cup runneth over."'
  },
  {
    id: 'event-2',
    title: 'Wednesday Word & Power Fellowship: Rooted in Faith',
    category: 'fellowship',
    date: 'Wednesday, March 18, 2026',
    rawDate: '2026-03-18',
    time: '5:30 PM - 7:30 PM EAT',
    location: 'Nairobi & Live Stream',
    venueName: 'Ablaze Fellowship Hall & YouTube Live',
    description: 'Mid-week prayer and Bible study focusing on spiritual lifting and unlocking divine courage in challenging seasons. Refresh your spirit halfway through the week.',
    imageUrl: '/assets/indoor_photos/WhatsApp Image 2026-09-02 at 12.06.46.jpeg',
    isUpcoming: true,
    registrationRequired: false,
    speaker: 'Pastor Paul Achilles',
    themeVerse: 'Colossians 2:7 — "Rooted and built up in Him and established in the faith."'
  },
  {
    id: 'event-3',
    title: 'Beyond the Wedding Day: The Art of Thriving Together',
    category: 'family',
    date: 'Saturday, April 11, 2026',
    rawDate: '2026-04-11',
    time: '9:00 AM - 3:00 PM EAT',
    location: 'Nairobi, Kenya',
    venueName: 'The Grand Ballroom, Safari Park Hotel, Nairobi',
    description: 'A transformative couple and singles seminar addressing communication barriers, financial oneness, emotional healing, and building marital fire that lasts beyond the wedding ceremony.',
    imageUrl: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47__2__ed793fe4.jpeg',
    isUpcoming: true,
    registrationRequired: true,
    speaker: 'Fraciah Njoki Muiruri & Seasoned Marriage Counselors',
    themeVerse: 'Ecclesiastes 4:12 — "A cord of three strands is not quickly broken."'
  },
  {
    id: 'event-4',
    title: 'Nakuru County Mega Evangelistic Crusade & Medical Camp',
    category: 'crusade',
    date: 'Friday - Sunday, May 15-17, 2026',
    rawDate: '2026-05-15',
    time: '3:00 PM Daily EAT',
    location: 'Nakuru, Kenya',
    venueName: 'Afraha Open Stadium Grounds, Nakuru',
    description: 'Three days of open-air evangelistic fire, salvation, deliverance, and community charity outreach. Partner with us as we minister to hundreds of families in Nakuru.',
    imageUrl: '/assets/crusade_missions/WhatsApp Image 2026-09-01 at 11.04.24 (4).jpeg',
    isUpcoming: true,
    registrationRequired: false,
    speaker: 'Ablaze Mission Team & Regional Pastors',
    themeVerse: 'Mark 16:15 — "Go into all the world and preach the gospel to all creation."'
  },
  {
    id: 'event-5',
    title: 'Youth Outreach & Campus Evangelism Summit: Generation on Fire',
    category: 'crusade',
    date: 'Saturday, February 21, 2026',
    rawDate: '2026-02-21',
    time: '10:00 AM - 4:00 PM EAT',
    location: 'Eldoret, Kenya',
    venueName: 'Eldoret Technical Grounds',
    description: 'Over 800 students and youth gathered for praise, mental health mentorship, and spiritual awakening.',
    imageUrl: '/assets/youth_outreach/IMG-20261019-WA0054_bbbd6caf.jpg',
    isUpcoming: false,
    registrationRequired: false,
    speaker: 'Ablaze Youth Evangelism Wing'
  },
  {
    id: 'event-6',
    title: 'Annual Children\'s Home Charity & Love Feast Outpouring',
    category: 'crusade',
    date: 'Saturday, January 10, 2026',
    rawDate: '2026-01-10',
    time: '9:00 AM - 4:00 PM EAT',
    location: 'Kiambu, Kenya',
    venueName: 'Grace Care Children\'s Home, Kiambu',
    description: 'Sharing food hampers, educational stationeries, clothes, and gospel love with 150 children.',
    imageUrl: '/assets/childrens home visit/IMG-20261019-WA0045_e7e99a2a.jpg',
    isUpcoming: false,
    registrationRequired: false,
    speaker: 'Ablaze Mission & Welfare Team'
  }
];

export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/channel/UC8J49Mdiqv4eVHFA4VrynDA';

export const MEDIA_DATA: MediaItem[] = [
  {
    id: 'media-1',
    title: 'Transitioning Season — Live Ministry Stream',
    category: 'sermon',
    type: 'video',
    duration: 'Live Stream',
    date: 'Nov 19, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i1.ytimg.com/vi/HwobJeSfdag/hqdefault.jpg',
    youtubeId: 'HwobJeSfdag',
    description: 'ABLAZE Victorious Generation live sermon and ministry stream on discerning God’s direction in a transitioning season.'
  },
  {
    id: 'media-2',
    title: 'Prophetic Worship Atmosphere (Live)',
    category: 'worship',
    type: 'video',
    duration: 'Live Stream',
    date: 'Aug 29, 2026',
    speakerOrLeader: 'ABLAZE Worship Team',
    thumbnailUrl: 'https://i1.ytimg.com/vi/TNMD__-LA1Y/hqdefault.jpg',
    youtubeId: 'TNMD__-LA1Y',
    description: 'Soak in a prophetic worship atmosphere with praise, adoration, and intercession led live by ABLAZE Victorious Generation.'
  },
  {
    id: 'media-3',
    title: 'Nothing Left to Lose: Break Your Survival Mode',
    category: 'sermon',
    type: 'video',
    duration: 'Sermon',
    date: 'Oct 08, 2025',
    speakerOrLeader: 'Ev. Priscillah Wafula (Host: Min. Fraciah Njoki)',
    thumbnailUrl: 'https://i2.ytimg.com/vi/ugmkoiPZK9c/hqdefault.jpg',
    youtubeId: 'ugmkoiPZK9c',
    description: 'Recorded at KICC Shimba Hall: Evangelist Priscillah Wafula ministers from Genesis 30:1 on Rachel’s breakthrough from barrenness, betrayal, and survival mode.'
  },
  {
    id: 'media-4',
    title: 'Reward of Obedience',
    category: 'sermon',
    type: 'video',
    duration: 'Live Stream',
    date: 'Oct 31, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i4.ytimg.com/vi/C0rOmHXo6-g/hqdefault.jpg',
    youtubeId: 'C0rOmHXo6-g',
    description: 'A timely teaching from ABLAZE Victorious Generation on walking in faithful obedience and experiencing the promised reward of God.'
  },
  {
    id: 'media-7',
    title: 'Positioned to Possess',
    category: 'sermon',
    type: 'video',
    duration: 'Live Stream',
    date: 'Oct 22, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i4.ytimg.com/vi/WQObaMacNRk/hqdefault.jpg',
    youtubeId: 'WQObaMacNRk',
    description: 'Aligning your faith, prayer life, and spiritual posture to possess the inheritance God has prepared for you.'
  },
  {
    id: 'media-8',
    title: 'Enlarge Your Tent',
    category: 'sermon',
    type: 'video',
    duration: 'Live Stream',
    date: 'Oct 15, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i4.ytimg.com/vi/_8ABG_NNktw/hqdefault.jpg',
    youtubeId: '_8ABG_NNktw',
    description: 'Stretching your spiritual capacity and vision in faith as God prepares room for growth and revival.'
  },
  {
    id: 'media-9',
    title: 'Wounds from Within',
    category: 'sermon',
    type: 'video',
    duration: 'Live Stream',
    date: 'Sep 26, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i4.ytimg.com/vi/WpDEVKwDv7s/hqdefault.jpg',
    youtubeId: 'WpDEVKwDv7s',
    description: 'Ministering Christ’s inner healing and restoration for deep emotional wounds, disappointment, and hurt.'
  },
  {
    id: 'media-10',
    title: 'Seasons of Transition: The Promise in the Scandal',
    category: 'sermon',
    type: 'video',
    duration: 'Sermon',
    date: 'Sep 10, 2025',
    speakerOrLeader: 'Min. Fraciah Njoki',
    thumbnailUrl: 'https://i2.ytimg.com/vi/9iRH1I2Koj4/hqdefault.jpg',
    youtubeId: '9iRH1I2Koj4',
    description: 'Recorded at KICC Shimba Hall: Min. Fraciah Njoki walks through the biblical account of Hagar, showing how God’s promise stands even through rejection and confusion.'
  },
  {
    id: 'media-11',
    title: 'Seasons of Transition: Surrender to Becoming',
    category: 'sermon',
    type: 'video',
    duration: 'Sermon',
    date: 'Aug 07, 2025',
    speakerOrLeader: 'Pst. Paul Achilles (Host: Min. Fraciah Njoki)',
    thumbnailUrl: 'https://i2.ytimg.com/vi/mrXmioJXp9Q/hqdefault.jpg',
    youtubeId: 'mrXmioJXp9Q',
    description: 'Empowering believers to yield to God the Potter’s refining hand and surrender through seasons of stretching and becoming.'
  },
  {
    id: 'media-12',
    title: 'Divine Manifestation (Session 3)',
    category: 'fellowship',
    type: 'video',
    duration: 'Live Stream',
    date: 'Sep 16, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i3.ytimg.com/vi/FAqAcEy59Bc/hqdefault.jpg',
    youtubeId: 'FAqAcEy59Bc',
    description: 'Third session in the Divine Manifestation series on walking in the tangible power and presence of God.'
  },
  {
    id: 'media-13',
    title: 'Divine Manifestation (Session 2)',
    category: 'fellowship',
    type: 'video',
    duration: 'Live Stream',
    date: 'Sep 10, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i3.ytimg.com/vi/vZukZw2vCEs/hqdefault.jpg',
    youtubeId: 'vZukZw2vCEs',
    description: 'Midweek Word teaching and prayer fellowship on preparing the heart for divine manifestation.'
  },
  {
    id: 'media-14',
    title: 'Divine Manifestation (Session 1)',
    category: 'fellowship',
    type: 'video',
    duration: 'Live Stream',
    date: 'Sep 09, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i4.ytimg.com/vi/SSBf8nkVH8c/hqdefault.jpg',
    youtubeId: 'SSBf8nkVH8c',
    description: 'Opening session in the Divine Manifestation fellowship series.'
  },
  {
    id: 'media-15',
    title: 'Transitioning Season — Midweek Teaching (Part 2)',
    category: 'fellowship',
    type: 'video',
    duration: 'Live Stream',
    date: 'Nov 19, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i2.ytimg.com/vi/12JS7N5fB_4/hqdefault.jpg',
    youtubeId: '12JS7N5fB_4',
    description: 'Continued teaching and prayer from the Transitioning Season live broadcast.'
  },
  {
    id: 'media-16',
    title: 'Transitioning Season — Opening Session (Part 1)',
    category: 'fellowship',
    type: 'video',
    duration: 'Live Stream',
    date: 'Nov 12, 2026',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i3.ytimg.com/vi/JaxL5B8B71c/hqdefault.jpg',
    youtubeId: 'JaxL5B8B71c',
    description: 'Opening live stream in the Transitioning Season series with ABLAZE Victorious Generation.'
  },
  {
    id: 'media-17',
    title: 'Mother’s Day Special Celebration',
    category: 'interview',
    type: 'video',
    duration: 'Sermon',
    date: 'May 21, 2025',
    speakerOrLeader: 'ABLAZE Victorious Generation',
    thumbnailUrl: 'https://i1.ytimg.com/vi/P3HUQKQBZeU/hqdefault.jpg',
    youtubeId: 'P3HUQKQBZeU',
    description: 'A special Mother’s Day tribute celebrating godly mothers, families, and homes.'
  },
  {
    id: 'media-5',
    title: 'Wednesday Fellowship Podcast: Unshakable Courage in Trials',
    category: 'fellowship',
    type: 'audio',
    duration: '38:20',
    date: 'Mar 04, 2026',
    speakerOrLeader: 'Pastor Paul Achilles',
    thumbnailUrl: '/assets/photos/fellowship/fellowship-089.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    description: 'Exposition of Isaiah 40:29-31 on how waiting on the Lord supernaturally revives your soul and physical vitality.'
  },
  {
    id: 'media-6',
    title: 'The Intercessor\'s Watch: Warfare & Preservation for Homes',
    category: 'sermon',
    type: 'audio',
    duration: '42:15',
    date: 'Feb 20, 2026',
    speakerOrLeader: 'Ablaze Intercessory Wing',
    thumbnailUrl: '/assets/indoor_photos/WhatsApp Image 2026-09-01 at 10.47.54 (10).jpeg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    description: 'Practical spiritual strategies for praying over children, spouse, and family destiny against contemporary traps.'
  }
];


export const ARTICLES_DATA: ArticleItem[] = [
  {
    id: 'art-1',
    title: 'Beyond the Vows: Why Daily Forgiveness is the Oxygen of Marriage',
    subtitle: 'Practical biblical keys to clearing emotional debt before sunset.',
    category: 'marriage',
    author: 'Fraciah Njoki Muiruri',
    date: 'February 18, 2026',
    readTime: '6 min read',
    imageUrl: '/assets/beyond_wedding/WhatsApp_Image_2026-11-21_at_08.30.47_230b4a28.jpeg',
    excerpt: 'The wedding day is glorious, but the marriage is lived in the unglamorous moments of daily choices. Learn how proactive forgiveness safeguards your home.',
    content: [
      'Every wedding ceremony is filled with joy, radiant smiles, and grand promises. Yet, marriage is rarely tested at the altar; it is tested in the daily trenches of misunderstandings, unmet expectations, and fatigue.',
      'Scripture reminds us in Ephesians 4:26: "Do not let the sun go down while you are still angry." This is not merely ethical advice; it is spiritual armor for your marriage. When offenses linger unaddressed, they ferment into resentment, creating cold walls between hearts that were once tender.',
      'To build a generation ablaze for God, husbands and wives must develop the spiritual discipline of fast repentance and generous grace. Pray together daily, dismantle offenses with gentle honesty, and invite Christ to be the third strand in your covenant.'
    ],
    keyTakeaways: [
      'Forgiveness is an active choice, not a fleeting feeling.',
      'Refuse to take offenses to bed; resolve communication gaps promptly.',
      'Praying together daily dissolves hardness of heart faster than arguments.'
    ]
  },
  {
    id: 'art-2',
    title: 'Setting the Youth Ablaze: Mentoring the Next Generation in Purity and Power',
    subtitle: 'How intentional discipleship shields our youth from cultural decay.',
    category: 'parenting',
    author: 'Ablaze Youth Mentorship Desk',
    date: 'March 02, 2026',
    readTime: '5 min read',
    imageUrl: '/assets/youth_outreach/IMG-20261019-WA0070_b5814b3a.jpg',
    excerpt: 'Today’s young generation faces unprecedented noise and identity crises. Here is how faith-based mentorship restores biblical purpose and courage.',
    content: [
      'Young people in Kenya and across Africa are not merely the future of the church—they are the dynamic frontline today. When their passion is ignited for Christ, entire campuses and communities are transformed.',
      'Through youth outreach and interactive discipleship, we guide students to anchor their identity in the Word of God rather than social media validations.',
      'We must model authentic, joy-filled Christian living that demonstrates both the holiness and the triumphant power of the Gospel.'
    ],
    keyTakeaways: [
      'Mentorship must be relational, transparent, and grounded in truth.',
      'Create safe spaces for youth to ask tough questions about faith and identity.',
      'Empower young believers with leadership opportunities within the ministry.'
    ]
  },
  {
    id: 'art-3',
    title: 'The Altar of Prayer: Sustaining Fire in Quiet Solitude',
    subtitle: 'Reviving personal devotion when your schedule feels overwhelming.',
    category: 'spiritual-growth',
    author: 'Pastor Paul Achilles',
    date: 'January 28, 2026',
    readTime: '7 min read',
    imageUrl: '/assets/indoor_photos/WhatsApp Image 2026-09-01 at 11.13.12 (4).jpeg',
    excerpt: 'The fire on the altar must never go out. Discover how intentional quiet time replenishes your spirit and unlocks divine wisdom.',
    content: [
      'In Leviticus 6:13, the Lord gave a solemn command: "The fire must be kept burning on the altar continuously; it must not go out." In the New Covenant, your heart is that altar.',
      'Spiritual burnout occurs when our output exceeds our spiritual intake. When we minister, work, or care for families without abiding in the secret place, we run on fumes.',
      'Setting aside 30 minutes of unhurried fellowship with the Holy Spirit every morning recharges our spiritual reserves and aligns our thoughts with Heaven.'
    ],
    keyTakeaways: [
      'Output without intake leads to burnout; prioritize personal devotion.',
      'Meditation on scripture feeds your faith more than passive reading.',
      'Consistency in the secret place produces public victory and peace.'
    ]
  }
];

export const GIVING_CHANNELS = {
  mpesaPaybill: {
    businessNumber: '247247',
    accountNumber: '0792 816 300',
    accountName: 'ABLAZE VICTORIOUS GENERATIONS',
    description: 'Direct Safaricom M-Pesa Paybill'
  },
  mpesaTill: {
    tillNumber: '9845210',
    storeName: 'Ablaze Victorious Generations Outreach',
    description: 'Buy Goods & Services (Zero transaction charge for sender)'
  },
  bankAccounts: [
    {
      bankName: 'Equity Bank Kenya',
      accountNumber: '0810283948576',
      accountName: 'ABLAZE VICTORIOUS GENERATIONS',
      branch: 'Supreme Centre Branch, Nairobi',
      swiftCode: 'EQBLKENA'
    },
    {
      bankName: 'KCB Bank Kenya',
      accountNumber: '1192837465',
      accountName: 'ABLAZE VICTORIOUS GENERATIONS MINISTRIES',
      branch: 'Kipande House, Nairobi',
      swiftCode: 'KCBLKENX'
    }
  ],
  contactOffice: {
    phone: '0792816300',
    email: 'info@ablazevictorious.org',
    officeAddress: 'Ablaze Victory Centre, Upper Hill Road, Nairobi, Kenya',
    fellowshipTimes: '2nd & 3rd Wednesdays 5:00 PM & Last Saturdays 10:00 AM',
    postalAddress: 'P.O. Box 24980 - 00100, Nairobi, Kenya'
  }
};

export const SOCIAL_MEDIA_CHANNELS = [
  {
    platform: 'Facebook' as const,
    handle: 'ABLAZ VICTORIOUS GENERATION',
    url: 'https://www.facebook.com/search/top?q=ABLAZ%20VICTORIOUS%20GENERATION',
  },
  {
    platform: 'TikTok' as const,
    handle: 'ABLAZE VICTORIOUS GENERATION',
    url: 'https://www.tiktok.com/search?q=ABLAZE%20VICTORIOUS%20GENERATION',
  },
  {
    platform: 'YouTube' as const,
    handle: 'ABLAZE Victorious Generation',
    url: 'https://www.youtube.com/channel/UC8J49Mdiqv4eVHFA4VrynDA',
  },
  {
    platform: 'Instagram' as const,
    handle: 'ABLAZE VICTORIOUS GENERATION',
    url: 'https://www.instagram.com/',
  },
];

export const GIVING_INFO = {
  mpesa: {
    tillNumber: '9845210',
    paybillNumber: '247247',
    accountNumber: '0792 816 300',
    accountName: 'Ablaze Victorious Generations',
    referenceInstructions: 'Enter your name or "Mission" as reference'
  },
  bank: {
    bankName: 'Equity Bank Kenya',
    branch: 'Nairobi CBD Branch',
    accountName: 'Ablaze Victorious Generations',
    accountNumber: '0810283948576',
    swiftCode: 'EQBLKENA'
  }
};


export const FAQS_DATA = [
  {
    question: 'What is Ablaze Victorious Generations (AVG)?',
    answer: 'Ablaze Victorious Generations is a faith-based Christian organization committed to worship, spiritual guidance, mentorship, and healing to people from all walks of faith and origin.'
  },
  {
    question: 'Are the Monthly Worship Experiences and Wednesday Fellowships free to attend?',
    answer: 'Yes, all our services, fellowships, and worship gatherings are completely free and open to everyone regardless of background or denomination.'
  },
  {
    question: 'What is "Beyond the Wedding Day"?',
    answer: 'Beyond the Wedding Day is our ministry platform dedicated to relationships, marriage, and family. We host discussions, seminars, counseling, and masterclasses to build healthy, godly homes and equip couples with practical tools to navigate marital challenges.'
  },
  {
    question: 'How can I volunteer or join a department?',
    answer: 'You can apply to serve through our "Get Involved" page by selecting your department of interest (Worship, Media, Technical, Ushering, Intercessory, Mission, Finance, or Core Team). Our team will connect with you.'
  },
  {
    question: 'Can I invite the Ablaze Mission Team to our youth group, campus, church, or community?',
    answer: 'Yes! We actively conduct youth outreach programs, Christian Union rallies, open-air crusades, and charity outreaches. Please reach out via our contact form or phone (0792816300) to submit an invitation.'
  },
  {
    question: 'How can I partner financially or support the missions?',
    answer: 'You can give through Safaricom M-Pesa Paybill 247247 (Acc: 0792 816 300), Till Number 9845210, or Equity Bank direct transfer. All contributions directly support rural crusades, children\'s home supplies, Bibles, and sound systems.'
  }
];

