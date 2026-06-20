// app/virtual-tour/data.ts
import { Room, Artifact } from "@/app/virtual-tour/types";

export const rooms: Room[] = [
  {
    id: "prehistoric",
    name: "Prehistoric Gallery",
    description: "Rock art, fossils, and the dawn of human civilisation.",
    longDescription:
      "Explore one of the richest collections of prehistoric rock art in the Horn of Africa. See the famous Laas Geel paintings, ancient stone tools, and early human fossils that tell the story of our ancestors.",
    image:
      "https://images.unsplash.com/photo-1564334099228-2f6e5b9f2c9d?w=1200&h=800&fit=crop",
  },
  {
    id: "medieval",
    name: "Medieval Kingdoms",
    description: "Sultanates, trade routes, and Islamic heritage.",
    longDescription:
      "Journey through the golden age of Somali sultanates. This hall showcases illuminated Qurans, copper coins from the Adal Sultanate, and artifacts from ancient trade networks linking Africa, Arabia, and India.",
    image:
      "https://images.unsplash.com/photo-1598524376838-5c2f5a3d2b0f?w=1200&h=800&fit=crop",
  },
  {
    id: "ethnographic",
    name: "Ethnographic Hall",
    description: "Traditional nomadic life, crafts, and everyday objects.",
    longDescription:
      "Experience the rich material culture of Somali nomads. From woven tents and camel saddles to intricate jewellery and coffee rituals, this gallery celebrates living traditions.",
    image:
      "https://images.unsplash.com/photo-1566212014872-5c43fa2433c4?w=1200&h=800&fit=crop",
  },
  {
    id: "contemporary",
    name: "Contemporary Somaliland",
    description: "Modern art, independence, and national identity.",
    longDescription:
      "Dive into modern Somali expression through paintings, sculptures, and multimedia works. This space also honours the struggle for independence and the resilience of the Somali people.",
    image:
      "https://images.unsplash.com/photo-1566140967404-b8b1f1c3d2a8?w=1200&h=800&fit=crop",
  },
];

export const artifacts: Artifact[] = [
  {
    id: "laasgeel",
    name: "Laas Geel Rock Painting",
    description:
      "One of the oldest rock art sites in Africa, depicting cattle and human figures.",
    image:
      "https://images.unsplash.com/photo-1564334099228-2f6e5b9f2c9d?w=600&h=450&fit=crop",
    year: "5,000 years old",
  },
  {
    id: "quran",
    name: "Ancient Quran Manuscript",
    description:
      "A beautifully illuminated Quran from the 15th century, brought from Harar.",
    image:
      "https://images.unsplash.com/photo-1598524376838-5c2f5a3d2b0f?w=600&h=450&fit=crop",
    year: "1450 CE",
  },
  {
    id: "nomad_tent",
    name: "Nomad Aqal (Tent)",
    description:
      "Traditional portable home of the Somali nomads, made of woven grass and cloth.",
    image:
      "https://images.unsplash.com/photo-1566212014872-5c43fa2433c4?w=600&h=450&fit=crop",
    year: "20th century",
  },
  {
    id: "independence",
    name: "Independence Flag",
    description: "The first Somaliland flag raised on May 18, 1991.",
    image:
      "https://images.unsplash.com/photo-1566140967404-b8b1f1c3d2a8?w=600&h=450&fit=crop",
    year: "1991",
  },
];