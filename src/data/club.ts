export interface TeamMember {
  name: string;
  role: string;
  group: "core" | "design" | "volunteer";
  handle: string;
  profileUrl: string;
  avatarUrl: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  label: string;
  color: string;
}

export interface BrandSwatch {
  name: string;
  token: string;
  hex: string;
  rgb: string;
  usage: string;
}

export const CLUB_META = {
  name: "FOSS Club",
  shortName: "FOSS Club GECS",
  college: "Government Engineering College, Sheikhpura",
  location: "Sheikhpura, Bihar, India",
  coordinates: "25.1340° N, 85.8535° E",
  established: "August 2025",
  chapterUrl: "https://fossunited.org/c/gec-sheikhpura/",
  rssUrl: "https://fossunited.org/c/gec-sheikhpura/rss.xml",
  license: "CC-BY-SA 4.0",
  tagline: "Build openly. Ship in public.",
  description:
    "The student-run Free and Open Source Software community at Government Engineering College, Sheikhpura — hosting Linux installfests, Git labs, GSoC roadmaps, and Digital Commons talks.",
};

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Rohit Kumar", role: "Core Team Member", group: "core", handle: "fossrohit", profileUrl: "https://fossunited.org/u/fossrohit", avatarUrl: "https://fossunited.org/files/profile_acp01ko7987ec2367ec236.webp" },
  { name: "Prit Kumar", role: "Core Team Member", group: "core", handle: "pritkr", profileUrl: "https://fossunited.org/u/pritkr", avatarUrl: "https://fossunited.org/files/profile_7alrd5i3p9f3bdb9.webp" },
  { name: "Kshitij Kumar", role: "Core Team Member", group: "core", handle: "kshitij_kumar", profileUrl: "https://fossunited.org/u/kshitij_kumar", avatarUrl: "https://fossunited.org/files/profile_89qg3hh0ure10ba1e10ba1.webp" },
  { name: "Shiivam", role: "Core Team Member", group: "core", handle: "heyshiivam", profileUrl: "https://fossunited.org/u/heyshiivam", avatarUrl: "https://fossunited.org/files/profile_96ion9q6fl7107e87107e8.webp" },
  { name: "Abhijeet Bharti", role: "Core Team Member", group: "core", handle: "abhijeetb0", profileUrl: "https://fossunited.org/u/abhijeetb0", avatarUrl: "https://fossunited.org/files/profile_b6o23t4t8ud97fedd97fed.webp" },
  { name: "Deepak Mishra", role: "Core Team Member", group: "core", handle: "deepak_mishra19", profileUrl: "https://fossunited.org/u/deepak_mishra19", avatarUrl: "https://fossunited.org/files/profile_f6s7naa106ec6920ec6920.webp" },
  { name: "Sudhanshu Kumar", role: "Graphic Designer", group: "design", handle: "sudhanshu", profileUrl: "https://fossunited.org/u/sudhanshu", avatarUrl: "https://fossunited.org/files/profile_25rs85jeleef0373.webp" },
  { name: "Gungun Kumari", role: "Volunteer", group: "volunteer", handle: "gungun_kumari", profileUrl: "https://fossunited.org/u/gungun_kumari", avatarUrl: "https://fossunited.org/files/profile_7rrvaqi7ub9288f1.webp" },
  { name: "Dipak Kumar", role: "Volunteer", group: "volunteer", handle: "dipak_kumar", profileUrl: "https://fossunited.org/u/dipak_kumar", avatarUrl: "https://fossunited.org/files/profile_cpms66snrub6231d.webp" },
  { name: "Mausam Kumar", role: "Volunteer", group: "volunteer", handle: "mausam_kumar", profileUrl: "https://fossunited.org/u/mausam_kumar", avatarUrl: "https://fossunited.org/files/profile_6rldq6lpobc0446b.webp" },
  { name: "Khushi Kumari", role: "Volunteer", group: "volunteer", handle: "khushi_kumari", profileUrl: "https://fossunited.org/u/khushi_kumari", avatarUrl: "https://fossunited.org/files/profile_4jn5qjqsea4e69244e6924.webp" },
  { name: "Jyoti Kumari", role: "Volunteer", group: "volunteer", handle: "jyoti_kumari", profileUrl: "https://fossunited.org/u/jyoti_kumari", avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocI2JexDTOt-za8A7AmcJ8kNnBrIgJiyFDQCdWaTNvlRp3Gho7OI=s96-c" },
  { name: "Prince Kumar", role: "Volunteer", group: "volunteer", handle: "prince_kumar123", profileUrl: "https://fossunited.org/u/prince_kumar123", avatarUrl: "https://avatars.githubusercontent.com/u/311738980?v=4" },
  { name: "Pratyaksh Kumar", role: "Volunteer", group: "volunteer", handle: "pratyaksh_kumar", profileUrl: "https://fossunited.org/u/pratyaksh_kumar", avatarUrl: "https://fossunited.org/files/profile_dlulgaht0v141de8.webp" },
  { name: "Jeba Araji", role: "Volunteer", group: "volunteer", handle: "jeba_araji", profileUrl: "https://fossunited.org/u/jeba_araji", avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocKF-K2vwzCqEP2AdMLvdc6oXw4Gj8Jjluu9T4NO1sVc9JJSBMI=s96-c" },
  { name: "MD Arif", role: "Volunteer", group: "volunteer", handle: "md_arif", profileUrl: "https://fossunited.org/u/md_arif", avatarUrl: "https://fossunited.org/files/profile_8bu4ihpiio35d27935d279.webp" },
  { name: "Aniket Maurya", role: "Volunteer", group: "volunteer", handle: "aniket_maurya", profileUrl: "https://fossunited.org/u/aniket_maurya", avatarUrl: "https://fossunited.org/files/profile_9q198m2m2t89209f89209f.webp" },
  { name: "Mithi Kumari", role: "Volunteer", group: "volunteer", handle: "mithi_kumari", profileUrl: "https://fossunited.org/u/mithi_kumari", avatarUrl: "https://fossunited.org/files/profile_2egi17407eefa7feefa7fe.webp" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Telegram", handle: "@fossclubgecsheikhpura", url: "https://t.me/fossclubgecsheikhpura", label: "Fastest campus announcements & Q&A", color: "#38bdf8" },
  { name: "Matrix", handle: "@fossclubgecsheikhpura:matrix.org", url: "https://matrix.to/#/@fossclubgecsheikhpura:matrix.org", label: "Federated, open-protocol club chat", color: "#22b34f" },
  { name: "Mastodon", handle: "@fossclubgec", url: "https://mastodon.social/@fossclubgec", label: "Follow us on the Fediverse", color: "#818cf8" },
  { name: "LinkedIn", handle: "company/fossclubgecsheikhpura", url: "https://www.linkedin.com/company/fossclubgecsheikhpura", label: "Event recaps & speaker spotlights", color: "#60a5fa" },
  { name: "Instagram", handle: "@fossclubgecsheikhpura", url: "https://www.instagram.com/fossclubgecsheikhpura/", label: "Posters, reels & campus snapshots", color: "#f472b6" },
  { name: "X / Twitter", handle: "@FOSSClubGECS", url: "https://x.com/FOSSClubGECS", label: "Live threads & open-source news", color: "#e5e7eb" },
];

export const PILLARS = [
  {
    code: "01",
    title: "Git & Open Source",
    icon: "git",
    summary: "Hands-on labs covering version control, branching, pull requests, issue triage, and upstream collaboration.",
    tags: ["Git", "GitHub", "PR Workflow", "Licenses"],
    accent: "green",
  },
  {
    code: "02",
    title: "Linux & Computing Freedom",
    icon: "terminal",
    summary: "Regular Linux Installation Parties helping students safely dual-boot, script the shell, and own their dev environment.",
    tags: ["Fedora", "Ubuntu", "Bash", "Self-Hosting"],
    accent: "cyan",
  },
  {
    code: "03",
    title: "GSoC & Tech Careers",
    icon: "rocket",
    summary: "Peer-led roadmaps on Google Summer of Code organisations, fellowships, grants, and building public proof of work.",
    tags: ["GSoC", "Fellowships", "Mentorship", "Careers"],
    accent: "lime",
  },
  {
    code: "04",
    title: "Digital Commons & Public AI",
    icon: "sparkles",
    summary: "Deep discussions with communities like BODHYA on open-source agentic AI, public digital goods, and open knowledge.",
    tags: ["Agentic AI", "Open Weights", "BODHYA", "DPI"],
    accent: "terracotta",
  },
];

export const BRAND_SWATCHES: BrandSwatch[] = [
  { name: "FOSS Green", token: "--brand", hex: "#22B34F", rgb: "34, 179, 79", usage: "Primary logo tile, active accents, primary CTAs" },
  { name: "Terminal Lime", token: "--brand-bright", hex: "#4ADE80", rgb: "74, 222, 128", usage: "Highlights, hover states, status pulses" },
  { name: "Deep Charcoal", token: "--brand-charcoal", hex: "#1E1E1E", rgb: "30, 30, 30", usage: "Logo dark tiles, light-mode primary ink" },
  { name: "Obsidian Canvas", token: "--bg", hex: "#06090C", rgb: "6, 9, 12", usage: "Dark-mode background & terminal chrome" },
  { name: "Bihar Terracotta", token: "--accent-terracotta", hex: "#B85F4D", rgb: "184, 95, 77", usage: "Cultural spotlight accents & special posters" },
  { name: "Warm Ochre", token: "--accent-ochre", hex: "#E0B26D", rgb: "224, 178, 109", usage: "Editorial highlights paired with terracotta" },
];

export const CLUB_TIMELINE = [
  {
    date: "August 2025",
    title: "Chapter Founded",
    detail: "FOSS Club launches at Government Engineering College, Sheikhpura as an affiliated FOSS United chapter.",
  },
  {
    date: "September – October 2025",
    title: "First Workshops",
    detail: "Kicked off with Introduction to FOSS and our inaugural hands-on Git & GitHub lab in Seminar Hall.",
  },
  {
    date: "December 2025 – April 2026",
    title: "Installfests & GSoC Season",
    detail: "Hosted two Linux Installation Parties, Open Source Careers in the Auditorium, and GSoC org deep-dives.",
  },
  {
    date: "July 2026",
    title: "Digital Commons & Public AI",
    detail: "Collaborated with BODHYA & FOSS United on open-source agentic AI paired with Bihar-inspired visual identity.",
  },
  {
    date: "December 2026",
    title: "12 Events & Growing",
    detail: "18 active organisers & volunteers mentoring the next batch of freshmen, contributors, and GSoC applicants.",
  },
];

export const FAQS = [
  {
    q: "Do I need prior coding or Linux experience to join?",
    a: "Not at all. Most of our sessions — from Introduction to FOSS to Linux Installation Parties — are designed specifically for complete beginners across every engineering branch.",
  },
  {
    q: "Is there any membership fee?",
    a: "Zero fees, forever. Every workshop, meetup, talk, and installfest hosted by FOSS Club GEC Sheikhpura is completely free and open to all students.",
  },
  {
    q: "How can I add an event or edit this website?",
    a: "This site is powered by Astro Content Collections. Every event and guide is a single Markdown file inside `src/content/` — fork the repo, add a `.md` file, and open a pull request!",
  },
  {
    q: "Where do event announcements go out first?",
    a: "Announcements go out on our Telegram group, Matrix room, Instagram, and automatically via our official FOSS United chapter RSS feed.",
  },
  {
    q: "How do I become a volunteer or core organiser?",
    a: "Show up to a couple of sessions, help a classmate debug Git or install Linux, or volunteer with design, docs, or website PRs. We welcome consistent builders.",
  },
];

export function memberInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
export const PROJECTS = [
  {
    title: "FOSS Club Website",
    author: "Rohit Kumar",
    repo: "fossism/fossclubgecsheikhpura-site",
    summary: "Club events, projects and learning resources for GEC Sheikhpura",
    stack: ["Astro", "Tailwind CSS", "TypeScript"],
  },
  {
    title: "Listbrew",
    author: "Prit Kumar",
    repo: "pritkr/listbrew",
    summary: "Real-time sync from Frappe to listmonk",
  },
  {
    title: "BEUConnect",
    author: "Prit Kumar",
    repo: "pritkr/beuConnect",
    summary: "BEU syllabi, past papers and results",
  },
  {
    title: "GEC Sheikhpura Archive",
    author: "Kshitij",
    repo: "kshitij-workshop/gec-sheikhpura-archive",
    summary: "A community photo archive of campus life",
  },
  {
    title: "Laptop Finder",
    author: "Rohit Kumar",
    repo: "fossism/laptop-finder",
    summary: "Laptop picks by budget and use case",
  },
  {
    title: "OpenQR Generator",
    author: "Rohit Kumar",
    repo: "fossism/openqr",
    summary: "Private QR codes generated in your browser",
  },
  {
    title: "Mess Management System",
    author: "Shiivam",
    repo: "heyshiivam556/mess-management-system",
    summary: "A web app for managing daily mess operations",
    stack: ["React", "Vite", "Firebase"],
  },
];
