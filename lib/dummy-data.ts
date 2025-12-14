// Comprehensive dummy data for Photographer Booking Application

export interface Photographer {
  id: number;
  name: string;
  businessName: string;
  title: string;
  avatar: string;
  location: string;
  travelRadius: string;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  experience: number;
  completedJobs: number;
  specialties: string[];
  bio: string;
  responseTime: string;
  social: {
    instagram?: string;
    facebook?: string;
    website?: string;
  };
  equipment: string[];
  awards: string[];
  sessionLengths: string[];
  available: boolean;
}

export interface PortfolioImage {
  id: number;
  photographerId: number;
  url: string;
  category: string;
  location?: string;
  date?: string;
  featured: boolean;
}

export interface Review {
  id: number;
  photographerId: number;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  eventType: string;
}

export interface Message {
  id: number;
  from: 'user' | 'photographer' | 'team';
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
}

export interface Event {
  id: number;
  name: string;
  clientName: string;
  clientAvatar: string;
  date: string;
  venue: string;
  location: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  eventType: string;
  notes: string;
  teamMembers: TeamMember[];
  gallery: string[];
  rating?: number;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
}

export interface CalendarDate {
  date: string;
  status: 'available' | 'pending' | 'booked' | 'blocked' | 'rejected';
  eventId?: number;
}

export interface InvoiceItem {
  id: number;
  description: string;
  quantity: number;
  price: number;
}

export interface BookingRequest {
  id: number;
  clientName: string;
  clientAvatar: string;
  eventType: string;
  date: string;
  venue: string;
  location: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
}

// ============ DUMMY DATA ============

export const locations = [
  "Bangalore",
  "Chennai", 
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Kochi",
  "Pune",
  "Kolkata",
  "Jaipur",
  "Goa"
];

export const categories = [
  "Wedding",
  "Portrait",
  "Commercial",
  "Events",
  "Fashion",
  "Product",
  "Real Estate",
  "Newborn",
  "Food",
  "Wildlife"
];

export const photographers: Photographer[] = [
  {
    id: 1,
    name: "Arjun Mehta",
    businessName: "Arjun Photography",
    title: "Wedding & Lifestyle Photographer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    location: "Bangalore",
    travelRadius: "Nationwide",
    rating: 4.9,
    reviewCount: 127,
    startingPrice: 45000,
    experience: 8,
    completedJobs: 320,
    specialties: ["Wedding", "Portrait", "Events"],
    bio: "I'm a passionate wedding photographer with 8+ years of experience capturing love stories across India. My style blends candid moments with artistic compositions, creating timeless memories for couples. I believe every wedding has a unique story waiting to be told through my lens.",
    responseTime: "Within 2 hours",
    social: {
      instagram: "@arjunphotography",
      facebook: "ArjunPhotographyOfficial",
      website: "www.arjunphotography.com"
    },
    equipment: ["Canon EOS R5", "Canon EOS R6", "RF 28-70mm f/2L", "RF 85mm f/1.2L"],
    awards: ["Best Wedding Photographer 2023 - PhotoAwards India", "Featured in Vogue India"],
    sessionLengths: ["Half Day (4 hours)", "Full Day (8 hours)", "Multi-day coverage"],
    available: true
  },
  {
    id: 2,
    name: "Priya Sharma",
    businessName: "LensCraft Studio",
    title: "Portrait & Fashion Photography",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    location: "Mumbai",
    travelRadius: "Within 200 km",
    rating: 4.8,
    reviewCount: 89,
    startingPrice: 25000,
    experience: 6,
    completedJobs: 215,
    specialties: ["Portrait", "Fashion", "Commercial"],
    bio: "Fashion and portrait photographer based in Mumbai. I specialize in creating stunning visuals for brands, magazines, and individuals who want to make a statement. My work has been featured in major fashion publications.",
    responseTime: "Within 4 hours",
    social: {
      instagram: "@lenscraft",
      website: "www.lenscraft.in"
    },
    equipment: ["Sony A7R V", "Sony 24-70mm GM II", "Profoto B10 Plus"],
    awards: ["Rising Star Award 2022 - Fashion Photography Guild"],
    sessionLengths: ["2 Hours", "Half Day (4 hours)", "Full Day (8 hours)"],
    available: true
  },
  {
    id: 3,
    name: "Vikram Reddy",
    businessName: "Moments by Vikram",
    title: "Event & Corporate Photographer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    location: "Hyderabad",
    travelRadius: "South India",
    rating: 4.7,
    reviewCount: 156,
    startingPrice: 35000,
    experience: 10,
    completedJobs: 450,
    specialties: ["Events", "Commercial", "Product"],
    bio: "Professional event and corporate photographer with a decade of experience. I've covered everything from intimate corporate gatherings to large-scale conferences. My approach combines documentary-style coverage with polished professional imagery.",
    responseTime: "Within 3 hours",
    social: {
      instagram: "@momentsbyvikram",
      facebook: "MomentsByVikram"
    },
    equipment: ["Nikon Z9", "Nikon Z8", "NIKKOR Z 24-70mm f/2.8 S"],
    awards: ["Corporate Photographer of the Year 2021"],
    sessionLengths: ["2 Hours", "Half Day (4 hours)", "Full Day (8 hours)", "Multi-day"],
    available: true
  },
  {
    id: 4,
    name: "Ananya Krishnan",
    businessName: "Candid Chronicles",
    title: "Wedding & Pre-wedding Specialist",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    location: "Chennai",
    travelRadius: "Nationwide",
    rating: 4.9,
    reviewCount: 203,
    startingPrice: 55000,
    experience: 7,
    completedJobs: 280,
    specialties: ["Wedding", "Pre-wedding", "Destination"],
    bio: "I believe in capturing emotions, not just poses. As a candid wedding photographer, I focus on the authentic moments that make your special day truly memorable. From pre-wedding shoots in exotic locations to traditional ceremonies, I craft visual stories that you'll treasure forever.",
    responseTime: "Within 1 hour",
    social: {
      instagram: "@candidchronicles",
      facebook: "CandidChroniclesOfficial",
      website: "www.candidchronicles.in"
    },
    equipment: ["Canon EOS R3", "Canon RF 50mm f/1.2L", "DJI Mavic 3 Pro"],
    awards: ["Top 10 Wedding Photographers in India 2023", "Best Destination Wedding Coverage 2022"],
    sessionLengths: ["Full Day (8 hours)", "Multi-day coverage", "Destination packages"],
    available: false
  },
  {
    id: 5,
    name: "Rahul Joshi",
    businessName: "Frame Perfect",
    title: "Product & Food Photographer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    location: "Delhi",
    travelRadius: "North India",
    rating: 4.6,
    reviewCount: 78,
    startingPrice: 15000,
    experience: 5,
    completedJobs: 180,
    specialties: ["Product", "Food", "Commercial"],
    bio: "Specialized in making products look irresistible! I work with e-commerce brands, restaurants, and food bloggers to create stunning visuals that drive sales and engagement. My studio is equipped with professional lighting and props for any product category.",
    responseTime: "Within 6 hours",
    social: {
      instagram: "@frameperfect",
      website: "www.frameperfect.in"
    },
    equipment: ["Sony A7 IV", "Sony 90mm Macro", "Godox AD400Pro"],
    awards: [],
    sessionLengths: ["2 Hours", "Half Day (4 hours)"],
    available: true
  },
  {
    id: 6,
    name: "Meera Nair",
    businessName: "Little Moments Studio",
    title: "Newborn & Family Photographer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    location: "Kochi",
    travelRadius: "Kerala",
    rating: 5.0,
    reviewCount: 64,
    startingPrice: 20000,
    experience: 4,
    completedJobs: 95,
    specialties: ["Newborn", "Portrait", "Family"],
    bio: "Capturing the precious early moments of life is my passion. I specialize in newborn photography with a gentle, patient approach that keeps babies comfortable and safe. My home studio is designed specifically for newborn sessions with safety as the top priority.",
    responseTime: "Within 4 hours",
    social: {
      instagram: "@littlemomentsstudio",
      facebook: "LittleMomentsStudioKochi"
    },
    equipment: ["Canon EOS R6", "RF 35mm f/1.8", "Newborn posing props"],
    awards: ["Best Newborn Photographer Kerala 2023"],
    sessionLengths: ["2-3 Hours (Newborn)", "1-2 Hours (Family)"],
    available: true
  }
];

export const portfolioImages: PortfolioImage[] = [
  // Arjun Photography
  { id: 1, photographerId: 1, url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600", category: "Wedding", location: "Udaipur Palace", date: "2024-02-15", featured: true },
  { id: 2, photographerId: 1, url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600", category: "Wedding", location: "Bangalore", date: "2024-01-20", featured: true },
  { id: 3, photographerId: 1, url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600", category: "Portrait", featured: false },
  { id: 4, photographerId: 1, url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600", category: "Wedding", featured: false },
  { id: 5, photographerId: 1, url: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600", category: "Events", featured: false },
  { id: 6, photographerId: 1, url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600", category: "Wedding", featured: true },
  // LensCraft Studio
  { id: 7, photographerId: 2, url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600", category: "Fashion", featured: true },
  { id: 8, photographerId: 2, url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600", category: "Fashion", featured: true },
  { id: 9, photographerId: 2, url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600", category: "Portrait", featured: false },
  { id: 10, photographerId: 2, url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600", category: "Portrait", featured: true },
  // More photographers...
  { id: 11, photographerId: 3, url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600", category: "Events", featured: true },
  { id: 12, photographerId: 3, url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600", category: "Commercial", featured: true },
  { id: 13, photographerId: 4, url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600", category: "Wedding", featured: true },
  { id: 14, photographerId: 5, url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600", category: "Product", featured: true },
  { id: 15, photographerId: 6, url: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600", category: "Newborn", featured: true },
];

export const reviews: Review[] = [
  {
    id: 1,
    photographerId: 1,
    userName: "Rahul & Anjali",
    userAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
    rating: 5,
    comment: "Arjun captured our wedding beautifully! Every candid moment, every emotion - he got it all. The team was professional and made us feel so comfortable throughout the day.",
    date: "2024-02-20",
    eventType: "Wedding"
  },
  {
    id: 2,
    photographerId: 1,
    userName: "Sunitha Menon",
    userAvatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100",
    rating: 5,
    comment: "We hired Arjun for our daughter's wedding and couldn't be happier. The photos are stunning and he delivered them within 2 weeks. Highly recommended!",
    date: "2024-01-15",
    eventType: "Wedding"
  },
  {
    id: 3,
    photographerId: 1,
    userName: "Karthik Iyer",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    rating: 4,
    comment: "Great work on our pre-wedding shoot. Arjun has a keen eye for locations and compositions. Would love to work with him again.",
    date: "2023-12-10",
    eventType: "Pre-wedding"
  },
  {
    id: 4,
    photographerId: 2,
    userName: "Fashion Brand XYZ",
    userAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100",
    rating: 5,
    comment: "Priya understood our brand aesthetic perfectly. The lookbook photos exceeded our expectations. Professional, creative, and delivers on time.",
    date: "2024-03-01",
    eventType: "Commercial"
  },
  {
    id: 5,
    photographerId: 3,
    userName: "TechCorp Events",
    userAvatar: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100",
    rating: 5,
    comment: "Vikram covered our annual conference flawlessly. He captured all the key moments and the speaker shots were excellent.",
    date: "2024-02-28",
    eventType: "Corporate Event"
  }
];

export const events: Event[] = [
  {
    id: 1,
    name: "Rahul & Anjali Wedding",
    clientName: "Rahul Sharma",
    clientAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
    date: "2024-12-28",
    venue: "Leela Palace",
    location: "Bangalore",
    status: "approved",
    eventType: "Wedding",
    notes: "3-day destination wedding. Need coverage for mehendi, sangeet, and main ceremony.",
    teamMembers: [
      { id: 1, name: "Ravi Kumar", role: "Assistant Photographer", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" },
      { id: 2, name: "Sneha Patel", role: "Video Editor", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600"
    ],
    rating: undefined
  },
  {
    id: 2,
    name: "Corporate Annual Meet",
    clientName: "TechSolutions Pvt Ltd",
    clientAvatar: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100",
    date: "2024-12-20",
    venue: "Hyatt Regency",
    location: "Hyderabad",
    status: "completed",
    eventType: "Corporate Event",
    notes: "Full day coverage including keynote sessions and networking dinner.",
    teamMembers: [
      { id: 3, name: "Anil Verma", role: "Videographer", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600"
    ],
    rating: 5
  },
  {
    id: 3,
    name: "Priya Birthday Celebration",
    clientName: "Deepak Menon",
    clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    date: "2024-12-15",
    venue: "Home Venue",
    location: "Chennai",
    status: "pending",
    eventType: "Birthday",
    notes: "1st birthday celebration. Cake smash photos needed.",
    teamMembers: [],
    gallery: [],
    rating: undefined
  }
];

export const messages: Message[] = [
  {
    id: 1,
    from: "user",
    senderName: "Rahul Sharma",
    senderAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
    text: "Hi! I saw your portfolio and loved the wedding shots. Are you available for December 28th?",
    timestamp: "2024-12-10T10:30:00"
  },
  {
    id: 2,
    from: "photographer",
    senderName: "Arjun Photography",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    text: "Hello Rahul! Thank you for reaching out. Yes, I am available on December 28th. Could you share more details about your event?",
    timestamp: "2024-12-10T10:45:00"
  },
  {
    id: 3,
    from: "user",
    senderName: "Rahul Sharma",
    senderAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
    text: "It's a 3-day destination wedding at Leela Palace, Bangalore. We need coverage for mehendi on 26th, sangeet on 27th, and the main ceremony on 28th.",
    timestamp: "2024-12-10T11:00:00"
  },
  {
    id: 4,
    from: "photographer",
    senderName: "Arjun Photography",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    text: "That sounds wonderful! I'd love to be part of your special day. For a 3-day wedding, I recommend my premium package which includes 2 photographers, a videographer, and drone coverage. Shall I send you the detailed quote?",
    timestamp: "2024-12-10T11:15:00"
  },
  {
    id: 5,
    from: "user",
    senderName: "Rahul Sharma",
    senderAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
    text: "Yes please! That would be great.",
    timestamp: "2024-12-10T11:20:00"
  }
];

export const teamMessages: Message[] = [
  {
    id: 1,
    from: "team",
    senderName: "Arjun Mehta",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    text: "Team, we have the Rahul & Anjali wedding confirmed for Dec 26-28. Let's discuss the schedule.",
    timestamp: "2024-12-11T09:00:00"
  },
  {
    id: 2,
    from: "team",
    senderName: "Ravi Kumar",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    text: "Great! I'll handle the candid shots during the ceremony. What time should we reach the venue?",
    timestamp: "2024-12-11T09:15:00"
  },
  {
    id: 3,
    from: "team",
    senderName: "Sneha Patel",
    senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    text: "I'll start editing the mehendi footage on the 27th so we can have quick previews ready.",
    timestamp: "2024-12-11T09:30:00"
  },
  {
    id: 4,
    from: "team",
    senderName: "Arjun Mehta",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    text: "Perfect! We need to reach by 2 PM on the 26th. Mehendi starts at 4 PM. I've shared the detailed schedule in the drive folder.",
    timestamp: "2024-12-11T09:45:00"
  }
];

export const calendarDates: CalendarDate[] = [
  { date: "2024-12-14", status: "available" },
  { date: "2024-12-15", status: "pending", eventId: 3 },
  { date: "2024-12-16", status: "available" },
  { date: "2024-12-17", status: "blocked" },
  { date: "2024-12-18", status: "available" },
  { date: "2024-12-19", status: "available" },
  { date: "2024-12-20", status: "booked", eventId: 2 },
  { date: "2024-12-21", status: "available" },
  { date: "2024-12-22", status: "available" },
  { date: "2024-12-23", status: "blocked" },
  { date: "2024-12-24", status: "available" },
  { date: "2024-12-25", status: "blocked" },
  { date: "2024-12-26", status: "booked", eventId: 1 },
  { date: "2024-12-27", status: "booked", eventId: 1 },
  { date: "2024-12-28", status: "booked", eventId: 1 },
  { date: "2024-12-29", status: "available" },
  { date: "2024-12-30", status: "pending" },
  { date: "2024-12-31", status: "available" },
];

export const bookingRequests: BookingRequest[] = [
  {
    id: 1,
    clientName: "Deepak Menon",
    clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    eventType: "Birthday",
    date: "2024-12-15",
    venue: "Home Venue",
    location: "Chennai",
    message: "Looking for a photographer for my daughter's 1st birthday. Need cake smash photos and family portraits.",
    status: "pending"
  },
  {
    id: 2,
    clientName: "Sita Krishnan",
    clientAvatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100",
    eventType: "Engagement",
    date: "2024-12-30",
    venue: "Grand Ballroom",
    location: "Bangalore",
    message: "Engagement ceremony for about 200 guests. Need both photography and videography.",
    status: "pending"
  },
  {
    id: 3,
    clientName: "Amit Patel",
    clientAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100",
    eventType: "Product Shoot",
    date: "2024-12-18",
    venue: "Studio",
    location: "Mumbai",
    message: "Need product photography for our new jewelry collection. About 50 pieces.",
    status: "rejected"
  }
];

export const invoiceItems: InvoiceItem[] = [
  { id: 1, description: "Photography Coverage (3 days)", quantity: 1, price: 75000 },
  { id: 2, description: "Videography Coverage", quantity: 1, price: 45000 },
  { id: 3, description: "Drone Coverage", quantity: 1, price: 15000 },
  { id: 4, description: "Premium Photo Album (40 pages)", quantity: 2, price: 12000 },
  { id: 5, description: "Highlight Reel Edit", quantity: 1, price: 8000 },
  { id: 6, description: "Same-day Edit Teaser", quantity: 1, price: 5000 }
];

// Helper functions
export const getPhotographerById = (id: number): Photographer | undefined => {
  return photographers.find(p => p.id === id);
};

export const getPhotographerImages = (photographerId: number): PortfolioImage[] => {
  return portfolioImages.filter(img => img.photographerId === photographerId);
};

export const getPhotographerReviews = (photographerId: number): Review[] => {
  return reviews.filter(r => r.photographerId === photographerId);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    available: "bg-green-500",
    pending: "bg-yellow-500",
    booked: "bg-blue-500",
    blocked: "bg-gray-500",
    rejected: "bg-red-500",
    approved: "bg-green-500",
    completed: "bg-purple-500"
  };
  return colors[status] || "bg-gray-400";
};
