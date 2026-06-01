export interface Artifact {
  slug: string;
  nameEn: string;
  nameSo?: string;
  nameAr?: string;
  category: string;
  era: string;
  subcategory?: string;
  foundAt?: string;
  material?: string;
  condition?: string;
  description: string;
  image: string;
  images?: string[];
  provenance?: string;
  research?: string;
  relatedSlugs?: string[];
}

export interface Category {
  slug: string;
  name: string;
  count: number;
  description: string;
  curator: string;
  curatorNote: string;
  subcategories: string[];
  artifactSlugs: string[];
}

export interface OralHistoryRecording {
  id: number;
  speaker: string;
  topic: string;
  duration: string;
  date: string;
  language: string;
  category: string;
  transcript: string;
  audioUrl: string;
}

export interface Publication {
  id: number;
  title: string;
  author: string;
  year: number;
  type: string;
  cover: string;
  pdf: string;
}

// ---------- Artifacts (populated for each category) ----------
export const artifacts: Artifact[] = [
  // ===== ARCHAEOLOGY (4 artifacts) =====
  {
    slug: "ancient-rock-art-panel",
    nameEn: "Ancient Rock Art Panel",
    nameSo: "Sawirka Dhagaxa Qadiimiga ah",
    nameAr: "لوحة الفن الصخري القديم",
    category: "archaeology",
    era: "Neolithic",
    subcategory: "Stone Age",
    foundAt: "Laas Geel, Somaliland",
    material: "Pigment on rock",
    condition: "Good",
    description: "Intricate rock painting depicting cattle and human figures from the Laas Geel complex. These paintings are over 5,000 years old.",
    image: "https://picsum.photos/id/104/800/600",
    images: ["https://picsum.photos/id/104/800/600", "https://picsum.photos/id/104/801/600"],
    provenance: "Discovered in 2002 by French archaeologists.",
    research: "Similar motifs found across the Horn of Africa.",
    relatedSlugs: ["bronze-age-axe-head", "ancient-pottery-shards"],
  },
  {
    slug: "dabqaad-incense-burner",
    nameEn: "Ancient Somali Incense Burner (Dabqaad)",
    nameSo: "Dabqaad Qadiimi ah",
    nameAr: "موقد بخار صومالي قديم",
    category: "archaeology",
    era: "12th Century",
    foundAt: "Amoud Valley, Somaliland",
    material: "Carved soapstone",
    condition: "Well-preserved",
    description: "A detailed paragraph about the cultural significance of the Dabqaad in Somali tradition, its use in religious and social ceremonies, and what this specific piece reveals about 12th century Somali craftsmanship.",
    image: "https://picsum.photos/id/20/800/600",
    images: ["https://picsum.photos/id/20/800/600", "https://picsum.photos/id/20/801/600"],
    provenance: "Excavated in 1985 by the British Institute in Eastern Africa. Donated to the museum in 1990.",
    research: "Similar incense burners have been found along the Red Sea coast.",
    relatedSlugs: ["ancient-rock-art-panel", "bronze-age-axe-head"],
  },
  {
    slug: "bronze-age-axe-head",
    nameEn: "Bronze Age Axe Head",
    nameSo: "Madax Faas Qadiimi ah",
    nameAr: "رأس فأس من العصر البرونزي",
    category: "archaeology",
    era: "Bronze Age",
    foundAt: "Daallo Region",
    material: "Bronze",
    condition: "Good",
    description: "Well-preserved bronze tool used for hunting and warfare.",
    image: "https://picsum.photos/id/119/800/600",
    relatedSlugs: ["ancient-rock-art-panel", "ancient-pottery-shards"],
  },
  {
    slug: "ancient-pottery-shards",
    nameEn: "Ancient Pottery Shards",
    category: "archaeology",
    era: "Iron Age",
    description: "Decorated ceramic fragments showing early trade connections.",
    image: "https://picsum.photos/id/117/800/600",
  },

  // ===== MANUSCRIPTS (3 artifacts) =====
  {
    slug: "quran-manuscript-15th",
    nameEn: "15th Century Quran Manuscript",
    nameSo: "Quraanka Qormi ah Qarnigii 15aad",
    nameAr: "مخطوطة قرآنية من القرن الخامس عشر",
    category: "manuscripts",
    era: "15th Century",
    material: "Ink on parchment",
    condition: "Fragile, restored",
    description: "Beautifully illuminated Quran from the Adal Sultanate period, featuring geometric and floral motifs.",
    image: "https://picsum.photos/id/134/800/600",
  },
  {
    slug: "poetry-manuscript-sayyid",
    nameEn: "Sayyid Muhammad Poetry Collection",
    nameSo: "Diwaanka Sayid Maxamed Cabdulle Xasan",
    nameAr: "ديوان السيد محمد عبد الله حسن",
    category: "manuscripts",
    era: "Early 20th Century",
    material: "Paper and ink",
    condition: "Good",
    description: "Handwritten poems by the famous anti‑colonial leader, celebrating Somali resistance and culture.",
    image: "https://picsum.photos/id/20/800/600",
  },
  {
    slug: "legal-documents-19th",
    nameEn: "19th Century Legal Documents",
    category: "manuscripts",
    era: "19th Century",
    material: "Paper",
    condition: "Fair",
    description: "Collection of trade agreements and court rulings from the Isaaq Sultanate.",
    image: "https://picsum.photos/id/96/800/600",
  },

  // ===== PHOTOGRAPHS (3 artifacts) =====
  {
    slug: "hargeisa-1950",
    nameEn: "Hargeisa Market, 1950s",
    category: "photographs",
    era: "1950s",
    description: "Black and white photograph of the bustling Hargeisa market before independence.",
    image: "https://picsum.photos/id/106/800/600",
  },
  {
    slug: "independence-celebration",
    nameEn: "Independence Day Celebration, 1960",
    category: "photographs",
    era: "1960",
    description: "Crowds celebrating Somaliland's independence from Britain.",
    image: "https://picsum.photos/id/169/800/600",
  },
  {
    slug: "nomadic-caravan",
    nameEn: "Nomadic Caravan, 1930s",
    category: "photographs",
    era: "1930s",
    description: "A caravan of camels crossing the Nugaal Valley, photographed by a British colonial officer.",
    image: "https://picsum.photos/id/58/800/600",
  },

  // ===== TRADITIONAL ARTS (3 artifacts) =====
  {
    slug: "silver-necklace",
    nameEn: "Traditional Silver Necklace",
    category: "traditional-arts",
    era: "19th Century",
    material: "Silver",
    description: "Intricately designed necklace worn by Somali brides, featuring coin pendants.",
    image: "https://picsum.photos/id/20/800/600",
  },
  {
    slug: "woven-basket",
    nameEn: "Woqooyi Galbeed Weaving Basket",
    category: "traditional-arts",
    era: "Early 20th Century",
    material: "Palm leaves",
    description: "Handwoven basket with geometric patterns, used for storing grain.",
    image: "https://picsum.photos/id/96/800/600",
  },
  {
    slug: "wooden-headrest",
    nameEn: "Nomadic Headrest",
    category: "traditional-arts",
    era: "20th Century",
    material: "Wood",
    description: "Carved headrest used by nomads to preserve hairstyles while sleeping.",
    image: "https://picsum.photos/id/119/800/600",
  },

  // ===== NATURAL HISTORY (3 artifacts) =====
  {
    slug: "fossilized-egg",
    nameEn: "Fossilized Dinosaur Egg",
    category: "natural-history",
    era: "Cretaceous",
    foundAt: "Golis Mountains",
    description: "Well-preserved dinosaur egg from the Cretaceous period.",
    image: "https://picsum.photos/id/104/800/600",
  },
  {
    slug: "mineral-quartz",
    nameEn: "Quartz Crystal",
    category: "natural-history",
    era: "Prehistoric",
    foundAt: "Daallo Region",
    material: "Quartz",
    description: "Large quartz crystal used by early humans for tools.",
    image: "https://picsum.photos/id/117/800/600",
  },
  {
    slug: "shell-fossil",
    nameEn: "Marine Shell Fossil",
    category: "natural-history",
    era: "Miocene",
    foundAt: "Berbera Coast",
    description: "Fossilized marine shell, evidence of Somaliland's ancient sea.",
    image: "https://picsum.photos/id/115/800/600",
  },

  // ===== DIGITAL ARCHIVE (3 artifacts – digital assets) =====
  {
    slug: "interactive-map",
    nameEn: "Interactive Archaeological Map",
    category: "digital-archive",
    era: "2023",
    description: "A digital map showing all major archaeological sites in Somaliland.",
    image: "https://picsum.photos/id/96/800/600",
  },
  {
    slug: "3d-rock-art",
    nameEn: "3D Model of Laas Geel",
    category: "digital-archive",
    era: "2024",
    description: "A 3D reconstruction of the Laas Geel rock shelter, navigable online.",
    image: "https://picsum.photos/id/104/800/600",
  },
  {
    slug: "oral-history-video",
    nameEn: "Elder Testimony Video",
    category: "digital-archive",
    era: "2021",
    description: "Digitised video interview with a 95‑year‑old elder about pre‑independence life.",
    image: "https://picsum.photos/id/20/800/600",
  },
];

// ---------- Categories (with updated artifactSlugs) ----------
export const categories: Category[] = [
  {
    slug: "archaeology",
    name: "Archaeology",
    count: 42,
    description: "Discover the ancient history of Somaliland, from the Stone Age rock art of Laas Geel to medieval Islamic cities.",
    curator: "Dr. Ahmed Dualeh",
    curatorNote: "These artifacts tell the story of early human migration, trade, and belief systems in the Horn of Africa.",
    subcategories: ["All", "Stone Age", "Iron Age", "Medieval", "Islamic Era"],
    artifactSlugs: ["ancient-rock-art-panel", "dabqaad-incense-burner", "bronze-age-axe-head", "ancient-pottery-shards"],
  },
  {
    slug: "manuscripts",
    name: "Manuscripts",
    count: 28,
    description: "Islamic manuscripts, religious texts, and historical documents.",
    curator: "Prof. Fatima Jama",
    curatorNote: "These manuscripts demonstrate the rich scholarly tradition of the region.",
    subcategories: ["All", "Quranic", "Poetry", "Legal", "Scientific"],
    artifactSlugs: ["quran-manuscript-15th", "poetry-manuscript-sayyid", "legal-documents-19th"],
  },
  {
    slug: "photographs",
    name: "Photographs",
    count: 156,
    description: "Historical photographs documenting Somali life from the late 19th century onward.",
    curator: "Safia Abdi",
    curatorNote: "A visual journey through our recent history.",
    subcategories: ["All", "Colonial Era", "Independence", "Daily Life", "Portraits"],
    artifactSlugs: ["hargeisa-1950", "independence-celebration", "nomadic-caravan"],
  },
  {
    slug: "oral-history",
    name: "Oral History",
    count: 34,
    description: "Recorded testimonies, folk tales, and poetry preserving living memory.",
    curator: "Amina Warsame",
    curatorNote: "These voices connect us directly to our ancestors.",
    subcategories: ["All", "Folklore", "History", "Poetry", "Personal Testimony"],
    artifactSlugs: [], // Uses separate OralHistoryRecording[] not Artifact[]
  },
  {
    slug: "traditional-arts",
    name: "Traditional Arts",
    count: 67,
    description: "Somali handicrafts, weaving, jewelry, and decorative arts.",
    curator: "Hinda Farah",
    curatorNote: "Artistic expression reflects the creativity of the Somali people.",
    subcategories: ["All", "Jewelry", "Textiles", "Woodwork", "Metalwork"],
    artifactSlugs: ["silver-necklace", "woven-basket", "wooden-headrest"],
  },
  {
    slug: "natural-history",
    name: "Natural History",
    count: 23,
    description: "Fossils, minerals, and specimens from Somaliland's unique ecosystems.",
    curator: "Osman Diriye",
    curatorNote: "The natural world of Somaliland is as rich as its cultural heritage.",
    subcategories: ["All", "Fossils", "Minerals", "Flora", "Fauna"],
    artifactSlugs: ["fossilized-egg", "mineral-quartz", "shell-fossil"],
  },
  {
    slug: "library",
    name: "Library",
    count: 890,
    description: "Books, research papers, and digitized publications.",
    curator: "Prof. Abdi Ismail",
    curatorNote: "A reference hub for scholars and enthusiasts.",
    subcategories: ["All", "Books", "Research Papers", "Catalogs", "Manuscripts"],
    artifactSlugs: [], // Uses separate Publication[] not Artifact[]
  },
  {
    slug: "digital-archive",
    name: "Digital Archive",
    count: 1203,
    description: "Born-digital materials, online exhibitions, and multimedia resources.",
    curator: "Ahmed Hassan",
    curatorNote: "Bringing our collections to a global audience.",
    subcategories: ["All", "Photographs", "Videos", "3D Models", "Audio"],
    artifactSlugs: ["interactive-map", "3d-rock-art", "oral-history-video"],
  },
];

// ---------- Oral History Recordings (unchanged) ----------
export const oralHistoryRecordings: OralHistoryRecording[] = [
  {
    id: 1,
    speaker: "Amina Warsame",
    topic: "Folktales from the North",
    duration: "12:34",
    date: "2022-03-15",
    language: "Somali",
    category: "Folklore",
    transcript: "Long ago in the mountains of Somaliland, there was a clever fox...",
    audioUrl: "#",
  },
  {
    id: 2,
    speaker: "Ahmed Hassan",
    topic: "The 1960 Independence Celebration",
    duration: "8:21",
    date: "2021-11-20",
    language: "English",
    category: "History",
    transcript: "I remember the day we raised the flag, everyone was singing...",
    audioUrl: "#",
  },
  {
    id: 3,
    speaker: "Khadra Ali",
    topic: "Poetry of the Camel",
    duration: "15:07",
    date: "2023-01-10",
    language: "Somali",
    category: "Poetry",
    transcript: "Oh camel, the ship of the desert, your patience is legendary...",
    audioUrl: "#",
  },
];

// ---------- Publications (all using existing catalog.pdf) ----------
export const publications: Publication[] = [
  {
    id: 1,
    title: "Rock Art of Somaliland",
    author: "J. Smith",
    year: 2018,
    type: "Book",
    cover: "https://picsum.photos/id/20/200/300",
    pdf: "/pdfs/catalog.pdf",
  },
  {
    id: 2,
    title: "Medieval Trade Routes in the Horn",
    author: "A. Dualeh",
    year: 2020,
    type: "Research Paper",
    cover: "https://picsum.photos/id/119/200/300",
    pdf: "/pdfs/catalog.pdf",
  },
  {
    id: 3,
    title: "Museum Catalog 2024: Archaeology",
    author: "S. Abdi et al.",
    year: 2024,
    type: "Museum Catalog",
    cover: "https://picsum.photos/id/96/200/300",
    pdf: "/pdfs/catalog.pdf",
  },
];