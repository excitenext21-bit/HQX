import React, { createContext, useContext, useState, useEffect } from 'react';
import { cmsApi, getStoredToken, setStoredToken } from '../utils/cmsApi';

const DataContext = createContext();

export const FOUNDER_PROFILE = {
  name: 'Manny Anchan',
  title: 'Motivational Speaker & Founder, Happiness Quotient Global (HQGPL)',
  tagline: 'This Is How The Good Companies Find The Good Company',
  philosophy: 'Advocates simple living, positive feeling, transformational thinking. Resides in Mumbai, devoted father, and pet enthusiast.',
  experience: '25 years in global management at GE Capital, HDFC Bank, ABN AMRO, Barclays, AUB, and FAB.',
  education: 'Harvard & Columbia Business School alum.',
  globalExposure: 'Worked and lived in Asia, Africa, Europe, & North America. Multicultural adaptability.',
  happinessExpertise: 'Leading figure in the study and promotion of happiness, exploring concepts from Ikigai, Hygge, Lagom, Sisu, to Gross National Happiness.',
  purposeResearch: 'Conducted extensive research on purpose-driven concepts and their implications in various cultural contexts.',
  communityEngagement: [
    'Global Happiness Advocate',
    'Mentor at startup school',
    'Educational committee member',
    'Adjunct professor',
    'Delivered impactful TEDx Talks'
  ],
  tedxTalks: [
    { city: 'Allahabad', event: 'TEDx - Katra' },
    { city: 'Pune', event: 'TEDx ElPro Intl School' },
    { city: 'Jaipur', event: 'TEDx Man Sagar Lake' },
    { city: 'Vadodara', event: 'TEDx Navrachana International' }
  ],
  contactNumber: '+91 97001 00800',
  website: 'https://happinesssamurai.com'
};

export const KEY_THEMES = [
  {
    id: 'ikigai',
    title: 'Ikigai',
    desc: 'Discover your purpose, and find joy in the intersection of what you love, what you are good at, what the world needs, and what you can be paid for.'
  },
  {
    id: 'finance',
    title: 'Finance',
    desc: 'Foster financial literacy, make informed decisions, and create a secure future through effective money management.'
  },
  {
    id: 'stress',
    title: 'Stress Management',
    desc: "Find peace and resilience amidst life's challenges, and stay equipped with effective coping strategies for healthier well-being."
  },
  {
    id: 'fitness',
    title: 'Fitness',
    desc: 'Engage in regular physical activity, challenge your limits, and enhance your strength, endurance, and overall fitness.'
  },
  {
    id: 'leadership',
    title: 'Leadership',
    desc: 'Unlock potential by focusing on essential skills, effective communication, and a collaborative growth culture.'
  },
  {
    id: 'values',
    title: 'Values',
    desc: 'Embracing values that prioritize holistic practices, nurturing both the mind and body, fosters a balance essential for overall well-being and recovery.'
  },
  {
    id: 'balance',
    title: 'Balance',
    desc: 'Work-life balance is vital for well-being, reducing stress and burnout while enhancing overall life satisfaction and productivity.'
  },
  {
    id: 'meditation',
    title: 'Meditation',
    desc: 'Cultivate inner peace, reduce stress, and enhance mindfulness through focused breathing and present-moment awareness.'
  },
  {
    id: 'psychology-wealth',
    title: 'Psychology of Wealth',
    desc: 'Unlock mindset shifts for lasting financial confidence, abundance, and smarter money choices.'
  },
  {
    id: 'habit-building',
    title: 'Habit Building',
    desc: 'Empowering you to cultivate positive routines and achieve lasting personal growth.'
  },
  {
    id: 'healing',
    title: 'Healing',
    desc: 'Embrace holistic practices, nurture mind and body, and create a harmonious balance for overall wellbeing and recovery.'
  },
  {
    id: 'nutrition',
    title: 'Nutrition',
    desc: 'Nourish your body with wholesome foods, fuel your vitality, and cultivate a healthy relationship with what you eat.'
  }
];

export const WELLBEING_INVESTMENT_PILLARS = [
  {
    title: 'Enhances Intrinsic Motivation',
    desc: 'Holistic development nurtures a positive self-image, aligning personal values with actions and fueling intrinsic motivation.'
  },
  {
    title: 'Increased Employee Productivity',
    desc: 'Research suggests that employees who participate in workplace wellness programs tend to be more productive.'
  },
  {
    title: 'Improved Employee Retention',
    desc: 'Wellness programs contribute to a positive work environment, fostering employee loyalty and reducing turnover.'
  },
  {
    title: 'Enhanced Employee Engagement',
    desc: 'Engaged employees are more committed to their work, leading to improved job satisfaction and performance.'
  }
];

export const ENGAGEMENT_BENEFITS = [
  'Keeps interest',
  'Promotes Participation',
  'Enhances Engagement',
  'Boosts Productivity',
  'Fosters Culture',
  'Boosts Speaker Confidence',
  'Increases Collaboration',
  'Strengthens Culture',
  'Enhances Memory Retention',
  'Improves Understanding'
];

export const STATES_COVERED = [
  'Maharashtra', 'Goa', 'Uttar Pradesh', 'Bihar', 'Haryana', 
  'Punjab', 'Rajasthan', 'Madhya Pradesh', 'Karnataka', 'Tamil Nadu', 
  'Jammu', 'Gujarat', 'Uttarakhand', 'West Bengal', 'Meghalaya', 'Assam'
];

export const GLOBAL_FOOTPRINT_COUNTRIES = [
  'Mauritius', 'Bhutan', 'Finland', 'UAE', 'Costa Rica', 'Sri Lanka', 'Tanzania', 'Oman', 'Japan'
];

export const PRINT_MEDIA = [
  {
    publication: 'Mid-Day',
    title: 'Mid-Day Article',
    desc: 'Manny Anchan, best selling author unveils his new book Happiness Samurai featuring Bollywood Superstar John Abraham\'s beautiful and heartfelt candid foreword.'
  },
  {
    publication: 'Influencive',
    title: 'Influencive Article',
    desc: 'Manny Anchan the author, entrepreneur and TEDx speaker from India who is inspiring impressionable minds with his recent TEDx talk, known as the Happiness Maverick of India.'
  },
  {
    publication: 'Fox Interviewer',
    title: 'Fox Interviewer Article',
    desc: 'Profiling Manny Anchan\'s global corporate leadership methodology and international well-being roadmaps.'
  },
  {
    publication: 'Net News Ledger',
    title: 'Net News Ledger Article',
    desc: 'Global perspective on purpose-driven leadership and eudaimonic transformation.'
  },
  {
    publication: 'US Times Now',
    title: 'US Times Now Article',
    desc: 'Best selling author and Happiness Maverick Manny Anchan speaking at TEDx about his journey.'
  },
  {
    publication: 'PressReader',
    title: 'PressReader Global Feature',
    desc: 'Feature on enterprise employee engagement, mental health, and functional well-being across Asia.'
  },
  {
    publication: 'News Track Live',
    title: 'News Track Live Article',
    desc: 'In-depth coverage of the 100-day Ikigai program and nationwide wellness footprint.'
  }
];

export const TRUSTED_BRANDS = {
  corporate: [
    'TATA Motors', 'Cipla', 'HDFC Life', 'HDFC ERGO', 'Barclays', 'TATA Capital', 'TATA AIG', 
    'Ageas Federal Insurance', 'IDFC First Bank', 'Axis Bank', 'SBI Life', 'YES Bank', 
    'Aditya Birla Capital', 'Mahindra', 'Tricolite', 'Hyundai Electronics', 'Reliance', 
    'Entrepreneurs\' Organization', 'SMFG India', 'UGRO Capital', 'Absa Bank', 'Shapoorji Pallonji', 
    'Turtlemint Pro', 'Saint-Gobain', 'Bandhan Mutual Fund', 'Mango Sciences', 'Motilal Oswal', 
    'Amana Bank', 'Primarc', 'Skipper Limited', 'Amal Embroidery', 'Alizz Islamic Bank', 'NBO (Oman)', 
    'BankDhofar', 'APAR Industries', 'NetApp', 'Burns & McDonnell', 'Indigo Airlines', 'Uniworld Logistics'
  ],
  institutions: [
    'Harvard Club (Sri Lanka X APAC)', 'IIM', 'Masters\' Union', 'IISM (Sports Management)', 
    'Indira Group', 'Podar International', 'TCS iON', 'MET Institute', 'ASM Group', 'StartupYou', 
    'Aditya Birla World Academy', 'Global Indian International School (Dubai)', 'IES MCRC', 
    'Amber Valley', 'Indus International School', 'Jamnabai Narsee', 'Oberoi International', 
    'Mondrian High', 'Safari Kid', 'Pathways World School'
  ]
};

export const INITIAL_FACULTY = [
  {
    id: 'f-meera',
    name: 'Meera Chauhan',
    category: 'Mindfulness & Well-Being',
    title: 'Director at Tricolite Electrical Industries | Warwick & Yale Fellow',
    bio: "Meera Chauhan is a Director with Tricolite Electrical Industries. She has done her Master's Degree in Industrial Relations and Personnel Management from Warwick Business School and also a mid career Fellowship at Yale University.",
    image: '/team/meera-chauhan.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-anil',
    name: 'Anil Kumar',
    category: 'Executive Leadership',
    title: "Recipient of 'SHAURYA CHAKRA' | LBS & ISB Alumnus",
    bio: "Anil, recipient of 'SHAURYA CHAKRA' award is a former military officer, motivational speaker, leadership expert, and fundraiser for alternative investment funds. Alumnus of London Business School and ISB.",
    image: '/team/anil-kumar.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-carolin',
    name: 'Carolin Nytra',
    category: 'Mindfulness & Well-Being',
    title: 'Retired German Olympic Hurdler & Holistic Well-Being Advocate',
    bio: "Carolin Nytra is a retired German Olympic hurdler, now a holistic well-being advocate. Now, a Cacao Priestess, she empowers others through mindset and spiritual guidance.",
    image: '/team/carolin-nytra.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-ajay',
    name: 'Ajay Srinivasan',
    category: 'Executive Leadership',
    title: 'Seasoned Business Leader & Strategic Advisor',
    bio: "Ajay Srinivasan is a seasoned business leader with a diverse career, founding and expanding businesses in India and abroad, showcasing leadership across different organizational structures and industries.",
    image: '/team/ajay-srinivasan.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-arjun',
    name: 'Arjun Khanna',
    category: 'Executive Leadership',
    title: 'Founder & CEO, IntegrityX.ai | 25+ Yrs Enterprise Leadership',
    bio: "Arjun Khanna is the Founder and CEO of IntegrityX.ai (IntegriAI Private Limited), a graph-native AI platform that detects financial leakage in enterprises. With more than 25 years of experience in Indian enterprise sales, he has worked at Hewitt Associates, Mercer, KPMG, Zeus Consulting, FutureSkills Prime (a MeitY–NASSCOM initiative), and the National Skill Development Corporation (NSDC). He studied at The Doon School and St. Stephen's College, Delhi, holds an MBA from Symbiosis, and lives in Mumbai. Bionic for Business is an HQx Global initiative in collaboration with IntegrityX.ai. It brings together HQx’s expertise in human transformation and IntegrityX.ai’s focus on using AI to improve business profitability. Arjun Khanna, Founder and CEO of IntegrityX.ai (IntegriAI Private Limited), leads the AI transformation work for the partnership.",
    image: '/team/arjun-khanna.jpg',
    active: true,
    featured: true
  },
  {
    id: 'f-neha',
    name: 'Neha Dubey',
    category: 'Mindfulness & Well-Being',
    title: 'Psychotherapist | Alumna School of Psychotherapy, Regent’s College London | Worked at Guy’s Hospital and LACAP, London',
    bio: "Neha Dubey is a psychotherapist who has been in Private Practice in Mumbai for the last 15 years. Alumna School of Psychotherapy, Regent’s College London. Worked at Guy’s Hospital and LACAP, London before moving back to India.",
    image: '/team/neha-dubey.jpg',
    active: true,
    featured: true
  },
  {
    id: 'f-rupinder',
    name: 'Rupinder Singh',
    category: 'Physical Vitality & Sports',
    title: 'Olympic Field Hockey Star & International Champion',
    bio: "Rupinder Pal Singh, born on Nov 11, 1990, in Faridkot, Punjab, is an Indian hockey star known for powerful drag-flicks, international victories, and inspiring young players.",
    image: '/team/rupinder-singh.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-parvej',
    name: 'Parvej Mantrri',
    category: 'Physical Vitality & Sports',
    title: 'Versatile Entertainer & Celebrity Fitness Coach',
    bio: "Parvej, a versatile entertainer, excels as an actor, host, voice-over artist, and celebrity fitness coach, earning acclaim in various roles.",
    image: '/team/parvej-mantrri.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-bhakti',
    name: 'Bhakti Kapoor',
    category: 'Physical Vitality & Sports',
    title: 'Founder of HEALTHY HIGH & Nutritional Wellness Advisor',
    bio: "Bhakti is the founder of HEALTHY HIGH a virtual nutrition counselling platform. She is also on the advisory panel for Vitalyse wellness strips and Green Protein.",
    image: '/team/bhakti-kapoor.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-bijay',
    name: 'Bijay Anand',
    category: 'Mindfulness & Well-Being',
    title: 'Esteemed Kundalini Yoga Instructor & Holistic Wellness Mentor',
    bio: "Esteemed Kundalini Yoga instructor Bijay Anand fosters holistic wellness, integrating ancient wisdom and contemporary insights for a balanced, transformative practice.",
    image: '/team/bijay-anand.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-rajiv',
    name: 'Rajiv Gupta',
    category: 'Wisdom & Life Mastery',
    title: 'Manufacturing CEO & Author | HBS Alumnus & Ex-VP Honda Cars',
    bio: 'Mr. Gupta is currently the CEO of a leading manufacturing company. Author of "The Good Indian Employee\'s Guide to Surviving a Lala Company." Ex-VP and National Head of Sales & Marketing at Honda Cars. Alumnus of HBS.',
    image: '/team/rajiv-gupta.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-soha',
    name: 'Soha Ali Khan',
    category: 'Wisdom & Life Mastery',
    title: 'Acclaimed Author & Modern Family Mentor | Oxford & LSE Alumna',
    bio: 'Soha Ali Khan, Indian actress from a noble lineage, blends regal charm with cinematic brilliance, symbolizing cultural richness in Bollywood. She also the author to the book "The Perils of being Moderately Famous"',
    image: '/team/soha-ali-khan.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-sanjay',
    name: 'Sanjay Arora',
    category: 'Executive Leadership',
    title: 'Healthcare Pioneer & Founder of Suburban Diagnostics',
    bio: "Dr. Sanjay Arora, healthcare pioneer, founded Suburban Diagnostics, prioritizing precision and patient care. Awards recognize his leadership, innovation, and entrepreneurial excellence.",
    image: '/team/sanjay-arora.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-bharati',
    name: 'Bharati Jaisingh',
    category: 'Mindfulness & Well-Being',
    title: 'Well Being Practitioner & Founder of IDHA',
    bio: "Bharati K. Jaisingh, Well Being Practitioner and founder of IDHA, utilizes dance and expressive arts to foster therapeutic experiences for individuals and communities.",
    image: '/team/bharati-jaisingh.webp',
    active: true,
    featured: true
  },
  {
    id: 'f-manny',
    name: 'Manny Anchan',
    category: 'Executive Leadership',
    title: 'Founder & Chief Happiness Officer | Harvard & Columbia Alum',
    bio: '25 years in global management at GE Capital, HDFC Bank, ABN AMRO, Barclays, AUB, and FAB. Researched Ikigai, Hygge, Lagom, Sisu, and Gross National Happiness.',
    image: '/team/manny-anchan.webp',
    active: true,
    featured: true
  }
];

const INITIAL_COURSES = [
  {
    id: 'c1',
    title: 'Finding Your Ikigai',
    duration: '100 Days',
    price: '₹4,999',
    enrollmentUrl: '#enroll',
    icon: 'compass',
    description: 'Discover your core purpose by harmonizing what you love, what you excel at, what the world needs, and what sustains you financially.',
    modules: 14,
    enrolledCount: 1840,
    active: true
  },
  {
    id: 'c2',
    title: 'Passion Quest',
    duration: '100 Days',
    price: '₹4,999',
    enrollmentUrl: '#enroll',
    icon: 'sparkles',
    description: 'Systematically explore intrinsic motivators, eliminate self-sabotaging friction, and architect a lifestyle aligned with your highest authentic interests.',
    modules: 12,
    enrolledCount: 1250,
    active: true
  },
  {
    id: 'c3',
    title: 'Happiness in Money (Psychology of Wealth)',
    duration: '100 Days',
    price: '₹4,999',
    enrollmentUrl: '#enroll',
    icon: 'wallet',
    description: 'Unlock mindset shifts for lasting financial confidence, abundance, and smarter money choices. Decode the neuro-economics of contentment.',
    modules: 16,
    enrolledCount: 2190,
    active: true
  },
  {
    id: 'c4',
    title: 'The Resilience & Stress Blueprint',
    duration: '100 Days',
    price: '₹5,999',
    enrollmentUrl: '#enroll',
    icon: 'shield',
    description: 'Find peace and resilience amidst life\'s challenges, equipped with effective coping strategies, somatic breathing, and neuroplastic habit formation.',
    modules: 15,
    enrolledCount: 960,
    active: true
  }
];

const INITIAL_BOOKS = [
  {
    id: 'b1',
    year: '2020',
    title: 'Happiness Samurai',
    subtitle: 'The Discipline of Purpose',
    description: 'The foundational philosophy linking ancient samurai mental fortitude with modern workplace joy.',
    cover: '/books/4.jpg',
    pdfUrl: '/pdfs/books/happiness-samurai.pdf',
    purchaseUrl: 'https://happinesssamurai.com/index.html',
    quote: 'Defining book of the moment. A must read!',
    endorser: 'John Abraham',
    featured: true
  },
  {
    id: 'b2',
    year: '2021',
    title: 'Happiness Memoir',
    subtitle: 'Lessons from 25 Years of Global Leadership',
    description: 'A candid reflection on executive burnout in corporate towers at GE Capital, Barclays & ABN AMRO, and the path to genuine eudaimonia.',
    cover: '/books/2.jpg',
    pdfUrl: '/pdfs/books/happiness-memoir.pdf',
    purchaseUrl: 'https://happinesssamurai.com/index.html',
    quote: 'Raw, honest, and profoundly transformative.'
  },
  {
    id: 'b3',
    year: '2022',
    title: 'Happiness Conversations',
    subtitle: 'Dialogue with Titans & Thinkers',
    description: 'Interviews with world champions, CEOs, and spiritual masters exploring concepts from Ikigai, Hygge, Lagom, to Gross National Happiness.',
    cover: '/books/5.jpg',
    pdfUrl: '/pdfs/books/happiness-conversations.pdf',
    purchaseUrl: 'https://happinesssamurai.com/index.html',
    quote: 'Every chapter holds a gem of practical wisdom.'
  },
  {
    id: 'b4',
    year: '2023',
    title: 'Happiness & Money',
    subtitle: 'Psychology of Wealth & Stewardship',
    description: 'Foster financial literacy, make informed decisions, and create a secure future through effective money management and mindset shifts.',
    cover: '/books/3.jpg',
    pdfUrl: '/pdfs/books/happiness-money.pdf',
    purchaseUrl: 'https://happinesssamurai.com/index.html',
    quote: 'Demystifies financial anxiety with elegance and clarity.'
  },
  {
    id: 'b5',
    year: '2024',
    title: 'Happiness Decoded',
    subtitle: 'The HQ Functional Enhancement Model',
    description: 'The definitive clinical and corporate framework unveiling the five levers of behavioral transformation.',
    cover: '/books/1.jpg',
    pdfUrl: '/pdfs/books/happiness-decoded.pdf',
    purchaseUrl: 'https://happinesssamurai.com/index.html',
    quote: 'The ultimate operating system for modern business vitality.'
  },
  {
    id: 'b6',
    year: '2025',
    title: 'Happiness Habits',
    subtitle: 'Daily Micro-Rituals for Peak Performance',
    description: 'Empowering leaders to cultivate positive routines and achieve lasting personal and organizational growth.',
    cover: '/books/6.jpg',
    pdfUrl: '/pdfs/books/happiness-habits.pdf',
    purchaseUrl: 'https://happinesssamurai.com/index.html',
    quote: 'Daily micro-rituals that separate good companies from great companies.',
    endorser: 'John Abraham',
    featured: true
  }
];

// Exact Real Podcasts from Page 12 of Profile
const INITIAL_PODCASTS = [
  {
    "id": "yt-gDlgkcZNI1k",
    "youtubeId": "gDlgkcZNI1k",
    "title": "HQx Autumn Season 2026: AI & Deep Thought Leadership",
    "guest": "Arjun Khanna",
    "category": "AI Deep Thought Leader | Founder & CEO, IntegrityX.ai",
    "date": "Autumn 2026",
    "duration": "48:15",
    "summary": "HQx Autumn season 2026 featuring Arjun Khanna, AI Deep thought leader and enterprise pioneer, exploring the future of artificial intelligence, ethical leadership, and cognitive resilience.",
    "thumbnail": "/images/hero_showcase/podcast_arjun_khanna.jpg"
  },
  {
    "id": "yt-SF72EvyPp_s",
    "youtubeId": "SF72EvyPp_s",
    "title": "Building Purposeful Ventures & Strategic Narrative",
    "guest": "Rachna Baruah",
    "category": "Founder, Madchatter | HBS Alum",
    "date": "Season 2026",
    "duration": "46:57",
    "summary": "HQx podcast Season 2026 featuring Rachna Baruah, Founder of Madchatter and Harvard Business School alum, exploring high performance, mental resilience, and purpose-driven branding.",
    "thumbnail": "https://i.ytimg.com/vi/SF72EvyPp_s/hqdefault.jpg"
  },
  {
    "id": "yt-DP-Yr5vdr14",
    "youtubeId": "DP-Yr5vdr14",
    "title": "Mindful Gastronomy, Creative Energy & Wellness",
    "guest": "Master Chef Vicky Ratnani",
    "category": "Celebrity Master Chef & Author",
    "date": "Season 2026",
    "duration": "46:34",
    "summary": "Celebrated culinary author and Master Chef Vicky Ratnani explores nutrition, creative stamina, and conscious living in high-stress culinary environments.",
    "thumbnail": "https://i.ytimg.com/vi/DP-Yr5vdr14/hqdefault.jpg"
  },
  {
    "id": "yt-eLQ7tmv7rgQ",
    "youtubeId": "eLQ7tmv7rgQ",
    "title": "Scaling Organizations with Ethical Resilience",
    "guest": "Dr R Ramakrishnan",
    "category": "Former CEO & Joint MD, Polycab Group",
    "date": "Season 2026",
    "duration": "1:11:06",
    "summary": "Deep corporate leadership masterclass on scaling multi-billion dollar enterprises with values-based integrity, executive calm, and strategic endurance.",
    "thumbnail": "https://i.ytimg.com/vi/eLQ7tmv7rgQ/hqdefault.jpg"
  },
  {
    "id": "yt-llQ8JBBsfVs",
    "youtubeId": "llQ8JBBsfVs",
    "title": "Success With Soul: Leadership, Mental Health & Purpose",
    "guest": "Preeti Chandrashekar",
    "category": "Executive Leadership & Mental Health",
    "date": "Season 2026",
    "duration": "45:15",
    "summary": "Season 26 Episode 1 dialogue on unlocking high-impact corporate performance without sacrificing personal mental health, empathy, and soul.",
    "thumbnail": "https://i.ytimg.com/vi/llQ8JBBsfVs/hqdefault.jpg"
  },
  {
    "id": "yt-kwzqH88DWYg",
    "youtubeId": "kwzqH88DWYg",
    "title": "Holistic Well-Being, Inner Harmony & Performance",
    "guest": "Sanaa Vasi",
    "category": "Wellness & Lifestyle Authority",
    "date": "Season 2026",
    "duration": "38:56",
    "summary": "Sanaa Vasi shares practical daily micro-rituals for achieving sustained physiological balance and psychological clarity in fast-paced worlds.",
    "thumbnail": "https://i.ytimg.com/vi/kwzqH88DWYg/hqdefault.jpg"
  },
  {
    "id": "yt-4_1Ov8vxMWU",
    "youtubeId": "4_1Ov8vxMWU",
    "title": "Corporate Leadership, Strategic Vision & Empathy",
    "guest": "Rakesh Singh",
    "category": "Corporate Leadership & Strategy",
    "date": "Season 2026",
    "duration": "42:59",
    "summary": "Industry veteran Rakesh Singh dives into enterprise transformation, empathetic team alignment, and steering cross-functional excellence.",
    "thumbnail": "https://i.ytimg.com/vi/4_1Ov8vxMWU/hqdefault.jpg"
  },
  {
    "id": "yt-zjvE87o09JY",
    "youtubeId": "zjvE87o09JY",
    "title": "Nourishing Mind & Body: The Eat Heal Love Philosophy",
    "guest": "Avantika Shah",
    "category": "Founder, Eat Heal Love",
    "date": "Season 2026",
    "duration": "52:36",
    "summary": "Founder Avantika Shah shares integrative wellness paradigms, gut-brain connectivity, and healing burnout from within.",
    "thumbnail": "https://i.ytimg.com/vi/zjvE87o09JY/hqdefault.jpg"
  },
  {
    "id": "yt-rLC9VyVGCVA",
    "youtubeId": "rLC9VyVGCVA",
    "title": "Empathetic Execution & Executive Endurance",
    "guest": "Jitendra Karsan",
    "category": "Business Leader & Mentor",
    "date": "Season 2025",
    "duration": "47:45",
    "summary": "Jitendra Karsan unpacks decades of corporate insights on sustained executive vigor, emotional discipline, and team loyalty.",
    "thumbnail": "https://i.ytimg.com/vi/rLC9VyVGCVA/hqdefault.jpg"
  },
  {
    "id": "yt-JbpocGaW9F4",
    "youtubeId": "JbpocGaW9F4",
    "title": "Mindfulness, Transformation & Inner Mastery",
    "guest": "Ajay S",
    "category": "Transformation Coach",
    "date": "Season 2025",
    "duration": "39:38",
    "summary": "Ajay S breaks down how mental de-cluttering directly enhances decision-making velocity and creative breakthroughs under deadlines.",
    "thumbnail": "https://i.ytimg.com/vi/JbpocGaW9F4/hqdefault.jpg"
  },
  {
    "id": "yt-ivt09jBp_Zc",
    "youtubeId": "ivt09jBp_Zc",
    "title": "Preventive Healthcare & Corporate Health Architecture",
    "guest": "Mayank Bathwal",
    "category": "CEO, Aditya Birla Health Insurance",
    "date": "Season 2025",
    "duration": "53:50",
    "summary": "CEO Mayank Bathwal discusses institutional health ecosystems, preventive wellness insurance models, and corporate vitality metrics.",
    "thumbnail": "https://i.ytimg.com/vi/ivt09jBp_Zc/hqdefault.jpg"
  },
  {
    "id": "yt-5G8FUWsrWjc",
    "youtubeId": "5G8FUWsrWjc",
    "title": "Venture Capital, Founder Resilience & Long-Term Value",
    "guest": "Sasha Mirchandani",
    "category": "Founder & Managing Partner, Kae Capital",
    "date": "Season 2025",
    "duration": "48:32",
    "summary": "Venture capital icon Sasha Mirchandani discusses mental grit in startup founders, weathering market turbulence, and ethical investing.",
    "thumbnail": "https://i.ytimg.com/vi/5G8FUWsrWjc/hqdefault.jpg"
  },
  {
    "id": "yt-uSF7SPnpxqc",
    "youtubeId": "uSF7SPnpxqc",
    "title": "Vocal Power, Creative Resilience & Overcoming Adversity",
    "guest": "Manasi Scott",
    "category": "Renowned Singer, Performer & Actor",
    "date": "Season 2025",
    "duration": "44:20",
    "summary": "Manasi Scott shares an electrifying dialogue on personal courage, overcoming major life health hurdles, and living with unapologetic joy.",
    "thumbnail": "https://i.ytimg.com/vi/uSF7SPnpxqc/hqdefault.jpg"
  },
  {
    "id": "yt-MZBkbZH123M",
    "youtubeId": "MZBkbZH123M",
    "title": "Artisanal Craft, Coffee Culture & Culinary Mindfulness",
    "guest": "Daniel Trulson",
    "category": "Co-founder & Head Chef, Subko Coffee",
    "date": "Season 2025",
    "duration": "1:02:36",
    "summary": "Subko Coffee head chef Daniel Trulson shares how culinary discipline, ingredient reverence, and mindfulness drive world-class excellence.",
    "thumbnail": "https://i.ytimg.com/vi/MZBkbZH123M/hqdefault.jpg"
  },
  {
    "id": "yt-w9QzkeZs1-8",
    "youtubeId": "w9QzkeZs1-8",
    "title": "Gen Z Perspectives: Depth, Curiosity & Stoic Spirit",
    "guest": "Sohm Anchan",
    "category": "Gen Z Dialogue",
    "date": "Season 2025",
    "duration": "34:31",
    "summary": "Heartfelt cross-generational dialogue between Manny and Sohm on modern youth ambition, digital burnout, and finding stoic inner grounding.",
    "thumbnail": "https://i.ytimg.com/vi/w9QzkeZs1-8/hqdefault.jpg"
  },
  {
    "id": "yt-j960Obyyv74",
    "youtubeId": "j960Obyyv74",
    "title": "The Mentalist Edge: Perception, Influence & Mind Hacks",
    "guest": "Praveen Nair",
    "category": "Top Mentalist & Hypnotist",
    "date": "Season 2025",
    "duration": "36:17",
    "summary": "Master mentalist Praveen Nair deconstructs the architecture of human perception, subconscious cues, and cognitive resilience.",
    "thumbnail": "https://i.ytimg.com/vi/j960Obyyv74/hqdefault.jpg"
  },
  {
    "id": "yt-fdtxBTBgKk0",
    "youtubeId": "fdtxBTBgKk0",
    "title": "Sustained High Performance in Corporate Ecosystems",
    "guest": "Executive Panel",
    "category": "Executive Masterclass",
    "date": "Season 2025",
    "duration": "43:41",
    "summary": "In-depth exploration of corporate fatigue, cognitive rest periods, and designing workspaces that nurture productivity.",
    "thumbnail": "https://i.ytimg.com/vi/fdtxBTBgKk0/hqdefault.jpg"
  },
  {
    "id": "yt-sHEH9k2cOv4",
    "youtubeId": "sHEH9k2cOv4",
    "title": "Cross-Cultural Leadership & Executive Neuroplasticity",
    "guest": "Margie Blanton",
    "category": "Global Executive Educator",
    "date": "Season 2025",
    "duration": "22:40",
    "summary": "Margie Blanton reveals how top executives rewire cognitive habits through continuous curiosity, travel, and beginner’s mind philosophy.",
    "thumbnail": "https://i.ytimg.com/vi/sHEH9k2cOv4/hqdefault.jpg"
  },
  {
    "id": "yt-CK-r2GbXs6Y",
    "youtubeId": "CK-r2GbXs6Y",
    "title": "Legal Rigor, Complex Negotiations & Emotional Boundaries",
    "guest": "Radhika Dudhat",
    "category": "Senior Partner, Shardul Amarchand Mangaldas",
    "date": "Season 2025",
    "duration": "27:32",
    "summary": "Senior legal partner Radhika Dudhat unpacks managing multi-million-dollar high-stakes legal negotiations while safeguarding mental peace.",
    "thumbnail": "https://i.ytimg.com/vi/CK-r2GbXs6Y/hqdefault.jpg"
  },
  {
    "id": "yt-jgw_EOkmBSE",
    "youtubeId": "jgw_EOkmBSE",
    "title": "Philanthropy, Altruism & The Science of Giving",
    "guest": "Noopur Desai",
    "category": "Philanthropy & Social Impact",
    "date": "Season 2025",
    "duration": "25:56",
    "summary": "Exploring how service and meaningful community giveback stimulate neurological happiness centers and counter corporate cynicism.",
    "thumbnail": "https://i.ytimg.com/vi/jgw_EOkmBSE/hqdefault.jpg"
  },
  {
    "id": "yt-z-DpZS9KgwQ",
    "youtubeId": "z-DpZS9KgwQ",
    "title": "Workplace Well-Being as a Strategic Enterprise Pillar",
    "guest": "Corporate Leadership",
    "category": "Enterprise Strategy",
    "date": "Season 2025",
    "duration": "32:39",
    "summary": "Why human-centered organizational design outpaces purely transactional management models in long-term enterprise valuation.",
    "thumbnail": "https://i.ytimg.com/vi/z-DpZS9KgwQ/hqdefault.jpg"
  },
  {
    "id": "yt-iMJEgUtXl5w",
    "youtubeId": "iMJEgUtXl5w",
    "title": "The Eudaimonic Enterprise: Inception of HQx",
    "guest": "Manny Anchan",
    "category": "Host & Founder, HQx",
    "date": "Season 2025",
    "duration": "45:40",
    "summary": "Manny Anchan sets the foundational vision for HQx: blending global executive discipline with timeless eudaimonic happiness philosophies.",
    "thumbnail": "https://i.ytimg.com/vi/iMJEgUtXl5w/hqdefault.jpg"
  },
  {
    "id": "yt-EI6SNlfIn54",
    "youtubeId": "EI6SNlfIn54",
    "title": "Embracing Authenticity, Mental Grace & Overcoming Pressure",
    "guest": "Sameera Reddy",
    "category": "Actor & Happiness Advocate",
    "date": "Featured Special",
    "duration": "50:39",
    "summary": "Celebrated actor Sameera Reddy shares candid reflections on overcoming postpartum depression, corporate pressure, and finding genuine self-love.",
    "thumbnail": "https://i.ytimg.com/vi/EI6SNlfIn54/hqdefault.jpg"
  }
];

// Exact Real Corporate Interactions from Pages 7, 8, 9, 10
const INITIAL_ENGAGEMENTS = [
  // Domestic (Pages 7, 8, 9)
  {
    id: 'eng-1',
    client: 'Ageas Federal Insurance',
    location: 'Mumbai, India',
    scope: 'Domestic',
    category: 'Corporate Wellness & Leadership',
    date: '2024-2026',
    attendees: 'Senior Leadership & Sales Teams',
    impact: 'Transformational wellness keynote cultivating resilience across national branches.'
  },
  {
    id: 'eng-2',
    client: 'Tricolite',
    location: 'Delhi, India',
    scope: 'Domestic',
    category: '100 Days Ikigai Program',
    date: '2024-2026',
    attendees: '300+ Engineering & Leadership Staff',
    impact: 'End-to-end 100-day Ikigai deployment driving sustained workplace purpose.'
  },
  {
    id: 'eng-3',
    client: 'HDFC ERGO',
    location: 'Mumbai, India',
    scope: 'Domestic',
    category: 'Staff Engagement & Wellness Confluence',
    date: '2025-2026',
    attendees: '500+ Across Regional Divisions',
    impact: 'Keynote and experiential workshops on psychological well-being and productivity.'
  },
  {
    id: 'eng-4',
    client: 'TATA Motors',
    location: 'Pune, India',
    scope: 'Domestic',
    category: 'Leadership Deep Dive & Executive Resilience',
    date: '2025-2026',
    attendees: 'Senior Engineering & Operations Leaders',
    impact: '94% reported enhanced resilience in team management and crisis turnaround.'
  },
  {
    id: 'eng-5',
    client: 'Cipla Pharmaceuticals',
    location: 'Goa, India',
    scope: 'Domestic',
    category: 'Engaging Well-Being Workshop',
    date: '2025',
    attendees: 'Global Pharma Leaders & Research Directors',
    impact: 'Somatic mindfulness and eudaimonic performance workshop in Goa retreat.'
  },
  {
    id: 'eng-6',
    client: 'HDFC Life',
    location: 'Mumbai, India',
    scope: 'Domestic',
    category: 'Culture Transformation & Motivation',
    date: '2024-2025',
    attendees: '800+ Across Regional Hubs',
    impact: 'Institutional adoption of daily micro-wellness checkpoints.'
  },
  {
    id: 'eng-7',
    client: 'Indigo Airlines',
    location: 'Delhi, India',
    scope: 'Domestic',
    category: 'Aviation Well-Being & Stress Management',
    date: '2024',
    attendees: 'Flight Operations & Crew Leadership',
    impact: 'Equipped teams with acute stress recovery and focus protocols.'
  },
  {
    id: 'eng-8',
    client: 'Shardul Amarchand Mangaldas',
    location: 'Mumbai, India',
    scope: 'Domestic',
    category: 'Executive Composure in Law',
    date: '2024',
    attendees: 'Partners & Senior Associates',
    impact: 'Stress mitigation and mental clarity masterclasses for top legal counsel.'
  },
  {
    id: 'eng-9',
    client: 'TATA AIG',
    location: 'Connor, India',
    scope: 'Domestic',
    category: 'Annual Leadership Summit',
    date: '2024',
    attendees: 'Executive Committee & VPs',
    impact: 'Grit, purpose alignment, and customer empathy frameworks.'
  },
  {
    id: 'eng-10',
    client: 'Turtlemint Insurance',
    location: 'Maharashtra, India',
    scope: 'Domestic',
    category: 'Staff Engagement & Motivation',
    date: '2024',
    attendees: 'InsurTech Growth Leaders',
    impact: 'Fostered high-trust collaborative growth culture.'
  },
  {
    id: 'eng-11',
    client: 'ELP (Economic Laws Practice)',
    location: 'Pune, India',
    scope: 'Domestic',
    category: 'Corporate Legal Wellness',
    date: '2024',
    attendees: 'Corporate Law Professionals',
    impact: 'Work-life balance and high-stakes decision clarity.'
  },
  {
    id: 'eng-12',
    client: 'Burns & McDonnell',
    location: 'Mumbai, India',
    scope: 'Domestic',
    category: 'Engineering Wellness Masterclass',
    date: '2025',
    attendees: 'Design & Construction Engineers',
    impact: 'Practical cognitive ergonomics for complex technical deliveries.'
  },
  {
    id: 'eng-13',
    client: 'Mango Sciences',
    location: 'Goa, India',
    scope: 'Domestic',
    category: 'Healthcare Tech Offsite',
    date: '2024',
    attendees: 'HealthTech Innovators',
    impact: 'Mindset shifts and resilience training for high-velocity startup pace.'
  },
  {
    id: 'eng-14',
    client: 'Uniworld Logistics',
    location: 'Delhi, India',
    scope: 'Domestic',
    category: 'Supply Chain Stress Mastery',
    date: '2024',
    attendees: 'Logistics Managers',
    impact: 'High-pressure communication and crisis composure.'
  },
  {
    id: 'eng-15',
    client: 'APAR Industries (Holistic Health & Workout)',
    location: 'Mumbai, India',
    scope: 'Domestic',
    category: 'Manufacturing Well-Being Conclave',
    date: '2024',
    attendees: 'Industrial Workforce & Plant Managers',
    impact: 'Physical fitness, posture ergonomics, and mental wellness.'
  },
  // International (Page 10)
  {
    id: 'eng-int-1',
    client: 'Absa Bank',
    location: 'Mauritius',
    scope: 'Global',
    category: 'International Corporate Well-Being Summit',
    date: '2025',
    attendees: '500+ International Corporate Bankers',
    impact: 'Rated best leadership keynote of the annual African convention.'
  },
  {
    id: 'eng-int-2',
    client: 'Amana Bank',
    location: 'Tanzania',
    scope: 'Global',
    category: 'East African Banking Convention',
    date: '2024',
    attendees: 'Executive Directors & Bank Leadership',
    impact: 'Cross-cultural purpose alignment and customer-centric motivation.'
  },
  {
    id: 'eng-int-3',
    client: 'Harvard Club : Sri Lanka x APAC',
    location: 'Colombo, Sri Lanka',
    scope: 'Global',
    category: 'Harvard Alumni Global Keynote',
    date: '2024',
    attendees: 'APAC Harvard Alumni & Regional CXOs',
    impact: 'Standing ovation on "This Is How The Good Companies Find The Good Company".'
  },
  {
    id: 'eng-int-4',
    client: 'Alizz Islamic Bank',
    location: 'Oman',
    scope: 'Global',
    category: 'Middle East Leadership Symposium',
    date: '2024',
    attendees: 'Oman Banking Leaders',
    impact: 'Values-based leadership and mental resilience.'
  },
  {
    id: 'eng-int-5',
    client: 'Global Indian School (Teachers & Students)',
    location: 'Dubai, UAE',
    scope: 'Global',
    category: 'Educational Well-Being & Youth Mentorship',
    date: '2024',
    attendees: 'Faculty Educators & Senior Students',
    impact: 'Empowering future leaders with emotional intelligence and Ikigai purpose.'
  }
];

const INITIAL_INQUIRIES = [
  {
    id: 'inq-1',
    name: 'Vikram Malhotra',
    company: 'Reliance Industries',
    email: 'vikram.m@example.com',
    phone: '+91 98200 12345',
    program: 'Leadership Deep Dive',
    headcount: '50-100 Executives',
    preferredDate: 'November 2026',
    message: 'Seeking a 2-day offsite intervention for our VP cohort on resilience and emotional intelligence.',
    status: 'Contacted',
    date: '2026-10-14'
  },
  {
    id: 'inq-2',
    name: 'Priya Nambiar',
    company: 'Deloitte Consulting',
    email: 'priya.n@example.com',
    phone: '+91 98450 67890',
    program: 'Engaging Workshops',
    headcount: '200+ Team Members',
    preferredDate: 'December 2026',
    message: 'Interested in a mindfulness & productivity workshop before our annual sprint cycle.',
    status: 'Pending',
    date: '2026-10-15'
  }
];

export const INITIAL_SITE_SETTINGS = {
  contact_phone: '+91 97001 00800',
  contact_email: 'connect@hqxglobal.com',
  office_address:
    'HQx Studio, Floor 2, A 9/10\n77 Bandra Beach View Building\nAbove Society Stores, Next to\nChimbai Police Chowky\nBandra West, Mumbai 400050, India',
  whatsapp_number: '+919700100800',
  website_url: 'https://hqxglobal.com',
  social_x: 'https://x.com/MannyAnchan',
  social_linkedin: 'https://www.linkedin.com/in/manojsanchan/',
  social_youtube: 'https://www.youtube.com/@happpinesssamurai1036',
  social_instagram: 'https://www.instagram.com/happinesssamurai/',
  social_spotify: 'https://open.spotify.com/artist/5xj8kbYV5WOiXe7lF9Dr1g',
  footer_quote: 'Feel Better. Work Better. Live Better.',
  footer_author: 'Manny Anchan'
};

export const INITIAL_PAGE_HEROES = {
  home: {
    page_slug: 'home',
    page_label: 'Home Page',
    eyebrow: 'THE HAPPINESS SAMURAI',
    title: 'MANNY ANCHAN',
    highlight: 'Feel Better. Work Better. Live Better.',
    subtitle: 'Enterprise well-being and peak performance interventions designed to eradicate executive burnout, instill psychological safety, and drive measurable organizational happiness.',
    cta_primary_label: 'Explore Interventions',
    cta_primary_link: '#key-themes-section',
    cta_secondary_label: 'Know more',
    cta_secondary_link: '#team-section',
    media_url: '/manny-cutout.webp',
    media_type: 'image'
  },
  'about-us': {
    page_slug: 'about-us',
    page_label: 'About Us',
    eyebrow: 'ABOUT HQX',
    title: 'Architecting Purpose,',
    highlight: 'Vitality & Performance',
    subtitle: 'We specialize in architecting purpose, vitality and enterprise performance. Synthesizing empirical neuroscience, ancient Japanese eudaimonia, and boardroom stewardship across 9 nations and 16 Indian states.',
    cta_primary_label: 'WHY CHOOSE HQX',
    cta_primary_link: '/why-hqx',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '/images/hero_showcase/manny_yellow_cab_face_focus.jpg',
    media_type: 'image'
  },
  founder: {
    page_slug: 'founder',
    page_label: 'Founder (Manny Anchan)',
    eyebrow: 'FOUNDER',
    title: 'Manny Anchan',
    highlight: '',
    subtitle: '“THIS IS HOW THE GOOD COMPANIES FIND THE GOOD COMPANY.”',
    cta_primary_label: 'INQUIRE KEYNOTE',
    cta_primary_link: '/contact',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '/images/hero_showcase/founder_hero_keynote_speaking.jpg',
    media_type: 'image'
  },
  'why-hqx': {
    page_slug: 'why-hqx',
    page_label: 'Why HQX',
    eyebrow: 'WHY HQX',
    title: 'Think . Feel . Perform',
    highlight: '',
    subtitle: 'HQX delivers systematic eudaimonic transformation rooted in neuroscience, organizational psychology, and proven C-suite stewardship.',
    cta_primary_label: 'EXPLORE METHODOLOGY',
    cta_primary_link: '/about-us',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '/videos/why_hqx_walking_portal.mp4',
    media_type: 'video'
  },
  'eudaimonic-transformation': {
    page_slug: 'eudaimonic-transformation',
    page_label: 'Eudaimonic Transformation',
    eyebrow: 'EUDAIMONIC TRANSFORMATION',
    title: 'The new',
    highlight: 'Operating System',
    subtitle: 'An executive architecture engineered to cultivate Aristotelian eudaimonia—translating employee vitality, purpose, and behavioral neuroscience into quantified organizational output and sustainable enterprise flourishing.',
    cta_primary_label: 'EXPLORE PILLARS',
    cta_primary_link: '#pillars-detail',
    cta_secondary_label: 'for human flourishing',
    cta_secondary_link: '',
    media_url: '/images/eudaimonic-hero-sunrise.jpg',
    media_type: 'image'
  },
  'well-being-ethos': {
    page_slug: 'well-being-ethos',
    page_label: 'Well-Being Ethos',
    eyebrow: 'WELL-BEING ETHOS',
    title: 'Those Who Feel Better',
    highlight: 'Work Better',
    subtitle: 'The HQ Well-being Model is an executive framework that promotes holistic vitality by encouraging individuals to develop good habits and make informed decisions that benefit their mental, physical, and emotional health. By prioritizing well-being, leaders reduce stress, elevate cognitive clarity, and drive sustainable enterprise flourishing.',
    cta_primary_label: 'EXPLORE 5 PILLARS',
    cta_primary_link: '#pillars',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '/images/wellbeing-halo-man.jpg',
    media_type: 'image'
  },
  contact: {
    page_slug: 'contact',
    page_label: 'Contact Page',
    eyebrow: 'CONTACT HQX',
    title: 'Book',
    highlight: 'Manny Anchan',
    subtitle: 'Reserve leadership immersions, executive offsites, disruptive townhalls, or digital enterprise licenses.',
    cta_primary_label: 'INITIATE INQUIRY',
    cta_primary_link: '#contact-form',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'canvas'
  },
  keynotes: {
    page_slug: 'keynotes',
    page_label: 'Keynotes & Talks',
    eyebrow: 'KEYNOTES & TALKS',
    title: 'Insightful Keynotes &',
    highlight: 'Friday Talks',
    subtitle: 'Productive teams & human cohesion, resilience & vitality driving clarity, and purpose-led corporate execution across 9 nations and 16 Indian states.',
    cta_primary_label: 'CHECK SPEAKING CALENDAR',
    cta_primary_link: '/contact',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'canvas'
  },
  'leadership-deep-dive': {
    page_slug: 'leadership-deep-dive',
    page_label: 'Leadership Deep Dive',
    eyebrow: 'LEADERSHIP DEEP DIVE',
    title: 'Leadership',
    highlight: 'Deep Dive',
    subtitle: 'Unlock your potential, navigate complexity, bounce back, prioritize, align with purpose, learn and adapt, embrace fulfilment, build high-performing teams, and pursue passions.',
    cta_primary_label: 'RESERVE IMMERSION',
    cta_primary_link: '/contact',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '/images/leadership-iceberg.jpg',
    media_type: 'image'
  },
  'engaging-workshops': {
    page_slug: 'engaging-workshops',
    page_label: 'Engaging Workshops',
    eyebrow: 'ENGAGING WORKSHOPS',
    title: 'Engaging',
    highlight: 'Workshops',
    subtitle: 'Interactive Corporate Workshops designed to enhance professional skills and organizational effectiveness. Focusing on strategic thinking, resilience development, performance optimization, leadership skills, effective communication, and stress management.',
    cta_primary_label: 'RESERVE WORKSHOP',
    cta_primary_link: '#workshops-catalog',
    cta_secondary_label: 'Workshops.',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'canvas'
  },
  'micro-courses': {
    page_slug: 'micro-courses',
    page_label: '100-Day Micro Courses',
    eyebrow: 'MICRO COURSES',
    title: '100-Day',
    highlight: 'Micro Courses',
    subtitle: 'Digital 100-day courses that can be done at your own pace and from anywhere. Systematically re-engineer habits, emotional poise, and financial well-being.',
    cta_primary_label: 'BROWSE MINI MASTERIES',
    cta_primary_link: '#courses-catalog',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'image'
  },
  'happyu-app': {
    page_slug: 'happyu-app',
    page_label: 'HappyU App',
    eyebrow: 'DIGITAL PLATFORM',
    title: 'Your Pocket Sanctuary for',
    highlight: 'Daily Flourishing',
    subtitle: 'Daily 5-minute check-ins, guided mindfulness, gratitude streaks, and enterprise pulse telemetry across iOS & Android.',
    cta_primary_label: 'Request Enterprise Demo',
    cta_primary_link: '/contact',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'image'
  },
  team: {
    page_slug: 'team',
    page_label: 'Our Team',
    eyebrow: 'GLOBAL FACULTY',
    title: 'Our Team &',
    highlight: 'Advisory Faculty',
    subtitle: 'World-class executive coaches, psychologists, clinicians, and leadership mentors.',
    cta_primary_label: 'Meet Faculty',
    cta_primary_link: '#team-grid',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'image'
  },
  podcast: {
    page_slug: 'podcast',
    page_label: 'HQX Podcast',
    eyebrow: 'AUDIO & VIDEO',
    title: 'HQX',
    highlight: 'Podcast',
    subtitle: '“Stories, Mindset and Insights” — Fortnightly dialogues hosted by Manny Anchan.',
    cta_primary_label: 'Listen Now',
    cta_primary_link: '#episodes',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'image'
  },
  books: {
    page_slug: 'books',
    page_label: 'Books',
    eyebrow: 'PUBLISHED BOOKS',
    title: 'Books &',
    highlight: 'Literature Library',
    subtitle: 'Practical guides on happiness habits, purpose, and workplace transformation.',
    cta_primary_label: 'READ BOOK',
    cta_primary_link: '#books-grid',
    cta_secondary_label: '',
    cta_secondary_link: '',
    media_url: '',
    media_type: 'image'
  }
};

export const INITIAL_PAGE_CONTENTS = [
  {
    id: 1,
    page_slug: 'home',
    section_key: 'credentials_card',
    section_label: 'Hero Right Credentials',
    title: '25+ Years Corporate Stewardship',
    subtitle: 'Global Leadership Credentials',
    body_text: 'Harvard & Columbia alum. Former executive at GE Capital, HDFC, Barclays & ABN AMRO. Trusted across 16 states & 9 countries.',
    image_url: '',
    cta_label: 'Know more',
    cta_link: '#team-section',
    sort_order: 1,
    is_visible: true
  },
  {
    id: 2,
    page_slug: 'home',
    section_key: 'nsg_showcase',
    section_label: 'NSG Warrior Showcase',
    title: 'The Inner Strength of a Warrior',
    subtitle: 'HQx Global × National Security Guard',
    body_text:
      'It was an honour to lead a four-hour mental wellness (in person) workshop for the Elite Black Cat commandos of the NSG at Manesar head base (plus via online for personnel stationed across the country) alongside Maj Anil Kumar, Shaurya Chakra (Retd.).\n\nWe explored how to stay composed under pressure, recover after demanding situations, and build daily habits that support mental well-being. Through Ikigai, we reflected on the sense of purpose that sustains us in service and in life.\n\nAs we approach the 18th anniversary of 26/11, we remember the lives lost and honour the courage of those who answered the call. Contributing to the well-being of those who serve the nation was a privilege for all of us at HQx.',
    image_url: '/images/nsg-warrior-stage.jpg',
    cta_label: 'National Security Guard Head Base • Manesar',
    cta_link: 'Jai Hind.',
    sort_order: 10,
    is_visible: true
  },
  {
    id: 3,
    page_slug: 'home',
    section_key: 'reasons_header',
    section_label: '4 Reasons Productive Section',
    title: '4 reason why Manny will make your Employee Productive',
    subtitle: '"Hands-on. Immersive. Experiential. Disciplined."',
    body_text: 'Clinical & Corporate Productivity Benchmarks • Page 3 Profile Integration',
    image_url: '',
    cta_label: 'Explore The 5-Pillar Ethos Model',
    cta_link: '#worklife-section',
    sort_order: 3,
    is_visible: true
  },
  {
    id: 301,
    page_slug: 'home',
    section_key: 'apex_commands_marquee',
    section_label: '2. Apex Commands & Sectors Marquee',
    title: "Empowering India's Apex Commands & Critical Sectors",
    subtitle: 'Healthcare • Pharma • Defence • Governance • Central Banking • Industry Apex',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    sort_order: 2,
    is_visible: true
  },
  {
    id: 302,
    page_slug: 'home',
    section_key: 'worklife_horizon',
    section_label: '4. Balance Within Worklife Horizon',
    title: 'BALANCE WITHIN WORKLIFE',
    subtitle: '',
    body_text:
      "Perpetual employee evolution is a comprehensive notion that acknowledges the interrelation between various facets of an employee's life within a corporate setting. Here are pivotal elements contributing to employee well-being:",
    image_url: '',
    cta_label: '',
    cta_link: '',
    sort_order: 4,
    is_visible: true
  },
  {
    id: 303,
    page_slug: 'home',
    section_key: 'key_themes_header',
    section_label: '5. The 12 Key Themes',
    title: '12 Key Themes',
    subtitle: 'Systemic Well-Being',
    body_text:
      'Through the seamless integration of our 12 Key Themes, we cultivate executive endurance, emotional equilibrium, and measurable enterprise thriving.',
    image_url: '',
    cta_label: 'Book Modular Workshop Track',
    cta_link: 'Explore Intervention Track',
    sort_order: 5,
    is_visible: true
  },
  {
    id: 304,
    page_slug: 'home',
    section_key: 'team_section',
    section_label: '6. Our Team Scroller',
    title: 'Our Team',
    subtitle: '',
    body_text:
      'World champions, Olympic medalists, Ex-CEOs, Founders, Seasoned business leaders, and renowned wellness authorities collaborating to cultivate enterprise potential.',
    image_url: '',
    cta_label: 'VIEW ALL',
    cta_link: '/team',
    sort_order: 6,
    is_visible: true
  },
  {
    id: 305,
    page_slug: 'home',
    section_key: 'benefits_engagement',
    section_label: '7. Benefits of Engagement',
    title: 'Benefits of Engagement',
    subtitle: 'The compounding power of immersive, experiential learning.',
    body_text: '',
    image_url: '',
    cta_label: 'Explore Interventions',
    cta_link: '#key-themes-section',
    sort_order: 7,
    is_visible: true
  },
  {
    id: 306,
    page_slug: 'home',
    section_key: 'footprint_section',
    section_label: '8. Global Footprint & 3D Globe',
    title: 'Global Footprint',
    subtitle: '',
    body_text: 'Nationwide presence across 16 Indian states and international executive engagements spanning 9 countries.',
    image_url: '',
    cta_label: 'Explore Nationwide Summits',
    cta_link: '/keynotes',
    sort_order: 8,
    is_visible: true
  },
  {
    id: 307,
    page_slug: 'home',
    section_key: 'testimonials_collage',
    section_label: '9. Executive Testimonials Collage',
    title: 'TESTIMONIALS',
    subtitle: 'Reviews',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    sort_order: 9,
    is_visible: true
  },
  {
    id: 308,
    page_slug: 'home',
    section_key: 'home_podcast_section',
    section_label: '11. HQX Podcast Spotlight',
    title: 'HQX Podcast',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: 'View All 10 Episodes & Channels',
    cta_link: '/podcast',
    sort_order: 11,
    is_visible: true
  },
  {
    id: 309,
    page_slug: 'home',
    section_key: 'home_books_section',
    section_label: '12. Books on Well-Being & Happiness',
    title: 'Books on Well-Being & Happiness',
    subtitle: '',
    body_text:
      'From Happiness Samurai (2020) to Happiness Habits (2025) — practical behavioral frameworks for sustained enterprise performance and personal thriving.',
    image_url: '',
    cta_label: 'Explore All Books',
    cta_link: '/books',
    sort_order: 12,
    is_visible: true
  },
  {
    id: 4,
    page_slug: 'about-us',
    section_key: 'showcase_media',
    section_label: '1. Hero 4-Pill Media Showcase',
    title: 'Architecting Purpose, Vitality & Performance',
    subtitle: 'Empirical Neuroscience & Boardroom Stewardship',
    body_text: '',
    image_url: '/images/hero_showcase/manny_stage_standing.png',
    cta_label: 'WHY CHOOSE HQX',
    cta_link: '/why-hqx',
    sort_order: 1,
    is_visible: true
  },
  {
    id: 41,
    page_slug: 'about-us',
    section_key: 'about_hero_stats',
    section_label: '2. Hero Docked Stats Strip (4)',
    title: 'Hero Docked Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '25+', title: 'Years Boardroom Leadership' },
        { value: '40+', title: 'Corporate Conclaves' },
        { value: '09', title: 'Global Nations Impacted' },
        { value: '16', title: 'Indian States Traversed' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 42,
    page_slug: 'about-us',
    section_key: 'dedicated_chapters',
    section_label: '3. Dedicated Chapters of HQX',
    title: 'Dedicated Chapters',
    subtitle: 'of HQX',
    body_text: "Explore our founder's 25-year pedigree, meet our multidisciplinary advisory faculty, or inspect why leading enterprises choose the eudaimonic model.",
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        {
          id: 'founder',
          title: 'Meet The Founder',
          desc: '25 years in global management at GE Capital, Barclays & HDFC Bank. Harvard & Columbia alum and 4x TEDx speaker.',
          iconKey: 'Users',
          image: '/images/hero_showcase/manny_founder_yellow_glasses.jpg',
          link: '/founder'
        },
        {
          id: 'faculty',
          title: 'Multidisciplinary Faculty',
          desc: '12 distinguished world champions, industry CEOs, Olympic athletes, Warwick & Yale fellows across 5 core domains.',
          iconKey: 'Award',
          image: '/images/hero_showcase/manny_roundtable_engagement.jpg',
          link: '/team'
        },
        {
          id: 'why',
          title: 'Why Choose HQX',
          desc: 'The Four Pillars of Distinction, our 16-state footprint, and 28 impacted industries and academic tiers.',
          iconKey: 'Sparkles',
          image: '/images/hero_showcase/manny_tedx_katra_stage.jpg',
          link: '/why-hqx'
        }
      ]
    },
    sort_order: 3,
    is_visible: true
  },
  {
    id: 43,
    page_slug: 'about-us',
    section_key: 'corporate_engagements',
    section_label: '4. Corporate Field Engagements & Conclaves',
    title: 'Wellness Across',
    subtitle: 'The Nation & Globe',
    body_text: 'Captured moments from our corporate field retreats, conclaves and global summits.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Ageas Federal Life Insurance', location: 'Mumbai, India', desc: 'High-impact executive alignment & holistic employee wellbeing session.', image: '/images/hero_showcase/manny_ageas_keynote_stage.jpg' },
        { title: 'Cipla Healthcare', location: 'Goa, India', desc: 'Annual leadership summit on resilience, vitality, and collaborative synergy.', image: '/images/hero_showcase/manny_founder_podium.jpg' },
        { title: 'Amal Embroidery', location: 'Lonavala, India', desc: 'Transformational workforce engagement and stress-mastery offsite.', image: '/images/hero_showcase/manny_roundtable_engagement.jpg' },
        { title: 'APAR Industries', location: 'Mumbai, India', desc: 'APAR Workout & Holistic Health series cultivating vitality and stamina.', image: '/images/hero_showcase/manny_vitality_mic.jpg' },
        { title: 'Mango Sciences', location: 'Goa, India', desc: 'Data science & biotech team purpose alignment and Ikigai discovery.', image: '/images/hero_showcase/mango_sciences_retreat_stairs.jpg' },
        { title: 'Amana Bank', location: 'Dar es Salaam, Tanzania', desc: 'Cross-continental executive banking leadership immersion and eudaimonic training.', image: '/images/hero_showcase/manny_amana_keynote.jpg' },
        { title: 'Absa Bank', location: 'Port Louis, Mauritius', desc: 'Wealth and private banking stewardship program on the Psychology of Wealth.', image: '/images/hero_showcase/manny_absa_bank.jpg' },
        { title: 'TEDx Katra', location: 'Allahabad, India', desc: 'Keynote delivery on human flourishing, Ikigai, and emotional mastery.', image: '/images/hero_showcase/manny_tedx_katra_stage.jpg' }
      ]
    },
    sort_order: 4,
    is_visible: true
  },
  {
    id: 44,
    page_slug: 'about-us',
    section_key: 'global_footprint',
    section_label: '5. Global Footprint Counter Banner',
    title: 'Global Footprint Counter',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    sort_order: 5,
    is_visible: true
  },
  {
    id: 45,
    page_slug: 'about-us',
    section_key: 'celebrity_endorsement',
    section_label: '6. Celebrity Endorsement & Defining Book Banner',
    title: 'Defining Book',
    subtitle: 'of The Moment.',
    body_text: '"A thoughtful guide to navigating life with purpose, gratitude, and resilience. A must-read for anyone seeking true fulfillment."',
    image_url: '/images/celebrity/john_abraham_manny_book_color.jpg',
    cta_label: 'A Must Read! • foreword & commendation / by JOHN ABRAHAM',
    cta_link: '/books',
    extra_json: {
      items: [
        { title: 'HAPPINESS SAMURAI', desc: 'Foreword by John Abraham', image: '/books/4.jpg' },
        { title: 'THE IKIGAI CODE', desc: 'National Bestseller', image: '/books/1.jpg' },
        { title: 'LEADERSHIP EDITION', desc: 'Executive Companion', image: '/books/2.jpg' }
      ]
    },
    sort_order: 6,
    is_visible: true
  },
  {
    id: 5,
    page_slug: 'founder',
    section_key: 'founder_bio',
    section_label: 'About the Founder Section',
    title: 'Manny Anchan',
    subtitle: 'About the Founder',
    body_text: 'Manny Anchan is a dynamic motivational speaker known for his engaging storytelling and powerful insights. His talks focus on personal growth, resilience, and the importance of a positive mindset.',
    image_url: '/images/hero_showcase/manny_founder_yellow_glasses.jpg',
    cta_label: 'Book Manny Anchan',
    cta_link: '/contact',
    sort_order: 1,
    is_visible: true
  },
  {
    id: 51,
    page_slug: 'founder',
    section_key: 'executive_pedigree',
    section_label: 'Executive Pedigree & Stewardship',
    title: 'Executive Pedigree & Stewardship',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Executive Education', desc: 'Harvard & Columbia Business School Alumni' },
        { title: 'Global Keynotes', desc: '4x TEDx Speaker (Katra, ElPro, Navrachana, Man Sagar)' },
        { title: 'Corporate Leadership', desc: 'GE Capital, HDFC Bank, Barclays, ABN AMRO, AUB, FAB' },
        { title: 'Global Footprint', desc: 'High-trust summits across 9 nations & 16 Indian states' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 52,
    page_slug: 'founder',
    section_key: 'executive_epiphany',
    section_label: '25-Year Executive Epiphany',
    title: '25-Year Executive Epiphany',
    subtitle: 'MISSION',
    body_text: "I spent over twenty-five years building businesses, leading global teams, and navigating high-pressure boardrooms. Along the way, I discovered a truth that no business school teaches—success without wellbeing is simply another form of burnout.\n\nToday, I help leaders and organizations pursue a different definition of excellence: one where high performance is fuelled by purpose, elite habits, emotional resilience and mental wealth. My mission is simple—to help people become happier humans and better performers.",
    image_url: '',
    cta_label: '',
    cta_link: '',
    sort_order: 3,
    is_visible: true
  },
  {
    id: 53,
    page_slug: 'founder',
    section_key: 'mannys_journey',
    section_label: "Manny's Journey",
    title: "Manny's Journey",
    subtitle: '“Be impatient with your actions and patient with your outcomes.”',
    body_text: "My journey has never been linear. From playing professional and international premier league cricket to spending over two decades in global banking, I experienced success, setbacks, leadership, loss, reinvention and purpose. Every chapter taught me that happiness isn't the destination—it is the operating system for sustained excellence.\n\nWalking away from corporate leadership wasn't about leaving success behind; it was about redefining it. Today, through HQX and the Happiness Samurai movement, I combine behavioural science, Japanese philosophy, neuroscience and practical business wisdom to help leaders build healthier cultures, stronger teams, and meaningful lives.",
    image_url: '/images/hero_showcase/manny_signature.png',
    cta_label: 'Connect with Manny',
    cta_link: '/contact',
    sort_order: 4,
    is_visible: true
  },
  {
    id: 55,
    page_slug: 'founder',
    section_key: 'founder_signature',
    section_label: 'Signature Quote Poster',
    title: 'Manny Anchan',
    subtitle: 'Founder, Happiness Samurai',
    body_text: '“Work so hard that you have room only for calm over chaos — discipline over distraction, purpose over pressure.”',
    image_url: '/images/hero_showcase/manny_cap_square.jpg',
    cta_label: '',
    cta_link: '',
    sort_order: 5,
    is_visible: true
  },
  {
    id: 55,
    page_slug: 'founder',
    section_key: 'founder_signature',
    section_label: 'Signature Quote Poster',
    title: 'Manny Anchan',
    subtitle: 'Founder, Happiness Samurai',
    body_text: '“Work so hard that you have room only for calm over chaos — discipline over distraction, purpose over pressure.”',
    image_url: '/images/hero_showcase/manny_cap_square.jpg',
    cta_label: '',
    cta_link: '',
    sort_order: 5,
    is_visible: true
  },
  {
    id: 601,
    page_slug: 'why-hqx',
    section_key: 'why_hqx_hero_stats',
    section_label: 'Hero Docked Stats Strip (4 Items)',
    title: 'Hero Bottom Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '+31%', title: 'Productivity Lift' },
        { value: '-28%', title: 'Executive Burnout' },
        { value: '25+ Yrs', title: 'Fortune Executive DNA' },
        { value: '100 Days', title: 'Behavioral Rewiring' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 602,
    page_slug: 'why-hqx',
    section_key: 'statistics_overview',
    section_label: 'Statistics & Metrics (6 Items)',
    title: 'Turning Challenges',
    subtitle: 'into Global Success',
    body_text: 'Measurable leadership impact, executive stamina, and organizational resilience proven across global enterprises.',
    image_url: '',
    cta_label: 'Statistics',
    cta_link: '',
    extra_json: {
      items: [
        { value: '30+', title: 'Years of experience' },
        { value: '18+', title: 'Countries worked in' },
        { value: '25,000+', title: 'Executives Trained' },
        { value: '1,000+', title: 'Speaking hours' },
        { value: '95%', title: 'Rating' },
        { value: '3', title: 'TEDx Talks' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 603,
    page_slug: 'why-hqx',
    section_key: 'supportive_features',
    section_label: 'Supportive Guidance Cards (4 Items)',
    title: 'Supportive Guidance',
    subtitle: '2x2 Feature Grid',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Personalized Care', desc: 'Customized wellness plans tailored to your personal goals.' },
        { title: 'Expert Therapist', desc: 'Certified therapists focused on your mental wellness journey.' },
        { title: 'Flexible Across', desc: 'Insurance-friendly with flexible online and in-person appointments.' },
        { title: 'Proven Support', desc: 'Trusted care backed by 24/7 crisis support whenever needed.' }
      ]
    },
    sort_order: 3,
    is_visible: true
  },
  {
    id: 604,
    page_slug: 'why-hqx',
    section_key: 'four_pillars',
    section_label: 'The Four Pillars of Distinction',
    title: 'The Four Pillars',
    subtitle: 'of Distinction',
    body_text: 'Moving beyond superficial wellness trends to engineer compounding executive resilience, ethical governance, and quantified EBITDA growth.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        {
          tag: 'Aristotelian Ethics',
          title: 'Eudaimonia Over Superficial Hedonism',
          desc: "Generic corporate wellness programs offer transactional perks—pizza lunches, gym discounts, or meditation apps with single-digit retention. HQX cultivates Aristotle's classical Eudaimonia (human flourishing through purpose, virtue, and self-realization), eradicating employee cynicism at its structural root.",
          metric: 'Sustained Inner Vitality'
        },
        {
          tag: 'Global Leadership',
          title: 'Real C-Suite DNA & Boardroom Fluency',
          desc: 'HQX was founded not by theoretical life coaches, but by an executive with 25 years of global management. Our sessions speak the rigorous language of EBITDA, talent retention, executive succession, and quarterly accountability.',
          metric: 'Fortune Executive Credibility'
        },
        {
          tag: 'Evidence-Based ROI',
          title: 'Measurable Enterprise ROI',
          desc: 'We believe happiness without measurement is mere wishful thinking. Our 100-day structured habit architecture delivers clear, quantified organizational ROI across productivity uplift, reduced stress absenteeism, and elevated team retention.',
          metric: '+31% Productivity Surge'
        },
        {
          tag: 'Systemic Framework',
          title: 'Proprietary 5-Pillar Holistic Architecture',
          desc: 'Human beings are complex ecosystems. A weakness in financial anxiety or emotional poise drags down physical vitality and leadership capacity. Our 5-Pillar framework treats the whole executive, creating compounding positive feedback loops.',
          metric: '360° Compounding Impact'
        }
      ]
    },
    sort_order: 4,
    is_visible: true
  },
  {
    id: 605,
    page_slug: 'why-hqx',
    section_key: 'hqx_comparison',
    section_label: 'How HQX™ Compares (Table)',
    title: 'How HQX™',
    subtitle: 'Compares',
    body_text: 'Why traditional corporate wellness efforts fail to move organizational needles, and how our eudaimonic architecture delivers compounding bottom-line value.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Stress resilience & foundational vitality', hqx: true, traditional: true, apps: true },
        { title: 'Aristotelian Eudaimonia & deep purpose alignment', hqx: true, traditional: false, apps: false },
        { title: '100-day neuroplastic habit rewiring architecture', hqx: true, traditional: false, apps: false },
        { title: 'Direct C-Suite engagement & boardroom alignment', hqx: true, traditional: false, apps: false },
        { title: 'Proprietary 360° 5-pillar ecosystem (Mental to Financial)', hqx: true, traditional: true, apps: false },
        { title: 'World-class faculty (Olympians, C-Suite, Ivy League)', hqx: true, traditional: false, apps: false },
        { title: 'Quantified EBITDA & hard enterprise ROI attribution', hqx: true, traditional: false, apps: false },
        { title: 'Sustainable antifragile culture (Zero employee cynicism)', hqx: true, traditional: false, apps: false }
      ]
    },
    sort_order: 5,
    is_visible: true
  },
  {
    id: 6,
    page_slug: 'why-hqx',
    section_key: 'impacted_industries',
    section_label: 'Industries & Institutions Impacted',
    title: 'Industries & Academic',
    subtitle: 'Institutions Impacted',
    body_text: 'From global investment banks and elite defense commands to healthcare networks and premier business schools.',
    image_url: '/images/hero_showcase/manny_absa_bank.jpg',
    cta_label: 'Initiate Engagement',
    cta_link: '/contact',
    extra_json: {
      items: [
        {
          title: 'Banking, Capital Markets & Legal',
          image: '/images/hero_showcase/manny_absa_bank.jpg',
          whatWeDid: 'HQX architected comprehensive C-suite alignment conclaves, high-stakes cognitive resilience retreats, and psychological safety frameworks for senior investment bankers, wealth managers, and legal partners. We immersed cross-border dealmakers in physiological stress-inoculation protocols, emotion-regulation rituals, and high-velocity focus sessions tailored to the intense demands of M&A execution and market volatility.',
          howItWasImpactful: 'Our eudaimonic intervention dismantled chronic burnout patterns across trading desks and advisory practices, elevating cognitive poise under severe regulatory scrutiny. Partner institutions reported a 42% decrease in senior talent attrition, superior collaborative clarity across regional hubs, and unified executive stewardship that directly safeguarded multi-billion-dollar portfolio mandates.',
          metric: '15+ Global Investment Banks & Legal Bastions'
        },
        {
          title: 'DeepTech, AI & Life Sciences',
          image: '/images/deeptech_impact_stage.jpg',
          whatWeDid: 'HQX embedded our proprietary 5-Pillar Eudaimonic Architecture inside high-velocity engineering pods, AI research laboratories, and clinical biotechnology teams. We implemented cognitive decompression sessions, asynchronous focus cycles, and empathetic team communication protocols designed to neutralize the relentless stress of rapid sprint iterations and complex drug discovery timelines.',
          howItWasImpactful: 'By replacing chronic panic-driven hustle with grounded inner vitality, technical organizations recorded an audited +31% productivity surge and a marked eradication of developer exhaustion. High-consequence engineering teams maintained accelerated code deployments and clinical trial breakthroughs while experiencing near-zero turnover among mission-critical principal architects.',
          metric: 'High-Velocity Exponential Engineering & Life Science Pods'
        },
        {
          title: 'Manufacturing, Infrastructure & Energy',
          image: '/images/hero_showcase/manny_founder_podium.jpg',
          whatWeDid: 'Operating across massive industrial assembly plants, energy transmission grids, and heavy automotive facilities spanning over 250,000 frontline professionals, HQX deployed systemic operational stamina protocols. We coached plant directors, shift supervisors, and field technicians in physical-emotional vitality, shift-transition ergonomics, and collaborative safety mindsets.',
          howItWasImpactful: 'The holistic initiative built an enduring bridge between shop-floor reality and executive boardrooms. Facilities logged substantial reductions in fatigue-related safety incidents, smoother cross-shift handoffs, and an elevated esprit de corps that bolstered plant uptime, supply-chain resilience, and frontline organizational pride.',
          metric: '250,000+ Plant & Field Professionals Catalyzed'
        },
        {
          title: 'Elite Academia & Global Institutions',
          image: '/images/hero_showcase/manny_tedx_katra_stage.jpg',
          whatWeDid: 'Through flagship keynote addresses, Ivy League forums, and MBA masterclasses at premier business schools and global school networks, HQX confronted the epidemic of transactional achievement anxiety. We engaged aspiring corporate leaders in eudaimonic ethics, purposeful self-discovery, and sustainable leadership philosophies.',
          howItWasImpactful: 'Graduating cohorts and faculty members gained enduring psychological foundations to navigate cutthroat corporate arenas without sacrificing personal well-being or integrity. Participating institutions noted significant improvements in student resilience indicators and launched dedicated mindfulness and purpose initiatives inspired by our engagements.',
          metric: '18+ Premier Academic Bastions & Global Forums'
        }
      ]
    },
    sort_order: 6,
    is_visible: true
  },
  {
    id: 606,
    page_slug: 'why-hqx',
    section_key: 'global_scale',
    section_label: 'Engineered for Global Scale. Transform Without Borders.',
    title: 'Engineered for Global Scale.',
    subtitle: 'Transform Without Borders.',
    body_text: 'Empowering enterprise resilience and leadership vitality across 16 Indian states and 9 sovereign global jurisdictions with localized cultural nuance.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '16+', title: 'Indian States Covered' },
        { value: '9', title: 'Sovereign Global Hubs' },
        { value: '100k+', title: 'Leaders Energized' }
      ]
    },
    sort_order: 7,
    is_visible: true
  },
  {
    id: 701,
    page_slug: 'eudaimonic-transformation',
    section_key: 'eudaimonic_hero_levers',
    section_label: 'Hero Docked Enterprise Levers',
    title: 'Hero Enterprise Levers',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Engagement', desc: 'Fostering deep psychological connection with daily enterprise missions.' },
        { title: 'Productivity', desc: 'Optimizing attentional architecture and eliminating cognitive friction.' },
        { title: 'Collaboration', desc: 'Eradicating departmental silos through radical trust and camaraderie.' },
        { title: 'Profitability', desc: 'Translating employee vitality and resilience directly into bottom-line gains.' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 702,
    page_slug: 'eudaimonic-transformation',
    section_key: 'architecture_pillars',
    section_label: 'The Architecture of Flourishing (5 Pillars)',
    title: 'The Architecture',
    subtitle: 'of Flourishing',
    body_text: 'From foundational self-regulation to boardroom execution, our five pillars systematize behavioral neuroscience and moral leadership into quantified enterprise resilience.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        {
          tag: 'From Coercion to Inspiration',
          title: 'Leadership',
          teaser: 'Anchoring executive presence in moral clarity and unshakeable emotional equilibrium.',
          desc: 'True leadership is anchored in moral clarity, personal sovereignty, and emotional equilibrium.',
          metric: '38% Lift in Team Ownership Metrics',
          breakdownText: 'Radical Authenticity: Eradicating executive imposter syndrome and cultivating unshakeable grounded presence.\nPsychological Safety Architectures: Structuring corporate rituals where candor is celebrated and risks are rewarded.\nVisionary Delegation: Empowering middle management with high contextual autonomy and zero micromanagement.',
          image: '/images/hero_showcase/founder_hero_keynote_hires.jpg'
        },
        {
          tag: 'Thriving Amid Disruption',
          title: 'Adaptability',
          teaser: 'Rewiring corporate patterns to rapidly unlearn obsolete models without cognitive friction.',
          desc: 'The capacity to rapidly unlearn obsolete organizational patterns without triggering amygdala panic.',
          metric: '45% Faster Strategic Pivots',
          breakdownText: 'Neuroplastic Decision Frames: Rewiring mental models to view disruption as an iterative laboratory.\nCross-Functional Speed: Eliminating bureaucratic bottlenecks through rapid stand-ups and decoupled sprint teams.\nAnti-Fragility Training: Designing systems that actually gain strength from volatile market fluctuations.',
          image: '/images/hero_showcase/manny_big_bold_brave.jpg'
        },
        {
          tag: 'Grit Without Burnout',
          title: 'Resilience',
          teaser: 'Developing sustainable somatic regulation and cognitive reframing under peak pressure.',
          desc: 'Developing sustainable endurance that enables executives to withstand peak stress while maintaining calm clarity.',
          metric: '42% Reduction in Executive Burnout',
          breakdownText: 'Somatic Regulation: Utilizing controlled breathwork and HRV pacing to instantly mute acute cortisol spikes.\nCognitive Reframing: Turning setbacks from existential threats into tactical operational puzzles.\nStrategic Downtime: Implementing institutional rest and detachment protocols that supercharge creative throughput.',
          image: '/images/why-hqx-man-think.jpg'
        },
        {
          tag: 'Systematizing Daily Excellence',
          title: 'Discipline',
          teaser: 'Replacing erratic motivation with automatic high-leverage focus rituals.',
          desc: 'Replacing erratic motivational bursts with seamless, automatic micro-habits that generate compound advantages.',
          metric: '3.2x Improvement in Sprint Completion',
          breakdownText: 'Habit Stacking Protocols: Anchoring high-leverage focus rituals onto established workday milestones.\nFriction Elimination: Removing micro-distractions and cognitive drains from high-stakes decision makers.\nContinuous Accountability: Transparent metric trackers and peer feedback pods that ensure execution.',
          image: '/images/hero_showcase/manny_absa_bank.jpg'
        },
        {
          tag: 'Fluid Collaboration Across Generations',
          title: 'Flexibility',
          teaser: 'Dissolving dogmatic silos to harmonize multigenerational executive talent.',
          desc: 'Dissolving dogmatic rigidity while upholding rigorous high-performance quality benchmarks.',
          metric: '29% Increase in Inter-Departmental Synergy',
          breakdownText: 'Generational Bridge-Building: Harmonizing baby boomer executive stewardship with Gen-Z innovation and purpose.\nDynamic Role Fluidity: Encouraging talent to rotate seamlessly into cross-domain emergency crisis pods.\nEmpathic Negotiation: Reaching win-win commercial and relational agreements with internal and external stakeholders.',
          image: '/images/hero_showcase/chapters_wellness_clean.jpg'
        }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 703,
    page_slug: 'eudaimonic-transformation',
    section_key: 'eudaimonic_quote_banner',
    section_label: 'Manny Anchan Editorial Quote Banner',
    title: 'Manny Anchan',
    subtitle: 'Happiness Samurai',
    body_text: 'Work so hard that you have room only for calm over chaos — discipline over distraction, purpose over pressure.',
    image_url: '/images/hero_showcase/manny_founder_podium.jpg',
    cta_label: '',
    cta_link: '',
    sort_order: 3,
    is_visible: true
  },
  {
    id: 704,
    page_slug: 'eudaimonic-transformation',
    section_key: 'transformation_matrix',
    section_label: 'Problem Identification & Strategic Interventions',
    title: 'Problem Identification',
    subtitle: '& Strategic Interventions',
    body_text: 'Synthesizing root stressors and deploying validated behavioral and psychological architectures across 4 core operational domains.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        {
          title: 'Physical & Mental Wellness',
          image: '/profile_assets/page_4_img_1_305.jpeg',
          problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
          tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
          problemsText: 'Lack of Mobility and desk-bound physical stagnation\nLack of recreational spaces and recovery zones in modern offices\nChallenges in habit formation & maintaining health routines\nEmotional unawareness & mood swings under deadline pressure\nBehaviour management and behavioural imbalances\nInadequate sleep & circadian rhythm disruption\nAcute work stress, chronic cortisol spikes, and executive burnout',
          solutionTitle: 'Validated HQX Architecture',
          interventionsText: 'Eating Right: Neuro-nutrition guidelines for sustained cognitive energy\nStress Management: Somatic down-regulation and vagal nerve activation\nRegulating Emotions: Mindful emotional awareness and affective labeling\nAnger Management: Conflict defusing protocols in high-stakes boards\nFitness & Daily Movement: Desk-side mobility resets every 45 minutes',
          protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
          ctaLabel: 'Solution',
          ctaLink: '/well-being-ethos'
        },
        {
          title: 'Career & Executive Direction',
          image: '/profile_assets/page_7_img_3_521.jpeg',
          problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
          tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
          problemsText: 'Lack of clarity regarding executive trajectory and next milestones\nFear of failure, catastrophic thinking, and risk aversion in leadership\nInability to make sound, grounded decisions under intense market pressure\nWeak work ethic, procrastination, and dopamine-distraction cycles\nUnrealistic professional expectations vs actual capability benchmarks\nMisalignment with management vision and organizational mission',
          solutionTitle: 'Validated HQX Architecture',
          interventionsText: 'Decision Making Frameworks: Inverting problems and second-order thinking\nSelf Direction & Focus: Deep work rituals and cognitive firewall architecture\nGoal Formulation: 90-day actionable OKRs tied to quarterly KPIs\nProblem Solving: Cross-functional post-mortems and root-cause mapping\nWork Ethics & Accountability: High-trust peer review mechanisms',
          protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
          ctaLabel: 'Solution',
          ctaLink: '/well-being-ethos'
        },
        {
          title: 'Relationships & Social Cohesion',
          image: '/profile_assets/page_6_img_1_419.jpeg',
          problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
          tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
          problemsText: 'Lack of meaningful connections and superficial workplace networks\nPreference for extreme isolation (Post-Covid psychological retreat)\nLack of shared social responsibility within organizations\nPeer comparison, toxic workplace envy, and status games\nSocietal expectations, unconscious biases, and cultural friction',
          solutionTitle: 'Validated HQX Architecture',
          interventionsText: 'Reflective practices that re-center communal trust\nAdvanced communication & active listening frameworks\nValues-driven collaborative leadership\nBuilding emotional intelligence (EQ) across cross-functional units',
          protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
          ctaLabel: 'Solution',
          ctaLink: '/well-being-ethos'
        },
        {
          title: 'Sense of Self & Purpose',
          image: '/profile_assets/page_8_img_3_618.jpeg',
          problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
          tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
          problemsText: 'Fear of ignorance & imposter syndrome in fast-moving industries\nLack of self-awareness, identity crisis, and blurred life vision\nTrapped in societal validation loops over authentic fulfillment',
          solutionTitle: 'Validated HQX Architecture',
          interventionsText: 'Self SWOT Analysis: Objective auditing of strengths and blindspots\nPurpose Setting via IKIGAI: Merging passion, mission, vocation, and profession\nMindful Leadership Foundations for grounded executive presence\nCompound Habit Building & Journaling for continuous self-evolution\nAligning Individual Soul Goals vs. Superficial Societal Validation',
          protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
          ctaLabel: 'Solution',
          ctaLink: '/well-being-ethos'
        }
      ]
    },
    sort_order: 4,
    is_visible: true
  },
  {
    id: 801,
    page_slug: 'well-being-ethos',
    section_key: 'wellbeing_hero_stats',
    section_label: 'Hero Docked Stats Strip',
    title: 'Hero Bottom Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '+34%', title: 'Strategic Clarity' },
        { value: '-42%', title: 'Burnout Reduction' },
        { value: '+28%', title: 'Cross-Functional Synergy' },
        { value: '365 Days', title: 'Continuous Stewardship' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 802,
    page_slug: 'well-being-ethos',
    section_key: 'ethos_pillars',
    section_label: 'The 5 Well-Being Pillars',
    title: 'The 5 Well-Being',
    subtitle: 'Pillars',
    body_text: 'Employee well-being acknowledges the deep interrelation between various facets of an individual’s life within and beyond a corporate setting.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { tag: 'Cognitive Poise, Clarity & Attentional Architecture', title: 'Mental Well-Being', desc: 'Fostering deep mental tranquility and attentional hygiene. In an attention-scarce economy, mental well-being ensures executives maintain clear decision-making capacity and cognitive stamina without overwhelm.', metric: '+34% increase in strategic clarity', practicesText: '90-Minute Ultradian Deep Work rhythms without distraction\nCognitive detox and contextual communication hygiene\nMindful closure rituals to eliminate intrusive workday anxiety before sleep' },
        { tag: 'Affective Self-Regulation & Grounded Poise', title: 'Emotional Well-Being', desc: 'Leaders project their emotional weather onto the entire enterprise. Mastering affective self-regulation neutralizes panic cascades during high-stakes volatility and constructs psychological safety.', metric: '-42% drop in leadership burnout', practicesText: 'Real-time somatic emotional labelling and nervous system calming\nRadical psychological safety protocols in team post-mortems\nConstructive feedback architecture that preserves core self-worth' },
        { tag: 'Belonging, Camaraderie & Trust Networks', title: 'Social Well-Being', desc: 'Solitary achievements are fragile. High-performing cultures cultivate genuine camaraderie where team members support each other’s blindspots without corporate politics.', metric: '+28% faster cross-functional synergy', practicesText: 'Non-transactional connection circles that break departmental silos\nCross-generational bridge-building and empathetic listening\nShared celebratory milestones transcending individual KPIs' },
        { tag: 'Circadian Pacing, Mobility & Neuro-Nutrition', title: 'Physical Well-Being', desc: 'The brain is a biological organ. Executive decisions made under chronic sleep debt and metabolic crashes are quantitatively impaired. Physical vitality forms the bedrock of all organizational output.', metric: '-31% reduction in unplanned absenteeism', practicesText: 'Circadian light exposure and restorative sleep hygiene protocols\nDesk-side micro-mobility resets every 45 minutes to restore blood flow\nNeuro-nutrition guidelines to eliminate afternoon cognitive drops' },
        { tag: 'Financial Literacy, Stewardship & Freedom', title: 'Financial Well-Being', desc: 'Financial anxiety is a silent productivity assassin across all corporate income tiers. True financial well-being is the freedom from scarcity terror and alignment with long-term legacy.', metric: '+45% higher retention of high-potential talent', practicesText: 'Comprehensive corporate financial literacy and equity workshops\nDemystifying wealth psychology and strategic money management\nAligning financial goals with intrinsic purpose and family legacy' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 803,
    page_slug: 'well-being-ethos',
    section_key: 'engagement_outcomes',
    section_label: 'Engagement Outcomes Strip',
    title: 'Engagement Outcomes',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'FOCUS ON ENGAGEMENT', desc: 'Keeps interest alive, promotes voluntary participation, and sparks lasting executive commitment.' },
        { title: 'STRATEGIES THAT DRIVE IMPACT', desc: 'Boosts productivity, sharpens memory retention, improves understanding, and builds speaker confidence.' },
        { title: 'SYNERGY & STRONG CULTURE', desc: 'Fosters camaraderie, increases collaboration across silos, and strengthens high-trust culture.' }
      ]
    },
    sort_order: 3,
    is_visible: true
  },
  {
    id: 804,
    page_slug: 'well-being-ethos',
    section_key: 'key_themes_showcase',
    section_label: 'The 12 Key Themes of Well-Being',
    title: 'The 12 Key Themes',
    subtitle: 'of Well-Being',
    body_text: 'The foundational modules deployed across our corporate workshops, keynotes, and digital micro-courses.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Ikigai & Personal Mastery', desc: 'Aligning passion, mission, vocation, and profession into daily executive clarity.', image: '/profile_assets/page_8_img_3_618.jpeg' },
        { title: 'Financial Well-Being & Abundance', desc: 'Dismantling scarcity anxiety and cultivating intentional wealth stewardship.', image: '/profile_assets/page_8_img_2_610.jpeg' },
        { title: 'Stress & Burnout Eradication', desc: 'Somatic regulation and vagal recovery protocols for high-stakes leaders.', image: '/profile_assets/page_8_img_6_642.jpeg' },
        { title: 'Physical Vitality & Longevity', desc: 'Circadian rhythm alignment, mobility, and sustainable executive energy.', image: '/profile_assets/page_8_img_5_634.jpeg' },
        { title: 'Authentic Conscious Leadership', desc: 'Leading with moral clarity, psychological safety, and grounded presence.', image: '/profile_assets/page_8_img_4_626.jpeg' },
        { title: 'Core Values & Ethical Integrity', desc: 'Anchoring organizational decisions in enduring eudaimonic principles.', image: '/profile_assets/page_9_img_5_708.jpeg' },
        { title: 'Work-Life Harmony', desc: 'Beyond compartmentalization toward integrated, fulfilling life rhythms.', image: '/images/hero_showcase/happy_wellbeing.jpg' },
        { title: 'Mindfulness & Attentional Hygiene', desc: 'Reclaiming deep focus in an era of relentless digital fragmentation.', image: '/profile_assets/page_9_img_2_684.jpeg' },
        { title: 'Psychology of Wealth', desc: 'Rewiring subconscious money scripts for clarity and legacy.', image: '/profile_assets/page_9_img_4_700.jpeg' },
        { title: 'Compound Habit Architecture', desc: '100-day neuroplastic micro-habits that build lasting behavioral change.', image: '/profile_assets/page_9_img_6_717.jpeg' },
        { title: 'Emotional Resilience & Healing', desc: 'Affective labeling and constructive emotional processing under pressure.', image: '/profile_assets/page_9_img_3_692.jpeg' },
        { title: 'Neuro-Nutrition & Brain Fuel', desc: 'Metabolic habits that stabilize mood, cognition, and afternoon stamina.', image: '/profile_assets/page_8_img_1_602.jpeg' }
      ]
    },
    sort_order: 4,
    is_visible: true
  },
  {
    id: 805,
    page_slug: 'well-being-ethos',
    section_key: 'ethos_roi',
    section_label: 'Why Strategic Investment in Well-Being?',
    title: 'Why Strategic Investment',
    subtitle: 'in Well-Being?',
    body_text: 'Hands-on. Immersive. Experiential. Disciplined. Investment in employee well-being is not an expense—it is a measurable strategic driver of corporate durability.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: WELLBEING_INVESTMENT_PILLARS.map((p, idx) => {
        const telemetryDefaults = [
          { bigStat: '365 Days', kpi1Label: 'Intrinsic Alignment', kpi1Sub: 'Personal values translated into daily corporate execution metrics.', kpi1Val: '+38%', kpi2Label: 'Value Adoption Rate', kpi2Sub: 'Sustained cultural buy-in benchmark across executive cohorts.', kpi2Val: '92%' },
          { bigStat: '3.2× ROI', kpi1Label: 'Productivity Lift', kpi1Sub: 'Deep-work cognitive output increase across participating teams.', kpi1Val: '109%', kpi2Label: 'Sprint Completion', kpi2Sub: 'Measured delivery consistency across global leadership sprints.', kpi2Val: '97%' },
          { bigStat: '16 States', kpi1Label: 'Talent Retention Lift', kpi1Sub: 'Increase in retention across high-potential leadership tiers.', kpi1Val: '+45%', kpi2Label: 'Burnout Reduction', kpi2Sub: 'Measurable drop in chronic executive stress biomarkers.', kpi2Val: '-42%' },
          { bigStat: '9 Nations', kpi1Label: 'Engagement Lift', kpi1Sub: 'Voluntary, enthusiastic participation across enterprise offsites.', kpi1Val: '+64%', kpi2Label: 'Team Synergy', kpi2Sub: 'Faster cross-functional alignment and psychological safety.', kpi2Val: '+28%' }
        ];
        return { title: p.title, desc: p.desc, ...(telemetryDefaults[idx] || telemetryDefaults[0]) };
      })
    },
    sort_order: 5,
    is_visible: true
  },
  {
    id: 901,
    page_slug: 'leadership-deep-dive',
    section_key: 'ldd_hero_stats',
    section_label: 'Hero Docked Stats Strip',
    title: 'Hero Bottom Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '25+', title: 'Years Boardroom Leadership' },
        { value: '40+', title: 'Corporate Conclaves' },
        { value: '09', title: 'Global Nations Impacted' },
        { value: '98%', title: 'Verified Executive CSAT' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 902,
    page_slug: 'leadership-deep-dive',
    section_key: 'ldd_benefits',
    section_label: 'Key Benefits of Leadership Deep Dive',
    title: 'Key Benefits of',
    subtitle: 'Leadership Deep Dive',
    body_text: 'Equipping corporate decision-makers with the psychological and strategic tools to excel under intense scrutiny.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { iconKey: 'strategic-chess', title: 'Strategic Thinking', desc: 'Prioritize and strategize effectively through structured foresight and clarity.' },
        { iconKey: 'resilience-shield', title: 'Resilience Development', desc: 'Develop psychological and biological resilience to bounce back swiftly from market challenges.' },
        { iconKey: 'focus-bullseye', title: 'Deep Focus & Concentration', desc: 'Enhance concentration, eliminate executive distraction, and command uninterrupted deep focus.' },
        { iconKey: 'purpose-compass', title: 'Powering Purpose', desc: 'Align executive decisions and organizational mandates directly with enduring authentic purpose.' },
        { iconKey: 'growth-balance', title: 'Balanced Growth Mindset', desc: 'Foster a balanced growth mindset for holistic development and sustainable high performance.' },
        { iconKey: 'disruptive-gears', title: 'Disruptive & Hands-on', desc: 'Directly conducted by Manny Anchan with advisory faculty mentors to align personal mastery with enterprise goals.' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 903,
    page_slug: 'leadership-deep-dive',
    section_key: 'ldd_snapshot',
    section_label: 'Immersion Snapshot Bar',
    title: 'Immersion Snapshot',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { iconKey: 'Calendar', title: 'Format & Duration', desc: '2 - 3 Full Days (Residential / Offsite)' },
        { iconKey: 'Users', title: 'Target Cohort', desc: '15 to 60 Senior CXOs & Board Members' },
        { iconKey: 'MapPin', title: 'Locations Delivered', desc: 'Domestic (Goa, Lonavala) & Global (Tanzania, Mauritius)' }
      ]
    },
    sort_order: 3,
    is_visible: true
  },
  {
    id: 904,
    page_slug: 'leadership-deep-dive',
    section_key: 'immersion_roster',
    section_label: 'Recent Leadership Immersion Client Roster',
    title: 'Recent Leadership',
    subtitle: 'Immersion Client Roster',
    body_text: 'Click any engagement tab to inspect executive offsites, leadership conclaves, and transformation retreats across the globe.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Ageas Federal Insurance', location: 'Mumbai', desc: 'Executive purpose, cognitive resilience, and boardroom alignment offsite tailored for senior insurance leadership.', image: '/images/hero_showcase/manny_ageas_keynote_stage.jpg' },
        { title: 'Cipla', location: 'Goa', desc: 'Senior leadership alignment and biological vitality immersion driving cross-functional synergy.', image: '/images/hero_showcase/manny_founder_podium.jpg' },
        { title: 'Amal Embroidery', location: 'Lonavala', desc: 'Strategic thinking and stress-mastery culture retreat fostering cohesive operational leadership.', image: '/images/hero_showcase/manny_roundtable_engagement.jpg' },
        { title: 'Amana Bank', location: 'Tanzania', desc: 'International banking executive transformation integrating eudaimonic performance and ethical stewardship.', image: '/images/hero_showcase/manny_amana_keynote.jpg' },
        { title: 'Absa Bank', location: 'Mauritius', desc: 'Multi-regional private banking stewardship workshop exploring wealth psychology and advisor poise.', image: '/images/hero_showcase/manny_absa_bank.jpg' },
        { title: 'TATA Motors', location: 'Pune', desc: 'Engineering & executive leadership immersion cultivating deep focus, stamina, and high-trust execution.', image: '/images/hero_showcase/manny_vitality_mic.jpg' }
      ]
    },
    sort_order: 4,
    is_visible: true
  },
  {
    id: 905,
    page_slug: 'leadership-deep-dive',
    section_key: 'deep_dive_faqs',
    section_label: 'Frequently Asked Questions',
    title: 'Frequently Asked',
    subtitle: 'Questions',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'What is the ideal format and duration for a Leadership Deep Dive?', desc: 'The immersion runs across 2 to 3 full days in a residential or executive offsite setting, intentionally structured to remove senior decision-makers from operational noise into deep strategic reflection and experiential mastery.' },
        { title: 'Who is this program designed for and what is the cohort size?', desc: 'Leadership Deep Dive is tailored for cohorts of 15 to 60 senior CXOs, board members, and business unit leaders—maintaining an intimate environment for psychological safety and executive candor.' },
        { title: 'Who facilitates the Leadership Deep Dive sessions?', desc: 'Every immersion is personally conducted by HQX founder Manny Anchan alongside select multidisciplinary advisory faculty mentors, blending 25+ years of boardroom leadership with applied neuroscience and Japanese eudaimonia.' },
        { title: 'Can modules be customized around our organization’s current challenges?', desc: 'Yes. Each cohort begins with pre-immersion leadership alignment discovery so modules on strategic foresight, resilience under market volatility, deep focus, and team synergy address your specific enterprise priorities.' },
        { title: 'Where can Leadership Deep Dive offsites be hosted?', desc: 'We deliver immersions across domestic retreat hubs (including Goa, Lonavala, Mumbai, and Pune) as well as international executive destinations such as Tanzania and Mauritius.' },
        { title: 'How do we schedule a Leadership Deep Dive for our executive team?', desc: 'Reach out via our Contact page to share your target dates, cohort size, and strategic objectives. Our executive coordinator responds within 4 business hours with custom immersion proposals.' }
      ]
    },
    sort_order: 5,
    is_visible: true
  },
  {
    id: 1001,
    page_slug: 'engaging-workshops',
    section_key: 'workshops_hero_stats',
    section_label: 'Hero Docked Stats Strip',
    title: 'Hero Bottom Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '08', title: 'Interactive Corporate Masterclasses' },
        { value: 'HALF & FULL', title: 'Day Live Formats' },
        { value: '12+', title: 'Champions & CXO Mentors' },
        { value: 'LIVE', title: 'Actionable Toolkits' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 1002,
    page_slug: 'engaging-workshops',
    section_key: 'workshops_catalog',
    section_label: 'Interactive Corporate Workshop Catalog',
    title: 'Interactive Corporate',
    subtitle: 'Workshop Catalog',
    body_text: 'Led directly by world champions, C-suite veterans, and licensed well-being practitioners from the HQX advisory faculty.',
    image_url: '',
    cta_label: 'Inquire Workshop',
    cta_link: '/contact',
    extra_json: {
      items: [
        { title: 'Strategic Thinking & Performance Optimization', duration: 'Full Day (6 Hours)', target: 'Managers, Directors & Business Heads', desc: 'Enhance professional capabilities, eliminate execution bottlenecks, and align operational priorities with strategic long-term vision.', expertName: 'Ajay Srinivasan', expertRole: 'Seasoned Business Leader & Scale Strategist', image: '/team/ajay-srinivasan.webp' },
        { title: 'Mindfulness, Self-Compassion & Stress Resilience', duration: 'Half Day (3.5 Hours)', target: 'High-Stress Corporate Teams & Fast-Growth Pods', desc: 'Autonomic nervous system regulation, vagal tone activation, mindfulness techniques, and clinical burnout prevention.', expertName: 'Carolin Nytra', expertRole: 'Olympic Hurdler & Holistic Well-Being Advocate', image: '/team/carolin-nytra.webp' },
        { title: 'Grit, Composure & Championship Team Dynamics', duration: 'Half Day or Full Day', target: 'Sales Teams, Operations & Project Leads', desc: 'Lessons from international sports podiums on bouncing back from immediate setbacks, maintaining composure, and clutch execution.', expertName: 'Rupinder Singh', expertRole: 'Olympic Field Hockey Star & Gold Medalist', image: '/team/rupinder-singh.webp' },
        { title: 'Conscious Parenting & Work-Life Harmony', duration: 'Half Day (3 Hours)', target: 'Working Parents & Diversity Employee Resource Groups', desc: 'Navigating executive pressure while showing up emotionally grounded for modern children without guilt or generational friction.', expertName: 'Soha Ali Khan', expertRole: 'Author & Modern Parenting Mentor', image: '/team/soha-ali-khan.webp' },
        { title: 'Industrial Mindful Leadership & Personnel Care', duration: 'Full Day (6 Hours)', target: 'HR Leaders, Plant Managers & Division Heads', desc: 'Evidence-based frameworks from Warwick & Yale on cultivating psychological safety, labor harmony, and positive work culture.', expertName: 'Meera Chauhan', expertRole: 'Director at Tricolite | Warwick & Yale Fellow', image: '/team/meera-chauhan.webp' },
        { title: 'Corporate Movement, Posture & Energy Architecture', duration: 'Half Day (3 Hours)', target: 'All Corporate Employees & Desk-Bound Workers', desc: 'Fit Panda holistic movement routines, desk-side mobility drills, somatic resets, and metabolic energy sustainment.', expertName: 'Parvej Mantrri', expertRole: 'Fit Panda Founder & Celebrity Fitness Coach', image: '/team/parvej-mantrri.webp' },
        { title: 'Enterprise AI Governance & High-Trust Sales Leadership', duration: 'Half Day (3 Hours)', target: 'CXOs, Enterprise Sales Leaders & Governance Heads', desc: 'Graph-native AI clarity, financial leakage prevention, and 25+ years of enterprise leadership wisdom for building resilient high-trust teams.', expertName: 'Arjun Khanna', expertRole: 'Founder & CEO, IntegrityX.ai | 25+ Yrs Enterprise Leadership', image: '/team/arjun-khanna.jpg' },
        { title: 'Cognitive Reframing, Emotional Poise & Trauma-Informed Resilience', duration: 'Half Day (3.5 Hours)', target: 'Senior Executives, People Leaders & High-Stress Professional Teams', desc: 'Evidence-based cognitive restructuring, nervous system stabilization, emotional agility in high-stakes negotiations, and clinical strategies to dismantle systemic burnout.', expertName: 'Neha Dubey', expertRole: 'Psychotherapist | Alumna School of Psychotherapy, Regent’s College London | Worked at Guy’s Hospital and LACAP, London', image: '/team/neha-dubey.jpg' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 1003,
    page_slug: 'engaging-workshops',
    section_key: 'workshop_benefits',
    section_label: 'Core Workshop Benefits Strip',
    title: 'Core Workshop Benefits',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'PRODUCTIVITY FOCUSED', desc: 'Interactive sessions designed specifically to improve day-to-day productivity and eliminate operational drag.' },
        { title: 'HOLISTIC WELL-BEING TOOLKIT', desc: 'Focus areas include mindfulness, positive psychology, self-care, self-compassion, finding purpose, and stress management.' },
        { title: 'ACTIONABLE STRATEGIES', desc: 'Every participant leaves with a concrete personal toolkit and repeatable strategies for sustained overall well-being.' }
      ]
    },
    sort_order: 3,
    is_visible: true
  },
  {
    id: 10,
    page_slug: 'engaging-workshops',
    section_key: 'roundtable_immersion',
    section_label: 'Happiness Decoded Blueprint & Center Photo',
    title: 'Transform teams with applied eudaimonic science.',
    subtitle: 'Happiness Decoded Blueprint',
    body_text: 'Grounded in Manny Anchan’s Happiness Decoded & the HQ Functional Enhancement Model, every workshop turns small, intentional daily shifts into sustained workplace clarity and resilience.',
    image_url: '/images/hero_showcase/manny_roundtable_engagement.jpg',
    cta_label: 'Read Book Excerpt',
    cta_link: '/books',
    extra_json: {
      items: [
        { value: '250K+', title: 'Professionals' },
        { value: '25+ Yrs', title: 'Stewardship' },
        { value: '10', title: 'Core Levers' }
      ]
    },
    sort_order: 4,
    is_visible: true
  },
  {
    id: 1004,
    page_slug: 'engaging-workshops',
    section_key: 'workshop_bento_cards',
    section_label: 'Happiness Decoded Bento Cards',
    title: 'Authentic Dialogue & Gratitude Journals',
    subtitle: 'From “Happiness Decoded” • Ch. 1–10',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Mental Health & Emotions', desc: 'Embracing self-care, clear boundaries, and emotional regulation to navigate high-pressure roles with calm resilience.' },
        { title: 'Energy & Fitness', desc: 'Misogi-inspired renewal rituals, restful recovery, and movement habits that sustain vitality across demanding sprints.' },
        { title: 'Mindset & Daily Habits', desc: 'Kaizen micro-rituals, gratitude journaling, and steady adaptability turning intentional daily steps into excellence.' },
        { title: 'Work & Minimalism', desc: 'Balancing firm leadership with approachability, setting clear boundaries, and curating what truly adds value.' }
      ]
    },
    sort_order: 5,
    is_visible: true
  },
  {
    id: 1101,
    page_slug: 'keynotes',
    section_key: 'keynotes_hero_stats',
    section_label: 'Hero Docked Stats Strip',
    title: 'Hero Bottom Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '04', title: 'Signature Keynote Frameworks' },
        { value: '9 NATIONS', title: '& 16 Indian States' },
        { value: '100,000+', title: 'Leaders & Executives Inspired' },
        { value: '4x TEDx', title: 'Speaker & Friday Talks' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 11,
    page_slug: 'keynotes',
    section_key: 'friday_talks',
    section_label: 'Friday Talks Spotlight & Stage Photo',
    title: 'Friday Talks',
    subtitle: 'Catalyzing Workplace Vitality',
    body_text: 'Friday talks are an essential tool for promoting employee engagement, open communication, and holistic well-being in the workplace.',
    image_url: '/images/hero_showcase/manny_ikigai_grand_stage.jpg',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Improve Operational Efficiency', desc: 'Streamline cross-functional execution by replacing chronic cognitive fatigue with structured energy management and clarity.' },
        { title: 'Improve Team Cohesion', desc: 'Break departmental silos through shared townhall dialogue, candid storytelling, and collective purpose alignment.' },
        { title: 'Improving Productivity', desc: 'Deliver actionable neuroscience micro-habits that elevate daily focus, flow states, and sustainable output.' },
        { title: 'Open Executive Communication', desc: 'Create a transparent end-of-week forum where leadership vision connects directly with frontline realities.' },
        { title: 'Holistic Emotional Resilience', desc: 'Equip teams with practical frameworks to navigate market volatility and workplace pressure with calm composure.' },
        { title: 'High-Restoration Weekends', desc: 'Help employees close the workweek intentionally so they return on Monday recharged, focused, and inspired.' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 1102,
    page_slug: 'keynotes',
    section_key: 'keynotes_quote_banner',
    section_label: 'Meet the Speaker Yellow Quote Banner',
    title: 'Manny Anchan',
    subtitle: '',
    body_text: 'Choose hard now for an easy life later — or choose easy now for a hard life later',
    image_url: '/images/hero_showcase/manny_founder_podium.jpg',
    cta_label: '',
    cta_link: '',
    sort_order: 3,
    is_visible: true
  },
  {
    id: 1103,
    page_slug: 'keynotes',
    section_key: 'keynote_tracks',
    section_label: 'Corporate Keynote Repertoire',
    title: 'Corporate Keynote',
    subtitle: 'Repertoire',
    body_text: 'High-impact corporate keynotes and interactive townhall sessions tailored for global conventions, board retreats, and enterprise leadership summits.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'The Happiness Maverick: The Science of High Performance', duration: '60 - 90 Minutes', audience: 'Global Townhalls, Annual Conventions, Leadership Summits', desc: 'Manny Anchan’s flagship corporate keynote unraveling how top Fortune 500 performers replace exhaustion with sustainable joy, purposeful clarity, and biological vitality.', image: '/images/keynotes/conf-1.jpg' },
        { title: 'Friday Talks: Fast-Paced Employee Engagement', duration: '45 Minutes + Interactive Q&A', audience: 'Enterprise All-Hands, Friday Company Gatherings', desc: 'A vibrant, high-energy session delivering immediate neuroscience hacks on purpose alignment, team cohesion, and entering high-restoration weekends.', image: '/images/keynotes/conf-2.jpg' },
        { title: 'Psychology of Wealth: Beyond Financial Scarcity', duration: '60 Minutes', audience: 'Senior Executives, Family Offices, Corporate Bankers', desc: 'Decoding financial anxiety, cultivating abundance mindsets, and aligning material stewardship with enduring personal and enterprise legacy.', image: '/images/keynotes/conf-3.jpg' },
        { title: 'Grit, Grace & Governance: Leading When Things Break', duration: '60 Minutes', audience: 'Senior Executives, Board Retreats', desc: 'Lessons from 25 years at GE Capital, Barclays & ABN AMRO on managing volatility, investor scrutiny, and cross-cultural team panic with unshakeable calm.', image: '/images/keynotes/conf-4.jpg' }
      ]
    },
    sort_order: 4,
    is_visible: true
  },
  {
    id: 1104,
    page_slug: 'keynotes',
    section_key: 'engage_inspire_events',
    section_label: 'Engage & Inspire Spotlight Events',
    title: 'Engage & Inspire',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: 'INQUIRE ABOUT SIMILAR SESSION',
    cta_link: '/contact',
    extra_json: {
      items: [
        { city: 'Colombo, Sri Lanka', title: 'HNB Bank Senior Leadership Workshop', category: 'Executive Workshop', group: 'Townhall', desc: 'Full-day senior leadership workshop at HNB Bank & gifting Happiness Samurai – The 100 Days Journey to CEOs in Colombo.', image: '/images/linkedin/hnb-workshop.jpg' },
        { city: 'Colombo, Sri Lanka', title: 'Book & Medal Presentation — HNB PLC', category: 'Book Presentation', group: 'Literature', desc: 'Presenting Happiness Samurai – The 100 Days Journey book & medal to Damith Pallewatte, MD & CEO of Hatton National Bank PLC.', image: '/images/linkedin/hnb-ceo-book.jpg' },
        { city: 'Mumbai', title: 'RK Interiors — HOD Leadership Session', category: 'Transformation Program', group: 'Townhall', desc: '9-month transformation program session on Time Management, Priority Mastery, and Energy Leadership for Heads of Departments.', image: '/images/linkedin/rk-interiors.jpg' },
        { city: 'Gurugram', title: 'Policybazaar for Business (PBFB)', category: 'Corporate Workshop', group: 'Townhall', desc: 'Consultative Selling & AI workshop delivered in collaboration with HQx to accelerate enterprise clarity and execution.', image: '/images/linkedin/pbfb-workshop.jpg' },
        { city: 'Jaipur / Mumbai', title: 'AU Bank Retail Asset Team Awards', category: 'Keynote & Awards', group: 'TEDx', desc: 'Executive awards night keynote and reflections on Longevity, FEMPS, and the HQx 9H high-performance model.', image: '/images/linkedin/au-bank-awards.jpg' },
        { city: 'HQx Podcast • 2026', title: 'Podcast with Rachna Baruah', category: 'Broadcast Media', group: 'Media', desc: 'Autumn Season 2026 episode with Rachna Baruah (Founder, Madchatter | HBS Alum) on entrepreneurship, discipline, and women in leadership.', image: '/images/linkedin/podcast-rachna.jpg' },
        { city: 'HQx Podcast • Video', title: 'Podcast with Arjun Khanna', category: 'YouTube Broadcast', group: 'Media', desc: 'Exploring AI, productivity, habits, and the future of work with Arjun Khanna (Founder, Integrity AX) — "What if AI gave us our lives back?"', image: '/images/linkedin/podcast-arjun.jpg' },
        { city: 'Mumbai', title: 'HQx 2027 Strategy with Sasha Mirchandani', category: 'Executive Mentorship', group: 'TEDx', desc: 'Quarterly mentorship session with Sasha Mirchandani (Founder, Kae Capital) on Mental Wealth, high performance, and scaling HQx.', image: '/images/linkedin/kae-mentorship.jpg' },
        { city: 'HQx Community', title: 'Character Earns Respect', category: 'Leadership Talk', group: 'Literature', desc: '"Attraction gets attention, character earns respect" — keynote principles on self-respect, daily discipline, and durable habits.', image: '/images/linkedin/character-talk.jpg' },
        { city: 'HQx 2027 OS', title: 'Stepping Out of the Yellow Taxi', category: 'Keynote Framework', group: 'TEDx', desc: 'The HQx 2027 high-performance operating system: Eat the Frog, Power of 5, Choose Hard, Flow State, and Rule of 72.', image: '/images/linkedin/yellow-taxi.jpg' },
        { city: 'National Leadership Conclave', title: 'Ikigai & Peak Performance Grand Keynote', category: 'Grand Keynote', group: 'TEDx', desc: 'Manny Anchan addressing 1,200+ leaders and delegates on the timeless Japanese philosophy of Ikigai, cognitive energy, and sustainable peak vitality.', image: '/images/hero_showcase/manny_ikigai_grand_stage.jpg' },
        { city: 'Mumbai Boardroom', title: 'Executive Boardroom Immersion & Strategy', category: 'Boardroom Conclave', group: 'Townhall', desc: 'High-stakes C-suite cognitive resilience retreat guiding cross-industry executives in strategic poise, stress eradication, and collaborative execution.', image: '/images/hero_showcase/manny_boardroom_discussion.jpg' },
        { city: 'Bengaluru Tech Summit', title: 'High-Velocity Purpose & Cognitive Clarity', category: 'Leadership Masterclass', group: 'TEDx', desc: 'Delivering an intensive masterclass on mental wealth, emotional regulation under pressure, and architecting eudaimonic performance routines.', image: '/images/hero_showcase/manny_turtleneck_keynote.jpg' },
        { city: 'Goa Executive Retreat', title: 'Data Science & Biotech Leadership Immersion', category: 'Corporate Retreat', group: 'Townhall', desc: 'Mango Sciences multi-day corporate offsite focusing on team purpose alignment, psychological safety, and collective momentum.', image: '/images/hero_showcase/mango_sciences_retreat_stairs.jpg' },
        { city: 'Delhi NCR', title: 'Strategic Executive Roundtable & Advisory', category: 'Executive Session', group: 'Townhall', desc: 'Facilitating transformative executive dialogues on intentional leadership, burnout prevention, and modern enterprise stewardship.', image: '/images/hero_showcase/manny_executive_immersion_talk.jpg' }
      ]
    },
    sort_order: 5,
    is_visible: true
  },
  {
    id: 1200,
    page_slug: 'micro-courses',
    section_key: 'mc_hero_stats',
    section_label: 'Hero Docked Stats Strip (4)',
    title: 'Hero Docked Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: '05', title: 'Mini Masteries' },
        { value: '100 DAYS', title: 'Self-Paced Transformation' },
        { value: '10 MINS/DAY', title: 'Habit Micro-Learning' },
        { value: '9,490+', title: 'Active Learners' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 1201,
    page_slug: 'micro-courses',
    section_key: 'curriculum_overview',
    section_label: 'Course Architecture & Navigation Tabs',
    title: 'Course Architecture',
    subtitle: 'Hands-on. Experiential. Disciplined.',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { id: 'mini-masteries', title: 'Mini Masteries', iconKey: 'Target' },
        { id: 'biweekly-posts', title: 'Bi-Weekly Posts on Well-Being', iconKey: 'Zap' },
        { id: 'hq-assessment', title: 'HQ & Introspective Assessment', iconKey: 'Users' },
        { id: 'handouts-exercises', title: 'Handouts & Exercises', iconKey: 'Compass' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 12,
    page_slug: 'micro-courses',
    section_key: 'mini_masteries',
    section_label: '01 / Mini Masteries (5 Courses)',
    title: 'Mini Masteries',
    subtitle: 'Self-Paced 100-Day Behavioral Programs',
    body_text: 'Digital 100-day courses that can be done at your own pace and from anywhere. Each Mini Mastery combines daily micro-lessons, behavioral exercises, and habit reinforcement to drive lasting change.',
    image_url: '/images/courses/mini-masteries-bg.jpg',
    cta_label: 'Enroll Now',
    cta_link: '#courses-catalog',
    extra_json: {
      items: [
        {
          id: 'passion-quest',
          title: 'Passion Quest',
          duration: '100 Days',
          price: '₹4,999',
          badge: 'Bestseller',
          iconKey: 'Sparkles',
          desc: 'Explore and identify personal passions, guiding individuals towards a more fulfilling life aligned with their authentic interests. Systematically eliminate self-sabotaging friction and build daily creative flow.'
        },
        {
          id: 'finding-ikigai',
          title: 'Finding Your Ikigai',
          duration: '100 Days',
          price: '₹4,999',
          badge: 'Flagship',
          iconKey: 'Compass',
          desc: 'Discover your purpose by integrating what you love, what you are good at, what the world needs, and what you can be paid for. Build a harmonized career and personal operating system.'
        },
        {
          id: 'purpose-deep-dive',
          title: 'Purpose Deep Dive',
          duration: '100 Days',
          price: '₹4,999',
          badge: 'Executive',
          iconKey: 'Brain',
          desc: 'Delve deeply into personal purpose, providing clarity, direction, and understanding of core values for decision-making. Shift from frantic reactive survival to grounded executive intention.'
        },
        {
          id: 'happiness-in-money',
          title: 'Happiness in Money',
          duration: '100 Days',
          price: '₹4,999',
          badge: 'Popular',
          iconKey: 'Coins',
          desc: 'Learn the profound connection between money and well-being, fostering a healthier mindset towards finances for increased happiness, freedom from scarcity anxiety, and smart wealth stewardship.'
        },
        {
          id: 'habit-building-journaling',
          title: 'Habit Building (Power of Journaling)',
          duration: '100 Days',
          price: '₹4,999',
          badge: 'Habit Mastery',
          iconKey: 'BookMarked',
          desc: 'Establish positive habits through the transformative practice of journaling, promoting self-awareness and mindfulness in daily routines. Small daily micro-shifts compounding into massive life change.'
        }
      ]
    },
    sort_order: 3,
    is_visible: true
  },
  {
    id: 1202,
    page_slug: 'micro-courses',
    section_key: 'biweekly_posts',
    section_label: '02 / Bi-Weekly Posts on Well-Being',
    title: 'Bi-Weekly Posts on Well-Being',
    subtitle: 'Sustained Engagement Between Live Sessions',
    body_text: 'Digital bite-sized posts highlighting different aspects of well-being shared twice a week to motivate individuals in the long run.',
    image_url: '/images/linkedin/character-talk.jpg',
    cta_label: 'Key Benefits: Maintains continuous well-being momentum across distributed teams with quick, memorable insights and gentle behavioral nudges.',
    cta_link: '/contact',
    sort_order: 4,
    is_visible: true
  },
  {
    id: 1203,
    page_slug: 'micro-courses',
    section_key: 'hq_assessment',
    section_label: '03 / HQ & Introspective Assessment',
    title: 'HQ & Introspective Assessment',
    subtitle: 'Reflective Exercises for Self-Awareness',
    body_text: 'Guided introspective assessments designed to help individuals establish a starting baseline across mind, purpose, emotion, and resilience before launching their 100-day journey.',
    image_url: '/profile_assets/page_18_img_1_1231.jpeg',
    cta_label: 'Take HQ Assessment',
    cta_link: '/contact',
    extra_json: {
      items: [
        { title: 'Baseline Measurement', desc: 'Quantify your starting emotional poise, stress resilience, and daily fulfillment score.', iconKey: 'Target' },
        { title: 'Blind-Spot Clarity', desc: 'Uncover hidden cognitive friction and energy drains impacting executive output.', iconKey: 'Brain' },
        { title: 'Personalized Roadmap', desc: 'Receive a calibrated 100-day sequence tailored to your immediate growth priorities.', iconKey: 'Compass' }
      ]
    },
    sort_order: 5,
    is_visible: true
  },
  {
    id: 1204,
    page_slug: 'micro-courses',
    section_key: 'handouts_exercises',
    section_label: '04 / Handouts & Exercises',
    title: 'Handouts & Exercises',
    subtitle: 'Tactical Workbooks & Habit Trackers',
    body_text: 'Downloadable worksheets, reflection matrices, and daily habit scorecards designed to convert insight into measurable physical and cognitive action.',
    image_url: '/images/linkedin/hnb-ceo-book.jpg',
    cta_label: 'Request Enterprise Pack',
    cta_link: '/contact',
    extra_json: {
      items: [
        { title: 'Structured Reflection Sheets', desc: 'Daily 10-minute guided prompts to anchor gratitude, clarity, and priority focus.', iconKey: 'BookOpen' },
        { title: '100-Day Habit Scorecards', desc: 'Visual streak trackers that sustain behavioral momentum across quarters.', iconKey: 'CheckCircle2' },
        { title: 'Team Accountability Guides', desc: 'Peer reflection frameworks for cohorts, managers, and leadership pods.', iconKey: 'Users' }
      ]
    },
    sort_order: 6,
    is_visible: true
  },
  {
    id: 1300,
    page_slug: 'happyu-app',
    section_key: 'happyu_hero_stats',
    section_label: 'Hero Docked Stats Strip (3)',
    title: 'HappyU Hero Stats',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: 'iOS & Android', title: 'Native Mobile & Tablet' },
        { value: '50,000+', title: 'Active Practitioners' },
        { value: '5 Mins/Day', title: 'Micro-Habit Protocol' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 1301,
    page_slug: 'happyu-app',
    section_key: 'app_features',
    section_label: 'Features Included & Key Advantages (6)',
    title: 'Features Included &',
    subtitle: 'Key Advantages',
    body_text: 'Every capability inside HappyU is engineered for effortless 5-minute daily adherence and measurable organizational impact.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        {
          title: 'Guided Meditation & Breathwork Library',
          desc: '3-min desk resets, deep focus soundscapes, box-breathing timers, and sleep recovery sessions. Enables employees to reset autonomic nervous system stress in under 180 seconds.',
          iconKey: 'Headphones'
        },
        {
          title: 'Structured Gratitude & Reflection Journal',
          desc: 'Daily prompted micro-journaling, voice-to-text notes, private encrypted log, and weekly digests. Trains the brain to scan for progress and psychological safety.',
          iconKey: 'BookMarked'
        },
        {
          title: 'Real-Time Mood & Energy Pulse Tracker',
          desc: 'One-tap emotional weather check-ins, 7-day & 30-day vitality trends, and personalized recovery recommendations to spot burnout early.',
          iconKey: 'Activity'
        },
        {
          title: 'Curated Daily Affirmations & Stoic Prompts',
          desc: 'Morning executive mindset primers, purposeful leadership quotes, and customizable notification schedules anchoring daily execution in clarity.',
          iconKey: 'Sparkles'
        },
        {
          title: '100-Day Ikigai & Micro-Habit Pathways',
          desc: 'Step-by-step habit streaks across the 5 HQX Well-Being Pillars (Physical, Mental, Career, Social, Financial) turning insights into measurable retention.',
          iconKey: 'Compass'
        },
        {
          title: 'Enterprise Wellness Pulse & Privacy-First Insights',
          desc: 'Anonymized organizational vitality index, department engagement heatmaps, and zero individual data exposure for actionable HR & CXO ROI metrics.',
          iconKey: 'TrendingUp'
        }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 1302,
    page_slug: 'happyu-app',
    section_key: 'app_benefits',
    section_label: 'Key Benefits of Using HappyU (6)',
    title: 'Benefits of Using',
    subtitle: 'the HappyU App',
    body_text: 'Hover or tap any module below to morph it into a draggable 3D HappyU mobile view and explore each daily benefit.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Well-Being Enhancement', desc: 'Systematically boosts everyday happiness, emotional regulation, and cognitive stamina through 5-minute daily rituals.', iconKey: 'heart' },
        { title: 'Reduced Stress & Burnout', desc: 'Down-regulates cortisol and workplace anxiety using science-backed breathwork, somatic resets, and guided stillness.', iconKey: 'lotus' },
        { title: 'Sustained Focus & Clarity', desc: 'Replaces decision fatigue and mental clutter with intentional morning priming and structured end-of-day decompression.', iconKey: 'lens' },
        { title: 'Proactive Mental Health Support', desc: 'Provides immediate, stigma-free access to self-guided mental wellness tools, emotional check-ins, and expert audio protocols.', iconKey: 'shield' },
        { title: 'Positive Habit Architecture', desc: 'Builds durable neural pathways for gratitude, optimism, and resilience via behavioral streaks and gentle micro-nudges.', iconKey: 'pillars' },
        { title: 'Inspiring Community Connection', desc: 'Connects professionals and teams with a supportive global network practicing eudaimonic well-being together.', iconKey: 'constellation' }
      ]
    },
    sort_order: 3,
    is_visible: true
  },
  {
    id: 1303,
    page_slug: 'happyu-app',
    section_key: 'app_download_cta',
    section_label: 'Bottom Download & Enterprise Banner',
    title: 'Download HappyU or',
    subtitle: 'Deploy Across Your Enterprise',
    body_text: 'Start your personal 5-minute daily practice on iOS or Android, or equip your entire workforce with private-first corporate licenses and pulse analytics.',
    image_url: '',
    cta_label: 'Request Enterprise Demo',
    cta_link: '/contact',
    sort_order: 4,
    is_visible: true
  },
  {
    id: 14,
    page_slug: 'team',
    section_key: 'faculty_intro',
    section_label: 'The Experts Behind Your Care & Modal CTA',
    title: 'The Experts',
    subtitle: 'Behind Your Care',
    body_text: 'Our team combines clinical expertise with genuine compassion to deliver personalized care tailored to your unique needs.',
    image_url: '',
    cta_label: 'Request Advisory Session',
    cta_link: '/contact',
    sort_order: 1,
    is_visible: true
  },
  {
    id: 15,
    page_slug: 'podcast',
    section_key: 'podcast_spotlight',
    section_label: 'HQX Podcast & Executive Dialogues Hub',
    title: 'HQX Podcast',
    subtitle: '& Executive Dialogues',
    body_text: 'Watch and listen to candid dialogues with global leaders, Olympians, clinicians, and change-makers.',
    image_url: '/images/hero_showcase/manny_tedx_katra_stage.jpg',
    cta_label: 'Listen on Spotify',
    cta_link: 'https://open.spotify.com/artist/5xj8kbYV5WOiXe7lF9Dr1g',
    sort_order: 1,
    is_visible: true
  },
  {
    id: 1501,
    page_slug: 'podcast',
    section_key: 'print_media',
    section_label: 'Print Media & Editorial Coverage',
    title: 'Print Media &',
    subtitle: 'Editorial Coverage',
    body_text: 'Global press recognition profiling Manny Anchan’s leadership architecture, corporate well-being movement, and bestselling publications.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { publication: 'Mid-Day', title: 'Mid-Day Article', desc: "Manny Anchan, best selling author unveils his new book Happiness Samurai featuring Bollywood Superstar John Abraham's beautiful and heartfelt candid foreword.", image: '/images/celebrity/john_abraham_manny_book_color.jpg' },
        { publication: 'Influencive', title: 'Influencive Article', desc: 'Manny Anchan the author, entrepreneur and TEDx speaker from India who is inspiring impressionable minds with his recent TEDx talk, known as the Happiness Maverick of India.', image: '/images/hero_showcase/manny_tedx_navrachana.jpg' },
        { publication: 'Fox Interviewer', title: 'Fox Interviewer Article', desc: "Profiling Manny Anchan's global corporate leadership methodology and international well-being roadmaps.", image: '/images/hero_showcase/manny_ageas_keynote_stage.jpg' },
        { publication: 'Net News Ledger', title: 'Net News Ledger Article', desc: 'Global perspective on purpose-driven leadership and eudaimonic transformation.', image: '/images/hero_showcase/manny_amana_keynote.jpg' },
        { publication: 'US Times Now', title: 'US Times Now Article', desc: 'Best selling author and Happiness Maverick Manny Anchan speaking at TEDx about his journey.', image: '/images/hero_showcase/founder_hero_keynote_speaking.jpg' },
        { publication: 'PressReader', title: 'PressReader Global Feature', desc: 'Feature on enterprise employee engagement, mental health, and functional well-being across Asia.', image: '/images/hero_showcase/manny_roundtable_engagement.jpg' },
        { publication: 'News Track Live', title: 'News Track Live Article', desc: 'In-depth coverage of the 100-day Ikigai program and nationwide wellness footprint.', image: '/images/linkedin/au-bank-awards.jpg' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 1600,
    page_slug: 'books',
    section_key: 'books_roadmap',
    section_label: 'The Authorship Roadmap Header',
    title: 'The Authorship',
    subtitle: 'Roadmap',
    body_text: 'Explore Manny Anchan’s published frameworks—tactical blueprints bridging ancient eastern philosophy, neuroscience, and modern corporate stewardship.',
    image_url: '',
    cta_label: '',
    cta_link: '',
    sort_order: 1,
    is_visible: true
  },
  {
    id: 16,
    page_slug: 'books',
    section_key: 'author_spotlight',
    section_label: 'Author Spotlight & Collector Edition',
    title: 'Gifting Eudaimonic Clarity',
    subtitle: 'to Global Leaders & Cohorts',
    body_text: 'Manny Anchan’s publications serve as tactical executive companions distributed across Fortune 500 boardrooms, banking conglomerates, and elite leadership offsites worldwide.',
    image_url: '/images/hero_showcase/manny_happiness_decoded_book.jpg',
    cta_label: 'Inquire for Executive Copies',
    cta_link: '/contact',
    extra_json: {
      items: [
        { title: 'Bulk Corporate Orders', desc: 'Custom-branded editions for company townhalls, onboarding kits, and leadership summits.', iconKey: 'Building2' },
        { title: 'Signed Author Copies', desc: 'Collector editions inscribed by Manny Anchan for CXOs, board members, and keynotes.', iconKey: 'Award' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 1700,
    page_slug: 'contact',
    section_key: 'contact_hero_stats',
    section_label: 'Hero Docked Priority Desk Strip (4)',
    title: 'Priority Desk Strip',
    subtitle: '',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { value: 'PRIORITY DESK', title: '+91 93215 99988' },
        { value: 'EMAIL', title: 'talktous@happynessquotient.com' },
        { value: '24 HRS', title: 'Executive Response SLA' },
        { value: 'MUMBAI HQ', title: 'Global Operations' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 17,
    page_slug: 'contact',
    section_key: 'booking_intro',
    section_label: 'Contact Details, Channels & Booking Form',
    title: "Let's Transform Your Corporate Culture",
    subtitle: 'Executive Booking Form',
    body_text: 'Whether you are orchestrating an annual C-Suite retreat or a high-velocity workshop for 500 managers, our advisory team curates a tailored diagnostic and rollout plan.',
    image_url: '',
    cta_label: 'Initiate Intervention',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'HQX Global Headquarters', desc: 'Mumbai, Maharashtra — Operating Worldwide', iconKey: 'MapPin' },
        { title: '+91 93215 99988', desc: 'Executive Concierge & Keynote Booking Desk', iconKey: 'Phone' },
        { title: 'talktous@happynessquotient.com', desc: 'Corporate Transformations & Media Inquiries', iconKey: 'Mail' }
      ]
    },
    sort_order: 2,
    is_visible: true
  },
  {
    id: 1800,
    page_slug: 'global',
    section_key: 'partners_marquee',
    section_label: 'Trusted By Over 40+ Industry Titans Marquee',
    title: 'Trusted by Over 40+ Industry Titans',
    subtitle: 'Active across 16 Indian States & 9 Global Nations',
    body_text: '',
    image_url: '',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'TATA Motors' },
        { title: 'Barclays' },
        { title: 'HDFC Life' },
        { title: 'Cipla' },
        { title: 'Harvard Club' },
        { title: 'IndiGo Airlines' },
        { title: 'HDFC ERGO' },
        { title: 'Absa Bank' },
        { title: 'Ageas Federal' },
        { title: 'Burns & McDonnell' },
        { title: 'Shardul Amarchand' },
        { title: 'TATA Capital' },
        { title: 'Mahindra' },
        { title: 'Axis Bank' },
        { title: 'SBI Life' },
        { title: 'YES Bank' },
        { title: 'Aditya Birla' },
        { title: 'Reliance' }
      ]
    },
    sort_order: 1,
    is_visible: true
  },
  {
    id: 1801,
    page_slug: 'global',
    section_key: 'subscribe_banner',
    section_label: 'Subscribe on your favourite Platform Banner',
    title: 'Subscribe on your favourite Platform',
    subtitle: '',
    body_text: 'Tune into fortnightly executive dialogues on eudaimonic leadership, resilience, and purposeful living hosted by Manny Anchan.',
    image_url: '/images/podcast-mic-bg.jpg',
    cta_label: '',
    cta_link: '',
    extra_json: {
      items: [
        { title: 'Spotify', href: 'https://open.spotify.com/artist/5xj8kbYV5WOiXe7lF9Dr1g' },
        { title: 'YouTube', href: 'https://www.youtube.com/@happpinesssamurai1036' },
        { title: 'X (Twitter)', href: 'https://x.com/MannyAnchan' },
        { title: 'LinkedIn', href: 'https://www.linkedin.com/in/manojsanchan/' },
        { title: 'Instagram', href: 'https://www.instagram.com/happinesssamurai/' }
      ]
    },
    sort_order: 2,
    is_visible: true
  }
];

export const INITIAL_PAGE_ICONS = [
  { id: 1, page_slug: 'contact', item_key: 'phone', label: 'Direct Phone Icon', icon_type: 'lucide', icon_value: 'Phone', color: '#FFCC00' },
  { id: 2, page_slug: 'contact', item_key: 'email', label: 'Email Icon', icon_type: 'lucide', icon_value: 'Mail', color: '#FFCC00' },
  { id: 3, page_slug: 'contact', item_key: 'location', label: 'Location Pin Icon', icon_type: 'lucide', icon_value: 'MapPin', color: '#FFCC00' },
  { id: 4, page_slug: 'home', item_key: 'ikigai', label: 'Ikigai Pillar Icon', icon_type: 'lucide', icon_value: 'Compass', color: '#FFCC00' },
  { id: 5, page_slug: 'home', item_key: 'leadership', label: 'Leadership Icon', icon_type: 'lucide', icon_value: 'ShieldCheck', color: '#FFCC00' },
  { id: 6, page_slug: 'micro-courses', item_key: 'course_default', label: 'Micro Course Card Icon', icon_type: 'lucide', icon_value: 'Sparkles', color: '#FFCC00' }
];

export function DataProvider({ children }) {
  const [faculty, setFaculty] = useState(() => {
    try {
      localStorage.removeItem('hqx_faculty_v5');
      const saved = localStorage.getItem('hqx_faculty_v6');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some(f => f.id === 'f-neha' && f.title.includes('Regent’s College'))) {
          const existingIds = new Set(parsed.map((f) => f.id));
          const missing = INITIAL_FACULTY.filter((f) => !existingIds.has(f.id));
          return missing.length ? [...parsed, ...missing] : parsed;
        }
      }
    } catch (_) {}
    return INITIAL_FACULTY;
  });

  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('hqx_courses_v2');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('hqx_books_v6');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [podcasts, setPodcasts] = useState(() => {
    try {
      localStorage.removeItem('hqx_podcasts_v4');
      const saved = localStorage.getItem('hqx_podcasts_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some(p => p.youtubeId === 'gDlgkcZNI1k')) {
          return parsed;
        }
      }
    } catch (_) {}
    return INITIAL_PODCASTS;
  });

  const [engagements, setEngagements] = useState(() => {
    const saved = localStorage.getItem('hqx_engagements_v2');
    return saved ? JSON.parse(saved) : INITIAL_ENGAGEMENTS;
  });

  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('hqx_inquiries_v2');
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  });

  const [cmsRichText, setCmsRichText] = useState(() => {
    const saved = localStorage.getItem('hqx_richtext_v2');
    return saved ? JSON.parse(saved) : {
      bannerTagline: '"This Is How The Good Companies Find The Good Company"',
      heroHeadline: 'Manny Anchan',
      heroSubtext: '25 years in global management at GE Capital, HDFC Bank, ABN AMRO, Barclays, AUB, and FAB. Harvard & Columbia Business School alum. Researched Ikigai, Hygge, Lagom, Sisu, to Gross National Happiness.',
      quoteText: 'Those who feel better work better.',
      quoteSubtext: 'Employee well-being is a strategic, hands-on, immersive, and disciplined investment that enhances intrinsic motivation, increases productivity, and elevates retention.',
      fontSize: 'text-base',
      fontWeight: 'font-normal',
      fontColor: '#0A0A0A'
    };
  });

  const [siteSettings, setSiteSettings] = useState(() => {
    const saved = localStorage.getItem('hqx_site_settings_v1');
    return saved ? { ...INITIAL_SITE_SETTINGS, ...JSON.parse(saved) } : INITIAL_SITE_SETTINGS;
  });

  const [pageHeroes, setPageHeroes] = useState(() => {
    const saved = localStorage.getItem('hqx_page_heroes_v2');
    return saved ? { ...INITIAL_PAGE_HEROES, ...JSON.parse(saved) } : INITIAL_PAGE_HEROES;
  });

  const [pageContents, setPageContents] = useState(() => {
    const saved = localStorage.getItem('hqx_page_contents_v2');
    if (!saved) return INITIAL_PAGE_CONTENTS;
    const parsed = JSON.parse(saved);
    const merged = [...INITIAL_PAGE_CONTENTS];
    if (Array.isArray(parsed)) {
      parsed.forEach((item) => {
        const idx = merged.findIndex(
          (m) => m.page_slug === item.page_slug && m.section_key === item.section_key
        );
        if (idx >= 0) merged[idx] = { ...merged[idx], ...item };
        else merged.push(item);
      });
    }
    return merged;
  });

  const [pageIcons, setPageIcons] = useState(() => {
    const saved = localStorage.getItem('hqx_page_icons_v1');
    return saved ? JSON.parse(saved) : INITIAL_PAGE_ICONS;
  });

  const [mediaLibrary, setMediaLibrary] = useState([]);
  const [adminUser, setAdminUser] = useState(null);
  const [authToken, setAuthToken] = useState(() => getStoredToken());
  const [apiConnected, setApiConnected] = useState(false);

  // Bootstrap live CMS data from Hostinger PHP + MySQL API on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await cmsApi.bootstrap();
        if (!mounted || !data?.configured) return;
        setApiConnected(true);
        if (data.settings) setSiteSettings((prev) => ({ ...prev, ...data.settings }));
        if (data.heroes && Object.keys(data.heroes).length > 0) {
          setPageHeroes((prev) => ({ ...prev, ...data.heroes }));
        }
        if (Array.isArray(data.contents) && data.contents.length > 0) {
          setPageContents(() => {
            const merged = [...INITIAL_PAGE_CONTENTS];
            data.contents.forEach((dbSec) => {
              const idx = merged.findIndex(
                (m) => m.page_slug === dbSec.page_slug && m.section_key === dbSec.section_key
              );
              if (idx >= 0) merged[idx] = { ...merged[idx], ...dbSec };
              else merged.push(dbSec);
            });
            return merged;
          });
        }
        if (Array.isArray(data.icons) && data.icons.length > 0) {
          setPageIcons(data.icons);
        }
        if (data.collections) {
          if (data.collections.faculty?.length) setFaculty(data.collections.faculty);
          if (data.collections.courses?.length) setCourses(data.collections.courses);
          if (data.collections.books?.length) setBooks(data.collections.books);
          if (data.collections.podcasts?.length) setPodcasts(data.collections.podcasts);
          if (data.collections.engagements?.length) setEngagements(data.collections.engagements);
        }
      } catch {
        // Silently fall back to local defaults when DB is not yet configured
        if (mounted) setApiConnected(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  // Verify existing admin session token if present
  useEffect(() => {
    if (!authToken) {
      setAdminUser(null);
      return;
    }
    let mounted = true;
    cmsApi.me()
      .then((res) => {
        if (mounted && res?.user) setAdminUser(res.user);
      })
      .catch(() => {
        if (mounted) {
          setStoredToken('');
          setAuthToken('');
          setAdminUser(null);
        }
      });
    return () => { mounted = false; };
  }, [authToken]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('hqx_faculty_v6', JSON.stringify(faculty));
  }, [faculty]);

  useEffect(() => {
    localStorage.setItem('hqx_courses_v2', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('hqx_books_v6', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('hqx_podcasts_v5', JSON.stringify(podcasts));
  }, [podcasts]);

  useEffect(() => {
    localStorage.setItem('hqx_engagements_v2', JSON.stringify(engagements));
  }, [engagements]);

  useEffect(() => {
    localStorage.setItem('hqx_inquiries_v2', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('hqx_richtext_v2', JSON.stringify(cmsRichText));
  }, [cmsRichText]);

  useEffect(() => {
    localStorage.setItem('hqx_site_settings_v1', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('hqx_page_heroes_v2', JSON.stringify(pageHeroes));
  }, [pageHeroes]);

  useEffect(() => {
    localStorage.setItem('hqx_page_contents_v2', JSON.stringify(pageContents));
  }, [pageContents]);

  useEffect(() => {
    localStorage.setItem('hqx_page_icons_v1', JSON.stringify(pageIcons));
  }, [pageIcons]);

  const syncCollectionToApi = async (key, nextItems) => {
    if (!apiConnected || !authToken) return;
    try {
      await cmsApi.syncCollection(key, nextItems);
    } catch {
      // Keep local state updated even if offline
    }
  };

  // Auth Operations
  const loginAdmin = async (email, password) => {
    const res = await cmsApi.login(email, password);
    setStoredToken(res.token);
    setAuthToken(res.token);
    setAdminUser(res.user);
    setApiConnected(true);
    return res.user;
  };

  const logoutAdmin = async () => {
    try {
      if (authToken) await cmsApi.logout();
    } catch {
      // ignore
    }
    setStoredToken('');
    setAuthToken('');
    setAdminUser(null);
  };

  // Settings, Heroes, Contents, Icons, Media Operations
  const saveSiteSettings = async (updates) => {
    const next = { ...siteSettings, ...updates };
    setSiteSettings(next);
    if (apiConnected && authToken) {
      await cmsApi.saveSettings(next);
    }
  };

  const savePageHero = async (hero) => {
    setPageHeroes((prev) => ({
      ...prev,
      [hero.page_slug]: { ...(prev[hero.page_slug] || {}), ...hero }
    }));
    if (apiConnected && authToken) {
      await cmsApi.saveHero(hero);
    }
  };

  const getPageHero = (slug) => pageHeroes[slug] || INITIAL_PAGE_HEROES[slug] || null;

  const savePageContent = async (section) => {
    setPageContents((prev) => {
      const idx = prev.findIndex(
        (c) => c.page_slug === section.page_slug && c.section_key === section.section_key
      );
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], ...section };
        return copy;
      }
      return [...prev, { ...section, id: section.id || `sec-${Date.now()}` }];
    });
    if (apiConnected && authToken) {
      await cmsApi.saveContent(section);
    }
  };

  const deletePageContent = async (id, pageSlug, sectionKey) => {
    setPageContents((prev) =>
      prev.filter((c) => !(c.id === id || (c.page_slug === pageSlug && c.section_key === sectionKey)))
    );
    if (apiConnected && authToken && typeof id === 'number') {
      await cmsApi.deleteContent(id);
    }
  };

  const getPageSection = (slug, sectionKey) =>
    pageContents.find((c) => c.page_slug === slug && c.section_key === sectionKey) || null;

  const syncAllSectionsToApi = async () => {
    if (!apiConnected || !authToken) {
      throw new Error('Sign in with Hostinger MySQL connected first.');
    }
    for (const hero of Object.values(pageHeroes)) {
      await cmsApi.saveHero(hero);
    }
    for (const sec of pageContents) {
      await cmsApi.saveContent(sec);
    }
    for (const ico of pageIcons) {
      await cmsApi.saveIcon(ico);
    }
    await cmsApi.syncCollection('faculty', faculty);
    await cmsApi.syncCollection('courses', courses);
    await cmsApi.syncCollection('books', books);
    await cmsApi.syncCollection('podcasts', podcasts);
    await cmsApi.syncCollection('engagements', engagements);
  };

  const savePageIcon = async (icon) => {
    setPageIcons((prev) => {
      const idx = prev.findIndex((i) => i.page_slug === icon.page_slug && i.item_key === icon.item_key);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], ...icon };
        return copy;
      }
      return [...prev, { ...icon, id: icon.id || `ico-${Date.now()}` }];
    });
    if (apiConnected && authToken) {
      await cmsApi.saveIcon(icon);
    }
  };

  const deletePageIcon = async (id, pageSlug, itemKey) => {
    setPageIcons((prev) =>
      prev.filter((i) => !(i.id === id || (i.page_slug === pageSlug && i.item_key === itemKey)))
    );
    if (apiConnected && authToken && typeof id === 'number') {
      await cmsApi.deleteIcon(id);
    }
  };

  const getPageIcon = (slug, itemKey) =>
    pageIcons.find((i) => i.page_slug === slug && i.item_key === itemKey) || null;

  const refreshMedia = async (folder = 'all') => {
    if (!apiConnected) return [];
    const res = await cmsApi.listMedia(folder);
    const items = res?.items || [];
    setMediaLibrary(items);
    return items;
  };

  const uploadMedia = async (file, folder = 'general', altText = '') => {
    const res = await cmsApi.uploadMedia(file, folder, altText);
    if (res?.item) {
      setMediaLibrary((prev) => [res.item, ...prev]);
    }
    return res.item;
  };

  const deleteMedia = async (id) => {
    await cmsApi.deleteMedia(id);
    setMediaLibrary((prev) => prev.filter((m) => m.id !== id));
  };

  const refreshEnquiries = async (status = 'All', q = '') => {
    if (!apiConnected || !authToken) return inquiries;
    const res = await cmsApi.listEnquiries(status, q);
    if (Array.isArray(res?.enquiries)) {
      setInquiries(res.enquiries);
      return res.enquiries;
    }
    return inquiries;
  };

  // Operations
  const addInquiry = (newInquiry) => {
    const inq = {
      ...newInquiry,
      id: `inq-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };
    setInquiries((prev) => [inq, ...prev]);
    if (apiConnected) {
      cmsApi.submitEnquiry(newInquiry).then((res) => {
        if (res?.enquiry) {
          setInquiries((prev) => prev.map((item) => (item.id === inq.id ? res.enquiry : item)));
        }
      }).catch(() => {});
    }
    return inq;
  };

  const updateInquiryStatus = (id, status) => {
    setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    if (apiConnected && authToken && typeof id === 'number') {
      cmsApi.updateEnquiry({ id, status }).catch(() => {});
    }
  };

  const updateInquiryNotes = (id, admin_notes) => {
    setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, admin_notes } : item)));
    if (apiConnected && authToken && typeof id === 'number') {
      cmsApi.updateEnquiry({ id, admin_notes }).catch(() => {});
    }
  };

  const deleteInquiry = (id) => {
    setInquiries((prev) => prev.filter((item) => item.id !== id));
    if (apiConnected && authToken && typeof id === 'number') {
      cmsApi.deleteEnquiry(id).catch(() => {});
    }
  };

  const addFaculty = (item) => {
    const member = { ...item, id: `f-${Date.now()}` };
    const next = [...faculty, member];
    setFaculty(next);
    syncCollectionToApi('faculty', next);
  };

  const updateFaculty = (id, updated) => {
    const next = faculty.map((item) => (item.id === id ? { ...item, ...updated } : item));
    setFaculty(next);
    syncCollectionToApi('faculty', next);
  };

  const deleteFaculty = (id) => {
    const next = faculty.filter((item) => item.id !== id);
    setFaculty(next);
    syncCollectionToApi('faculty', next);
  };

  const addCourse = (item) => {
    const course = { ...item, id: `c-${Date.now()}` };
    const next = [...courses, course];
    setCourses(next);
    syncCollectionToApi('courses', next);
  };

  const updateCourse = (id, updated) => {
    const next = courses.map((item) => (item.id === id ? { ...item, ...updated } : item));
    setCourses(next);
    syncCollectionToApi('courses', next);
  };

  const deleteCourse = (id) => {
    const next = courses.filter((item) => item.id !== id);
    setCourses(next);
    syncCollectionToApi('courses', next);
  };

  const addBook = (item) => {
    const book = { ...item, id: `b-${Date.now()}` };
    const next = [...books, book];
    setBooks(next);
    syncCollectionToApi('books', next);
  };

  const updateBook = (id, updated) => {
    const next = books.map((item) => (item.id === id ? { ...item, ...updated } : item));
    setBooks(next);
    syncCollectionToApi('books', next);
  };

  const deleteBook = (id) => {
    const next = books.filter((item) => item.id !== id);
    setBooks(next);
    syncCollectionToApi('books', next);
  };

  const addPodcast = (item) => {
    const pod = { ...item, id: `p-${Date.now()}` };
    const next = [pod, ...podcasts];
    setPodcasts(next);
    syncCollectionToApi('podcasts', next);
  };

  const updatePodcast = (id, updated) => {
    const next = podcasts.map((item) => (item.id === id ? { ...item, ...updated } : item));
    setPodcasts(next);
    syncCollectionToApi('podcasts', next);
  };

  const deletePodcast = (id) => {
    const next = podcasts.filter((item) => item.id !== id);
    setPodcasts(next);
    syncCollectionToApi('podcasts', next);
  };

  const addEngagement = (item) => {
    const eng = { ...item, id: `e-${Date.now()}` };
    const next = [eng, ...engagements];
    setEngagements(next);
    syncCollectionToApi('engagements', next);
  };

  const updateEngagement = (id, updated) => {
    const next = engagements.map((item) => (item.id === id ? { ...item, ...updated } : item));
    setEngagements(next);
    syncCollectionToApi('engagements', next);
  };

  const deleteEngagement = (id) => {
    const next = engagements.filter((item) => item.id !== id);
    setEngagements(next);
    syncCollectionToApi('engagements', next);
  };

  const updateCmsRichText = (newSettings) => {
    setCmsRichText((prev) => ({ ...prev, ...newSettings }));
  };

  const resetToDefaults = () => {
    localStorage.removeItem('hqx_faculty_v5');
    localStorage.removeItem('hqx_faculty_v6');
    localStorage.removeItem('hqx_courses_v2');
    localStorage.removeItem('hqx_books_v6');
    localStorage.removeItem('hqx_podcasts_v4');
    localStorage.removeItem('hqx_podcasts_v5');
    localStorage.removeItem('hqx_engagements_v2');
    localStorage.removeItem('hqx_inquiries_v2');
    localStorage.removeItem('hqx_richtext_v2');
    localStorage.removeItem('hqx_site_settings_v1');
    localStorage.removeItem('hqx_page_heroes_v1');
    localStorage.removeItem('hqx_page_contents_v1');
    localStorage.removeItem('hqx_page_icons_v1');
    setFaculty(INITIAL_FACULTY);
    setCourses(INITIAL_COURSES);
    setBooks(INITIAL_BOOKS);
    setPodcasts(INITIAL_PODCASTS);
    setEngagements(INITIAL_ENGAGEMENTS);
    setInquiries(INITIAL_INQUIRIES);
    setSiteSettings(INITIAL_SITE_SETTINGS);
    setPageHeroes(INITIAL_PAGE_HEROES);
    setPageContents(INITIAL_PAGE_CONTENTS);
    setPageIcons(INITIAL_PAGE_ICONS);
  };

  return (
    <DataContext.Provider value={{
      faculty,
      courses,
      books,
      podcasts,
      engagements,
      inquiries,
      cmsRichText,
      siteSettings,
      pageHeroes,
      pageContents,
      pageIcons,
      mediaLibrary,
      adminUser,
      authToken,
      apiConnected,
      founderProfile: FOUNDER_PROFILE,
      keyThemes: KEY_THEMES,
      wellbeingPillars: WELLBEING_INVESTMENT_PILLARS,
      engagementBenefits: ENGAGEMENT_BENEFITS,
      statesCovered: STATES_COVERED,
      globalCountries: GLOBAL_FOOTPRINT_COUNTRIES,
      printMedia: PRINT_MEDIA,
      trustedBrands: TRUSTED_BRANDS,
      loginAdmin,
      logoutAdmin,
      saveSiteSettings,
      savePageHero,
      getPageHero,
      savePageContent,
      deletePageContent,
      getPageSection,
      syncAllSectionsToApi,
      savePageIcon,
      deletePageIcon,
      getPageIcon,
      refreshMedia,
      uploadMedia,
      deleteMedia,
      refreshEnquiries,
      addInquiry,
      updateInquiryStatus,
      updateInquiryNotes,
      deleteInquiry,
      addFaculty,
      updateFaculty,
      deleteFaculty,
      addCourse,
      updateCourse,
      deleteCourse,
      addBook,
      updateBook,
      deleteBook,
      addPodcast,
      updatePodcast,
      deletePodcast,
      addEngagement,
      updateEngagement,
      deleteEngagement,
      updateCmsRichText,
      resetToDefaults
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
