export const COMPANY = {
  name: "Arsi Technology Group",
  legalName: "Arsi Technology Group LLC",
  tagline: "Your Complete Technology Partner for Business Success",
  description:
    "We build, secure and manage technology for small businesses and care providers across Minnesota: websites, IT and security, and compliance.",
  location: "Minnesota",
  email: "arsitechgroup@gmail.com",
  founded: "2024",
  linkedin: "https://www.linkedin.com/in/moyata-ebisso",
  founder: {
    name: "Moyata Ebisso",
    title: "Founder & Lead Engineer",
    credentials: "M.S. in Electrical & Computer Engineering",
    email: "arsitechgroup@gmail.com",
    linkedin: "https://www.linkedin.com/in/moyata-ebisso",
  },
  mission:
    "We focus on affordable tech for local businesses — websites, hosting, and fractional IT — with HIPAA Healthcare as our flagship specialty. One bundled monthly fee. One human to contact. Small operators get enterprise-quality tech without the enterprise bill.",
  vision:
    "To be Minnesota's go-to technology partner for small and local businesses — restaurants, group homes, clinics, transport companies, nonprofits — known for clear pricing, real human support, and honest scope.",
};

export const CORE_VALUES = [
  {
    title: "Technical Excellence",
    description: "We don't just document compliance — we implement the actual technical controls.",
  },
  {
    title: "Accessibility",
    description: "Enterprise-quality services should be available to small businesses at affordable prices.",
  },
  {
    title: "Community Connection",
    description: "We understand the communities we serve through cultural awareness and relationships.",
  },
  {
    title: "Integrity",
    description: "We protect sensitive data and maintain trust. There are no shortcuts.",
  },
  {
    title: "Education",
    description: "We empower our clients with knowledge, ensuring they understand their systems and can make informed decisions.",
  },
];

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavLink[];
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Security & IT", href: "/security" },
  { label: "Solutions", href: "/solutions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  company: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Track Record", href: "/track-record" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Waji Professional Websites", href: "https://wajiiwebsites.com", external: true },
    { label: "Security & IT", href: "/security" },
    { label: "Security Readiness Check", href: "/readiness-check" },
    { label: "HIPAA Compliance", href: "/services#hipaa" },
    { label: "Business IT", href: "/services#business-it" },
  ],
  resources: [
    { label: "HIPAA Explained", href: "/hipaa-explained" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};

export const ABOUT_VALUES = [
  {
    title: "Expertise",
    description: "Advanced engineering education combined with hands-on experience across healthcare, utility, and small-business technology.",
  },
  {
    title: "Partnership",
    description: "We're not just vendors — we're your long-term technology partner invested in your success.",
  },
  {
    title: "Simplicity",
    description: "We translate complex technology into clear, actionable solutions you can understand.",
  },
  {
    title: "Security",
    description: "Your data and systems are protected with enterprise-grade security practices.",
  },
];

export const FOUNDER_EDUCATION = [
  {
    degree: "M.S. in Electrical & Computer Engineering",
    school: "University of St. Thomas",
    location: "St. Paul, MN",
    date: "Dec. 2025",
    gpa: "3.8/4.0",
    focus: "Embedded Intelligent Systems",
  },
  {
    degree: "B.S. in Computer Science",
    school: "University of Minnesota Twin Cities",
    location: "Minneapolis, MN",
    date: "May 2024",
    minor: "Management (Carlson School of Management)",
  },
  {
    degree: "Document of Completion in Computer Science",
    school: "Stanford University",
    location: "Summer Session 2019",
    courses: "Client-Side Internet Tech, Intro to High-Performance Computing, Calculus",
  },
];

export const FOUNDER_SKILLS = {
  languages: ["Python", "JavaScript", "C", "C++", "Java", "SQL", "C#"],
  tools: ["MATLAB", "Keil uVision", "Supabase", "Linux", "Git", "Docker", "React", "Firebase", "Agile Methodology"],
  mlAi: ["scikit-learn", "TensorFlow Lite", "pandas", "NumPy", "matplotlib", "OpenCV"],
  coursework: [
    "Machine Learning",
    "Wireless Sensor Networks",
    "Real-Time Digital Signal Processing",
    "Embedded & Cyber Physical Systems",
    "Introduction to Cybersecurity",
    "Operating Systems",
    "Software Engineering",
    "Computer Networks",
    "Database Systems",
    "Data Structures & Algorithms",
  ],
};

export const BUSINESS_TYPES = [
  "Healthcare",
  "Professional Services",
  "Retail",
  "Startup",
  "Other",
];

export const SERVICE_INTERESTS = [
  "I need a website (Waji)",
  "Security Readiness Check",
  "Tech Rescue (computer fixes)",
  "I'm a healthcare provider, need HIPAA compliance",
  "I need IT consulting / general tech help",
  "Not sure — I want to talk",
];

export const HIPAA_SERVICE_INTEREST = "I'm a healthcare provider, need HIPAA compliance";
