export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
}

export const newsItems: NewsItem[] = [
  {
    slug: "new-exhibition-laas-geel",
    title: "New Exhibition: Ancient Rock Art of Laas Geel",
    date: "15 March 2025",
    excerpt: "Discover the newly restored gallery showcasing prehistoric paintings dating back 5,000 years.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1564334099228-2f6e5b9f2c9d?w=800&h=500&fit=crop",
    category: "Exhibitions",
  },
  {
    slug: "international-museum-day",
    title: "International Museum Day Celebration",
    date: "1 March 2025",
    excerpt: "Join us for free entry, guided tours, and cultural performances on May 18th.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1566378246598-5b11a0d486cc?w=800&h=500&fit=crop",
    category: "Events",
  },
  {
    slug: "conservation-grant",
    title: "Museum Receives International Conservation Grant",
    date: "20 February 2025",
    excerpt: "Funds will support preservation of rare manuscripts and textiles.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1598524376838-5c2f5a3d2b0f?w=800&h=500&fit=crop",
    category: "News",
  },
  {
    slug: "school-outreach-program",
    title: "New School Outreach Program Launched",
    date: "5 February 2025",
    excerpt: "Free educational workshops for primary and secondary schools across Hargeisa.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1566212014872-5c43fa2433c4?w=800&h=500&fit=crop",
    category: "Education",
  },
  {
    slug: "digital-archive-update",
    title: "Digital Archive: 10,000 Artifacts Now Online",
    date: "10 January 2025",
    excerpt: "High-resolution images of 10,000 objects now available online.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1566140967404-b8b1f1c3d2a8?w=800&h=500&fit=crop",
    category: "News",
  },
  {
    slug: "new-acquisitions",
    title: "New Acquisitions: Medieval Coins and Manuscripts",
    date: "12 December 2024",
    excerpt: "The museum has added 50 rare coins and three 15th-century Qurans to its collection.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1598524376838-5c2f5a3d2b0f?w=800&h=500&fit=crop",
    category: "Acquisitions",
  },
  {
    slug: "renovation-complete",
    title: "Main Hall Renovation Complete",
    date: "1 December 2024",
    excerpt: "The museum's central exhibition space has been modernised with new lighting and interactive displays.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1566378246598-5b11a0d486cc?w=800&h=500&fit=crop",
    category: "News",
  },
  {
    slug: "volunteer-program",
    title: "Volunteer Guide Program Open for Applications",
    date: "15 November 2024",
    excerpt: "Become a museum volunteer and help share Somaliland's heritage with visitors.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1566212014872-5c43fa2433c4?w=800&h=500&fit=crop",
    category: "Opportunities",
  },
  {
    slug: "heritage-week",
    title: "Somaliland Heritage Week 2025",
    date: "1 November 2024",
    excerpt: "A week of lectures, workshops, and family activities celebrating our cultural heritage.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1564334099228-2f6e5b9f2c9d?w=800&h=500&fit=crop",
    category: "Events",
  },
  {
    slug: "photography-exhibition",
    title: "New Photography Exhibition: 'Nomadic Lives'",
    date: "20 October 2024",
    excerpt: "Stunning black-and-white photographs documenting traditional nomadic life in Somaliland.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1566140967404-b8b1f1c3d2a8?w=800&h=500&fit=crop",
    category: "Exhibitions",
  },
];