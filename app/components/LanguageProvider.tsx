// app/components/LanguageProvider.tsx
"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "so" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.museum": "Museum",
    "nav.collections": "Collections",
    "nav.visit": "Visit",
    "nav.news": "News & Events",
    "nav.about": "About",
    "nav.history": "History",
    "nav.team": "Team",
    "nav.events": "Events",
    "hero.title": "Preserving Somaliland's Heritage",
    "hero.subtitle": "Discover thousands of years of history, culture, and tradition at the National Museum of Somaliland.",
    "hero.cta": "Plan Your Visit",
    "featured.title": "Featured Artifacts",
    "featured.viewAll": "View All Collections",
    "welcome.title": "Welcome to the Somaliland National Museum",
    "welcome.text": "Located in the heart of Hargeisa, our museum is dedicated to preserving and showcasing the rich cultural heritage of Somaliland. From ancient rock art to contemporary artifacts, explore the story of our nation.",
    "news.title": "News & Updates",
    "news.readMore": "Read More",
    "visit.cta": "Plan Your Visit",
    "footer.address": "Independence Avenue, Hargeisa, Somaliland",
    "footer.quickLinks": "Quick Links",
    "footer.copyright": "© {year} Somaliland National Museum. All rights reserved.",
    "collections.title": "Our Collections",
    "collections.search": "Search artifacts...",
    "collections.all": "All",
    "visit.hours.title": "Opening Hours",
    "visit.tickets.title": "Ticket Prices",
    "visit.location.title": "Location",
    "contact.title": "Contact Us",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send Message",
    // Somali translations (simplified)
  },
  so: {
    "nav.home": "Bogga Hore",
    "nav.museum": "Matxafka",
    "nav.collections": "Ururinta",
    "nav.visit": "Boogo",
    "nav.news": "Warka & Dhacdooyinka",
    "nav.about": "Ku Saabsan",
    "nav.history": "Taariikhda",
    "nav.team": "Kooxda",
    "nav.events": "Dhacdooyinka",
    "hero.title": "Ilaalinta Hiddaha Somaliland",
    "hero.subtitle": "Ka hel taariikhda, dhaqanka, iyo caadooyinka kunoolka sano Matxafka Qaranka Somaliland.",
    "hero.cta": "Qorshee Booqashadaada",
    "featured.title": "Raad-raaca Farshaxanka",
    "featured.viewAll": "Eeg Dhammaan Ururinta",
    "welcome.title": "Ku soo dhawoow Matxafka Qaranka Somaliland",
    "welcome.text": "Waxaan kugu yaalnaa wadnaha Hargeysa, matxafkeennu wuxuu u heellan yahay ilaalinta iyo soo bandhigida hiddaha qani ah ee Somaliland. Laga soo bilaabo farshaxanka dhagaxa qadiimiga ah ilaa raad-raaca casriga ah, ka hel sheekada qarankeena.",
    "news.title": "Wararka & Cusbooneysiinta",
    "news.readMore": "Akhri Dheeraad",
    "visit.cta": "Qorshee Booqashadaada",
    "footer.address": "Jidka Madaxbannaanida, Hargeysa, Somaliland",
    "footer.quickLinks": "Xiriirinta Degdega ah",
    "footer.copyright": "© {year} Matxafka Qaranka Somaliland. Xuquuqda oo dhan way dhawrsan tahay.",
    "collections.title": "Ururinteena",
    "collections.search": "Raadi raad-raacyada...",
    "collections.all": "Dhammaan",
    "visit.hours.title": "Saacadaha Furitaanka",
    "visit.tickets.title": "Qiimaha Tigidhada",
    "visit.location.title": "Goobta",
    "contact.title": "Nala Soo Xiriir",
    "contact.name": "Magaca",
    "contact.email": "Emailka",
    "contact.message": "Fariinta",
    "contact.send": "Dir Fariinta",
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.museum": "المتحف",
    "nav.collections": "المجموعات",
    "nav.visit": "الزيارة",
    "nav.news": "الأخبار والفعاليات",
    "nav.about": "عن المتحف",
    "nav.history": "التاريخ",
    "nav.team": "الفريق",
    "nav.events": "الفعاليات",
    "hero.title": "الحفاظ على تراث صوماليلاند",
    "hero.subtitle": "اكتشف آلاف السنين من التاريخ والثقافة والتقاليد في المتحف الوطني لصوماليلاند.",
    "hero.cta": "خطط لزيارتك",
    "featured.title": "القطع الأثرية المميزة",
    "featured.viewAll": "عرض جميع المجموعات",
    "welcome.title": "مرحباً بكم في المتحف الوطني لصوماليلاند",
    "welcome.text": "يقع متحفنا في قلب هرجيسا، وهو مكرس للحفاظ على التراث الثقافي الغني لصوماليلاند وعرضه. من الفن الصخري القديم إلى القطع الأثرية المعاصرة، اكتشف قصة أمتنا.",
    "news.title": "الأخبار والتحديثات",
    "news.readMore": "اقرأ المزيد",
    "visit.cta": "خطط لزيارتك",
    "footer.address": "شارع الاستقلال، هرجيسا، صوماليلاند",
    "footer.quickLinks": "روابط سريعة",
    "footer.copyright": "© {year} المتحف الوطني لصوماليلاند. جميع الحقوق محفوظة.",
    "collections.title": "مجموعاتنا",
    "collections.search": "ابحث في القطع الأثرية...",
    "collections.all": "الكل",
    "visit.hours.title": "ساعات العمل",
    "visit.tickets.title": "أسعار التذاكر",
    "visit.location.title": "الموقع",
    "contact.title": "اتصل بنا",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "الرسالة",
    "contact.send": "إرسال الرسالة",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    const translation = translations[language]?.[key];
    if (!translation) {
      // Fallback to English if translation missing
      return translations.en[key] || key;
    }
    // Handle dynamic replacements like {year}
    return translation.replace("{year}", new Date().getFullYear().toString());
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}