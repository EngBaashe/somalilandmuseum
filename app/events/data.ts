export interface EventItem {
  slug: string;
  title: string;
  date: string;           // ISO
  endDate?: string;
  location: string;
  mapLink?: string;       // Google Maps URL for venue
  excerpt: string;
  description: string;
  image: string;
  category: string;
  isUpcoming: boolean;
  // New fields
  price: string;          // e.g., "Free", "$5", "Members: Free"
  registrationUrl?: string;
  ageSuitability: string; // e.g., "All ages", "12+", "Family (5+)"
  status: 'upcoming' | 'ongoing' | 'sold out' | 'free' | 'registration required';
}

export const events: EventItem[] = [
  {
    slug: "laas-geel-exhibition",
    title: "Laas Geel: Ancient Rock Art Exhibition",
    date: "2025-06-15",
    location: "Main Exhibition Hall",
    mapLink: "https://maps.google.com/?q=Main+Exhibition+Hall+Hargeisa+Somaliland",
    excerpt: "Celebrate the opening of our new permanent exhibition on the prehistoric rock art of Laas Geel.",
    description: "Join us for a special evening with guest speakers from UNESCO and live traditional music.",
    image: "https://images.unsplash.com/photo-1564334099228-2f6e5b9f2c9d?w=800&h=500&fit=crop",
    category: "Exhibition",
    isUpcoming: true,
    price: "Free (members only reception $10)",
    registrationUrl: "https://tickets.somalilandmuseum.org/laas-geel",
    ageSuitability: "All ages",
    status: "upcoming",
  },
  {
    slug: "international-museum-day",
    title: "International Museum Day 2025",
    date: "2025-05-18",
    location: "Entire Museum",
    mapLink: "https://maps.google.com/?q=Somaliland+Museum+Hargeisa",
    excerpt: "Free entry, guided tours, and cultural performances all day.",
    description: "Celebrate the power of museums with special activities for families.",
    image: "https://images.unsplash.com/photo-1566378246598-5b11a0d486cc?w=800&h=500&fit=crop",
    category: "Celebration",
    isUpcoming: true,
    price: "Free",
    ageSuitability: "All ages",
    status: "free",
  },
  {
    slug: "somali-poetry-night",
    title: "Somali Poetry Night",
    date: "2025-04-22",
    location: "Auditorium",
    mapLink: "https://maps.google.com/?q=Auditorium+Hargeisa",
    excerpt: "An evening of classical and modern Somali poetry with renowned poets.",
    description: "Experience the richness of Somali oral tradition.",
    image: "https://images.unsplash.com/photo-1566212014872-5c43fa2433c4?w=800&h=500&fit=crop",
    category: "Cultural",
    isUpcoming: false,
    price: "Free (donations welcome)",
    ageSuitability: "Teens and adults",
    status: "upcoming", // could be past after date passes
  },
  {
    slug: "conservation-workshop",
    title: "Manuscript Conservation Workshop",
    date: "2025-03-10",
    location: "Conservation Lab",
    mapLink: "https://maps.google.com/?q=Conservation+Lab+Museum",
    excerpt: "Learn the basics of paper and manuscript preservation.",
    description: "Limited spots – register in advance.",
    image: "https://images.unsplash.com/photo-1598524376838-5c2f5a3d2b0f?w=800&h=500&fit=crop",
    category: "Workshop",
    isUpcoming: false,
    price: "$15 (includes materials)",
    registrationUrl: "https://tickets.somalilandmuseum.org/workshop",
    ageSuitability: "Adults (18+)",
    status: "sold out",
  },
  {
    slug: "childrens-art-day",
    title: "Children's Art Day",
    date: "2025-07-05",
    location: "Education Center",
    mapLink: "https://maps.google.com/?q=Education+Center+Museum",
    excerpt: "Free art workshop for children aged 6–12, inspired by museum collections.",
    description: "Pre-registration required.",
    image: "https://images.unsplash.com/photo-1566140967404-b8b1f1c3d2a8?w=800&h=500&fit=crop",
    category: "Family",
    isUpcoming: true,
    price: "Free",
    registrationUrl: "https://tickets.somalilandmuseum.org/kids-art",
    ageSuitability: "Children 6–12",
    status: "registration required",
  },
];