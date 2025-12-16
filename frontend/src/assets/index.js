import { FaInstagram, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const DATAPRICING = [
  {
    name: "Free",
    priceMonth: 0,
    note: "Hanya berlaku untuk 1 akun",
    features: ["Free for individual use", "Basic form", "Basic sites", "CateTin lifetime", "Basic custom"],
    trial: "Also free trial CateTin AI",
    button: "Sign Up",
  },
  {
    name: "Plus",
    priceMonth: 10,
    note: "Untuk tim kecil dan profesional untuk bekerja bersama",
    features: ["Unlimited collaborative blocks", "Unlimited file uploads", "Unlimited charts", "Custom form", "Custom sites"],
    trial: "Also free trial CatetTin AI",
    button: "Get Started",
  },
  {
    name: "Company",
    priceMonth: 50,
    note: "For growing businesses to streamline teamwork",
    features: ["Private team space", "Premium integration", "Domain verification", "Verify any page", "All unlock"],
    trial: "",
    button: "Start Here",
  },
];

export const DATAFOOTER = [
  {
    title: "Our Team",
    content: ["Ade Muchlisidin", "Irfan Nur Rasyidd", "Kayfa Asfa", "Maulana Fadzril"],
  },
  {
    title: "Download",
    content: ["Android", "Windows"],
  },
  {
    title: "Company",
    content: ["About Us", "CodeT Inc."],
  },
  {
    title: "CateTin",
    content: ["Personal", "Small Business"],
  },
];

export const DATASOSMED = [
  {
    name: "Instagram",
    link: "",
  },
  {
    name: "Twitter",
    link: "",
  },
  {
    name: "Github",
    link: "",
  },
];

export const DATANOTES = [
  {
    note_id: "n1",
    user_id: "u101",
    title: "Belajar React",
    created: new Date("2025-08-20T10:15:00Z").toISOString(),
    modified: new Date("2025-08-20T11:00:00Z").toISOString(),
    content: "Belajar React dasar dan membuat komponen sederhana.",
    folder: "Programming",
    image: "https://kinsta.com/wp-content/uploads/2023/04/react-must-be-in-scope-when-using-jsx.jpg",
    icon: "📕",
  },
  {
    note_id: "n2",
    user_id: "u101",
    title: "Mengenal TailwindCSS",
    created: new Date("2025-08-21T09:30:00Z").toISOString(),
    modified: new Date("2025-08-21T10:45:00Z").toISOString(),
    content: "Catatan tentang TailwindCSS utility-first framework.",
    folder: "Frontend",
    image: "https://wpdean.com/wp-content/uploads/2024/05/how-to-use-tailwind.jpg",
    icon: "📘",
  },
  {
    note_id: "n3",
    user_id: "u102",
    title: "Node.js REST API",
    created: new Date("2025-08-22T08:00:00Z").toISOString(),
    modified: new Date("2025-08-22T08:30:00Z").toISOString(),
    content: "Belajar Node.js RESTful API bersama Express.",
    folder: "Backend",
    image: "https://bs-uploads.toptal.io/blackfish-uploads/components/open_graph_image/10227551/og_image/optimized/secure-rest-api-in-nodejs-18f43b3033c239da5d2525cfd9fdc98f.png",
    icon: "📙",
  },
  {
    note_id: "n4",
    user_id: "u103",
    title: "Ide Project Todo List",
    created: new Date("2025-08-22T12:15:00Z").toISOString(),
    modified: new Date("2025-08-22T13:00:00Z").toISOString(),
    content: "Mencatat ide project aplikasi todo list.",
    folder: "Ideas",
    image: "https://cdn.dribbble.com/userupload/6362852/file/original-9a19d65fa8725eb118ef2c7aa71a5b9a.png?format=webp&resize=400x300&vertical=center",
    icon: "📓",
  },
];

export const DATAFOLDER = [
  {
    id: 1,
    name: "Personal Task",
    icon: "👤",
  },
  {
    id: 2,
    name: "Daily Task",
    icon: "📋",
  },
  {
    id: 3,
    name: "Watchlist",
    icon: "🎬",
  },
];
