const SKILLS = [
  { icon: "⌘", label: "HTML5", category: "tech" },
  { icon: "◈", label: "CSS3", category: "tech" },
  { icon: "JS", label: "JavaScript", category: "tech" },
  { icon: "⚛", label: "React", category: "tech" },
  { icon: "◎", label: "Redux", category: "tech" },
  { icon: "◇", label: "Node.js", category: "tech" },
  { icon: "⬡", label: "Express", category: "tech" },
  { icon: "◉", label: "MongoDB", category: "tech" },
  { icon: "⚡", label: "REST APIs", category: "tech" },
  { icon: "▣", label: "Supabase", category: "tech" },
  { icon: "Git", label: "Git & GitHub", category: "tech" },
  { icon: "◆", label: "TypeScript", category: "tech" },
  { icon: "▤", label: "Responsive UI", category: "tech" },
  { icon: "◐", label: "JWT Auth", category: "tech" },
  { icon: "✦", label: "EmailJS", category: "tech" },
  { icon: "◧", label: "Figma to Code", category: "tech" },
  { icon: "💡", label: "Problem Solving", category: "soft" },
  { icon: "💬", label: "Communication", category: "soft" },
  { icon: "👥", label: "Team Leadership", category: "soft" },
  { icon: "📚", label: "Mentoring", category: "soft" },
  { icon: "⏱", label: "Time Management", category: "soft" },
  { icon: "🎯", label: "Attention to Detail", category: "soft" },
  { icon: "🔄", label: "Adaptability", category: "soft" },
  { icon: "✓", label: "Critical Thinking", category: "soft" },
];

const CAROUSEL_PROJECTS = [
  { title: "Basket", tech: "React + Redux", desc: "E-commerce with cart flows and product management." },
  { title: "UrbanGate", tech: "Supabase + React", desc: "Property gateway with auth and real-time dashboards." },
  { title: "NovaCart", tech: "MERN Stack", desc: "Full-stack shopping with admin and secure APIs." },
  { title: "Portfolio UI", tech: "HTML + CSS + JS", desc: "Premium animated portfolio with glassmorphism design." },
  { title: "API Dashboard", tech: "Node + Express", desc: "Analytics dashboard with REST integration." },
  { title: "LearnHub", tech: "React", desc: "Educational platform for programming courses." },
];

const TESTIMONIALS = [
  {
    quote: "Ebtehal delivered a stunning frontend that exceeded our expectations. Her attention to detail and communication made the project seamless.",
    author: "Client — E-commerce Startup",
    role: "Freelance Project",
  },
  {
    quote: "As a mentor, she breaks down complex concepts with clarity. Our students consistently rate her sessions as the most impactful.",
    author: "Code Way Team",
    role: "Technical Training",
  },
  {
    quote: "Professional, fast, and technically sharp. She transformed our designs into a polished, performant React application.",
    author: "Product Manager",
    role: "SaaS Product",
  },
  {
    quote: "Her full-stack expertise helped us ship NovaCart on time with a beautiful UI and reliable backend architecture.",
    author: "Startup Founder",
    role: "MERN Project",
  },
];

const TYPING_PHRASES = [
  "MERN Stack Developer crafting elegant digital products.",
  "Building refined interfaces with React & modern CSS.",
  "Engineering scalable APIs with Node.js & MongoDB.",
  "Mentoring the next generation of developers.",
];

/* EmailJS — replace with your credentials from https://www.emailjs.com */
const EMAILJS_CONFIG = {
  publicKey: "YOUR_PUBLIC_KEY",
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
};
