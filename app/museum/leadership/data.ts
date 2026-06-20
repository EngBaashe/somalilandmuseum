// app/museum/leadership/data.ts
import { FaUserTie, FaUniversity, FaBook, FaArchive, FaShieldAlt } from "react-icons/fa";
import { GiDiploma, GiLaurelCrown } from "react-icons/gi";

export const leadership = [
  {
    name: "DG. Abdirizak Mohamed Farah (Gaafo)",
    title: "Director General",
    department: "Executive Office",
    bio: "Leads national preservation strategy, exhibition planning, and institutional partnerships focused on Somaliland artifacts.",
    imageUrl: "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/Abdirizak%20Mohamed%20Farah.jpg",
    icon: FaUserTie,
  },
  {
    name: "Usaama Mohamed Saleban",
    title: "Deputy Director",
    department: "Collections & Education",
    bio: "Coordinates collections, education programs, and community outreach connecting young audiences with cultural heritage.",
    imageUrl: "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/Usaama%20Mohamed%20Saleban.jpg",
    icon: FaArchive,
  },
  {
    name: "Dr. Ahmed Dualeh",
    title: "Deputy Director - Research",
    department: "Curatorial & Research",
    bio: "Dr. Dualeh holds a PhD in Archaeology from the University of London. He has over 20 years of experience in heritage management and has led major excavation projects across Somaliland.",
    imagePlaceholder: "👨‍🏫",
    icon: FaUserTie,
  },
  {
    name: "Prof. Fatima Jama",
    title: "Head of Ethnography",
    department: "Collections",
    bio: "Professor of Ethnography at University of Hargeisa. She specializes in Somali nomadic material culture and has published extensively on traditional crafts.",
    imagePlaceholder: "👩‍🏫",
    icon: FaArchive,
  },
  {
    name: "Eng. Mohamed Hersi",
    title: "Head of Operations",
    department: "Facilities & Administration",
    bio: "Civil engineer with 15 years of experience managing cultural infrastructure projects. He oversaw the museum's 2024 renovation.",
    imagePlaceholder: "👨‍🔧",
    icon: FaShieldAlt,
  },
  {
    name: "Safia Abdi",
    title: "Head of Education",
    department: "Public Programs",
    bio: "Former teacher and curriculum developer, she leads school outreach and community engagement initiatives.",
    imagePlaceholder: "👩‍🏫",
    icon: FaBook,
  },
  {
    name: "Osman Diriye",
    title: "Chief Curator",
    department: "Archaeology & History",
    bio: "Specialist in pre-Islamic rock art and medieval Somali kingdoms. He curated the Laas Geel gallery.",
    imagePlaceholder: "👨‍🎨",
    icon: GiLaurelCrown,
  },
  {
    name: "Hinda Farah",
    title: "Head of Conservation",
    department: "Preservation Lab",
    bio: "Trained at ICCROM (Italy), she leads the restoration of manuscripts and organic artifacts.",
    imagePlaceholder: "👩‍🔬",
    icon: GiDiploma,
  },
];

export const board = [
  { name: "Hon. Yasmin Mohamed", role: "Chairperson", background: "Former Minister of Culture" },
  { name: "Sultan Abdirahman Kalil", role: "Vice Chairperson", background: "Traditional leader, heritage advocate" },
  { name: "Prof. Abdi Ismail", role: "Secretary", background: "Historian, University of Hargeisa" },
  { name: "Amina Warsame", role: "Treasurer", background: "Economist, cultural philanthropist" },
];