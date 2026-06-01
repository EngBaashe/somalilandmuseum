import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Somaliland National Museum",
    short_name: "SNMuseum",
    description: "Preserving Somaliland's cultural heritage",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#4A7C59",
    icons: [
      {
        src: "/favicon_icons/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon_icons/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}