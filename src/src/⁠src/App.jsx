import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  updateDoc,
  addDoc,
  onSnapshot
} from 'firebase/firestore';
import {
  Shield,
  Terminal,
  Lock,
  Unlock,
  CheckCircle,
  BookOpen,
  Award,
  Flame,
  Zap,
  Search,
  Bookmark,
  ChevronDown,
  Copy,
  Check,
  Upload,
  ExternalLink,
  User,
  LogOut,
  LogIn,
  Settings,
  Bell,
  Plus,
  Edit3,
  Eye,
  Menu,
  X,
  Download,
  RefreshCw,
  AlertTriangle,
  MessageCircle,
  Play,
  Sparkles,
  Clock,
  ShieldAlert,
  ArrowLeft,
  Trophy,
  Send,
  Key
} from 'lucide-react';

// ============================================================================
// 1. FIREBASE INITIALIZATION (OUTSIDE COMPONENT)
// ============================================================================
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
const app = firebaseConfig ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'shanhacks-default';

// ============================================================================
// 1B. EMAIL-BOUND UNIQUE UNLOCK CODE ENGINE
// ============================================================================
const SHAN_UNLOCK_SECRET = 'SHANHACKS_913_CYBER_LOCK';

const generateShanUnlockCode = (email, planId = 'ALL') => {
  if (!email || !email.trim()) return '';
  const raw = `${email.trim().toLowerCase()}|${planId}|${SHAN_UNLOCK_SECRET}`;
  let h1 = 5381;
  let h2 = 52711;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 = (h1 * 33) ^ ch;
    h2 = (h2 * 33) ^ ch;
  }
  const p1 = (h1 >>> 0).toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
  const p2 = (h2 >>> 0).toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
  return `SHAN-${p1}-${p2}`;
};

const verifyShanUnlockCode = (email, courseId, enteredCode) => {
  if (!email || !enteredCode) return null;
  const cleanCode = enteredCode.trim().toUpperCase();
  if (cleanCode === generateShanUnlockCode(email, 'ALL')) return 'ALL';
  if (courseId && cleanCode === generateShanUnlockCode(email, courseId)) return 'SINGLE';
  return null;
};

// ============================================================================
// 2. CUSTOM SVG BRAND LOGO (SHANHACKS)
// ============================================================================
const ShanHacksLogo = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="shRedGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ff1e38" />
        <stop offset="100%" stopColor="#990f24" />
      </linearGradient>
      <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <path
      d="M32 4L8 14V30C8 46.2 18.2 58.6 32 62C45.8 58.6 56 46.2 56 30V14L32 4Z"
      fill="#0d0e14"
      stroke="url(#shRedGrad)"
      strokeWidth="3"
      filter="url(#neonGlow)"
    />
    <path
      d="M32 10L14 17.5V30C14 42.4 21.8 52.2 32 55.2C42.2 52.2 50 42.4 50 30V17.5L32 10Z"
      fill="#14151e"
      stroke="#ff1e38"
      strokeOpacity="0.35"
      strokeWidth="1.2"
    />
    <path
      d="M21 26L29 32L21 38"
      stroke="#ff1e38"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#neonGlow)"
    />
    <path d="M33 38H43" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

// ============================================================================
// 3. BILINGUAL UI DICTIONARY (ENGLISH + HINGLISH)
// ============================================================================
const UI_TEXT = {
  en: {
    tagline: 'Think Like a Hacker. Protect Like a Professional.',
    navHome: 'Home',
    navCourses: 'Courses',
    navRoadmap: 'Roadmap',
    navDashboard: 'Dashboard',
    navGlossary: 'Glossary / FAQ',
    navAdmin: 'Admin',
    login: 'Login / Sign Up',
    logout: 'Logout',
    heroBadge: 'Zero to Advanced • Authorized & Safe Labs Only',
    heroTitle: 'Become an Ethical Hacker. Start From Zero.',
    heroSub: 'Learn Cybersecurity, Linux, Networking, Python and Ethical Hacking in Simple English or Hinglish.',
    ctaFree: 'Start Learning Free',
    ctaPremium: 'Explore Premium Courses',
    welcomeTitle: 'Welcome to ShanHacks',
    welcomeDesc: 'ShanHacks is built for absolute beginners. Even if you have never opened a terminal before, our step-by-step lessons, safe virtual labs, and interactive quizzes guide you from computer basics to professional cybersecurity skills.',
    whyTitle: 'Why Learn Ethical Hacking?',
    whyCards: [
      { title: 'High-Demand Skill', desc: 'Organizations worldwide need ethical hackers to identify and fix vulnerabilities before attackers exploit them.' },
      { title: '10-Level Roadmap', desc: 'Structured progression from computer fundamentals to penetration testing and bug bounty workflows.' },
      { title: '100% Legal & Safe Labs', desc: 'All practical exercises run strictly in isolated labs and intentionally vulnerable environments.' },
      { title: 'English & Hinglish', desc: 'Switch seamlessly between clean English and simple conversational Hinglish anytime.' }
    ],
    freeCoursesTitle: 'Free Foundation Courses (Levels 1–5)',
    freeCoursesSub: 'Start your cybersecurity journey at ₹0. No credit card required.',
    premiumCoursesTitle: 'Premium Career Courses (Levels 6–10)',
    premiumCoursesSub: 'Deep-dive practical courses with labs, quizzes, and course-completion certificates.',
    roadmapTitle: '10-Level Learning Roadmap',
    roadmapSub: 'Each level builds progressively on the previous one.',
    howItWorksTitle: 'How ShanHacks Works',
    howSteps: [
      { step: '01', title: 'Learn Simply', desc: 'Read beginner-friendly lessons in English or Hinglish with real-life examples.' },
      { step: '02', title: 'Practice Safe Labs', desc: 'Run commands in our safe interactive terminal simulator.' },
      { step: '03', title: 'Pass Quizzes', desc: 'Score 70%+ on 5-question quizzes to earn XP points and unlock badges.' },
      { step: '04', title: 'Earn Certificate', desc: 'Complete your course and download a verifiable completion certificate.' }
    ],
    faqTitle: 'Frequently Asked Questions',
    contactTitle: 'Need Help? Contact Us',
    contactDesc: 'Have questions about courses, UPI payment verification, or the learning roadmap? Message us directly on WhatsApp.',
    whatsappSupport: 'Chat on WhatsApp Support',
    freeBadge: 'FREE',
    lockedBadge: 'PREMIUM',
    unlockedBadge: 'UNLOCKED',
    startCourse: 'Start Learning',
    continueCourse: 'Continue Learning',
    previewCourse: 'Free Preview',
    buyCourse: 'Unlock Course',
    pendingBadge: 'Under Verification',
    lessons: 'Lessons',
    level: 'Level',
    markCompleted: 'Mark as Completed',
    completed: 'Completed',
    takeQuiz: 'Lesson Quiz (5 MCQs)',
    retakeQuiz: 'Retake Quiz',
    passMark: 'Passing Score: 70%',
    downloadNotes: 'Download Revision Notes',
    bookmark: 'Bookmark',
    bookmarked: 'Bookmarked',
    searchLessons: 'Search courses, lessons or topics...',
    disclaimerCert: 'Course-Completion Certificate (Not a Government-Accredited Qualification)'
  },
  hinglish: {
    tagline: 'Think Like a Hacker. Protect Like a Professional.',
    navHome: 'Home',
    navCourses: 'Courses',
    navRoadmap: 'Roadmap',
    navDashboard: 'Dashboard',
    navGlossary: 'Glossary / FAQ',
    navAdmin: 'Admin',
    login: 'Login / Sign Up',
    logout: 'Logout',
    heroBadge: 'Bilkul Zero se Advanced • Sirf Legal & Safe Labs',
    heroTitle: 'Ethical Hacker Bano. Bilkul Zero Se Shuru Karo.',
    heroSub: 'Cybersecurity, Linux, Networking, Python aur Ethical Hacking seekho simple English ya Hinglish mein.',
    ctaFree: 'Free Seekhna Shuru Karo',
    ctaPremium: 'Premium Courses Dekho',
    welcomeTitle: 'ShanHacks Mein Aapka Swagat Hai',
    welcomeDesc: 'ShanHacks bilkul beginners ke liye banaya gaya hai. Agar aapne kabhi terminal open nahi kiya hai, tab bhi hamare simple lessons, safe labs aur quizzes aapko zero se professional level tak le jayenge.',
    whyTitle: 'Ethical Hacking Kyun Seekhein?',
    whyCards: [
      { title: 'High-Demand Career', desc: 'Har company ko ethical hackers chahiye jo unke systems ko attackers se bacha sakein.' },
      { title: '10-Level Roadmap', desc: 'Computer fundamentals se penetration testing aur bug bounty tak step-by-step rasta.' },
      { title: '100% Legal & Safe Labs', desc: 'Saari practice sirf safe aur isolated labs mein hoti hai — bilkul legal tarike se.' },
      { title: 'Simple Hinglish Support', desc: 'Jab chaho English aur aasaan Hinglish ke beech switch kar sakte ho.' }
    ],
    freeCoursesTitle: 'Free Foundation Courses (Levels 1–5)',
    freeCoursesSub: '₹0 mein apni cybersecurity journey shuru karo.',
    premiumCoursesTitle: 'Premium Career Courses (Levels 6–10)',
    premiumCoursesSub: 'Practical labs, quizzes aur course-completion certificates ke saath deep-dive courses.',
    roadmapTitle: '10-Level Learning Roadmap',
    roadmapSub: 'Har level pichle level se thoda advanced hota hai.',
    howItWorksTitle: 'ShanHacks Kaise Kaam Karta Hai',
    howSteps: [
      { step: '01', title: 'Aasaan Bhasha Mein Seekho', desc: 'English ya Hinglish mein real-life examples ke saath lessons padho.' },
      { step: '02', title: 'Safe Labs Practice Karo', desc: 'Interactive terminal simulator mein bina kisi risk ke commands chalao.' },
      { step: '03', title: 'Quizzes Pass Karo', desc: '70%+ score karo, XP points kamao aur naye badges unlock karo.' },
      { step: '04', title: 'Certificate Paao', desc: 'Course complete karo aur apna verifiable completion certificate download karo.' }
    ],
    faqTitle: 'Aksar Puche Jaane Wale Sawal (FAQ)',
    contactTitle: 'Koi Help Chahiye? Contact Karo',
    contactDesc: 'Course, UPI payment verification ya roadmap ke baare mein koi bhi sawal ho, seedha WhatsApp par message karo.',
    whatsappSupport: 'WhatsApp Support Par Baat Karo',
    freeBadge: 'FREE',
    lockedBadge: 'PREMIUM',
    unlockedBadge: 'UNLOCKED',
    startCourse: 'Seekhna Shuru Karo',
    continueCourse: 'Aage Padho',
    previewCourse: 'Free Preview',
    buyCourse: 'Course Unlock Karo',
    pendingBadge: 'Verification Chal Raha Hai',
    lessons: 'Lessons',
    level: 'Level',
    markCompleted: 'Complete Mark Karo',
    completed: 'Completed',
    takeQuiz: 'Lesson Quiz (5 MCQs)',
    retakeQuiz: 'Dobara Quiz Do',
    passMark: 'Passing Score: 70%',
    downloadNotes: 'Revision Notes Download Karo',
    bookmark: 'Bookmark Karo',
    bookmarked: 'Bookmarked',
    searchLessons: 'Courses, lessons ya topics search karo...',
    disclaimerCert: 'Course-Completion Certificate (Yeh Government-Accredited Qualification Nahi Hai)'
  }
};

// ============================================================================
// 4. 10-LEVEL COURSE STRUCTURE (5 FREE + 5 PAID)
// ============================================================================
const INITIAL_COURSES = [
  {
    id: 'level-1-computer',
    level: 1,
    isFree: true,
    price: 0,
    en: { title: 'Computer Fundamentals', desc: 'Start from zero. Learn hardware, operating systems, files, terminal basics, and how the internet works.' },
    hinglish: { title: 'Computer Fundamentals', desc: 'Bilkul zero se shuru karo. Hardware, operating systems, files, terminal basics aur internet samjho.' },
    lessons: [
      {
        id: 'l1-1',
        en: {
          title: 'How Computers & Operating Systems Work',
          intro: 'Every ethical hacker starts by understanding how a computer thinks and how an Operating System (OS) controls hardware.',
          explanation: 'A computer consists of Hardware (CPU, RAM, SSD) and Software (apps). The Operating System (Windows, Linux, macOS) manages hardware and enforces user permissions.',
          example: 'Hardware is like a car engine and wheels; the Operating System is the driver who controls everything safely.',
          steps: ['Identify CPU (brain), RAM (temporary memory), and SSD (permanent storage).', 'Understand OS user permissions.', 'Explore why Linux is preferred in cybersecurity.'],
          labPrompt: 'Try running "uname -a" or "cat notes.txt" in the safe terminal below.',
          labCommand: 'uname -a',
          importantPoints: ['RAM clears when power turns off; SSD keeps data permanently.', 'Never run unknown files with Administrator/Root privileges.'],
          mistakes: ['Confusing RAM with Hard Drive storage.', 'Ignoring OS security updates.'],
          notes: 'Hardware = Physical parts. Software = Programs. OS = Manager between user and hardware.'
        },
        hinglish: {
          title: 'Computer aur Operating System Kaise Kaam Karte Hain',
          intro: 'Har ethical hacker ki shuruat ye samajhne se hoti hai ki computer aur Operating System (OS) hardware ko kaise control karte hain.',
          explanation: 'Computer ke do hisse hote hain: Hardware (CPU, RAM, SSD) aur Software (apps). Operating System (Windows, Linux, macOS) user aur hardware ke beech bridge hota hai.',
          example: 'Hardware car ka engine hai aur Operating System uska driver jo aapke kehne par car chalata hai.',
          steps: ['CPU (brain), RAM (temporary memory) aur SSD (permanent storage) pehchano.', 'OS user permissions samjho.', 'Jano ki Linux cybersecurity mein itna popular kyun hai.'],
          labPrompt: 'Neeche safe terminal mein "uname -a" ya "cat notes.txt" type karo.',
          labCommand: 'uname -a',
          importantPoints: ['Computer band hone par RAM ka data udd jata hai, SSD mein save rehta hai.', 'Anjaan files ko kabhi Admin/Root permission mat do.'],
          mistakes: ['RAM aur Storage ko ek hi cheez samajhna.', 'OS security updates ignore karna.'],
          notes: 'Hardware = Physical parts. Software = Programs. OS = User aur hardware ka manager.'
        },
        quiz: [
          { en: { q: 'Which component acts as short-term memory?', opts: ['SSD', 'RAM', 'Monitor', 'Keyboard'], exp: 'RAM holds active data temporarily while the PC is ON.' }, hinglish: { q: 'Short-term (temporary) memory kaunsi hoti hai?', opts: ['SSD', 'RAM', 'Monitor', 'Keyboard'], exp: 'RAM tab tak data rakhti hai jab tak PC ON hota hai.' }, ans: 1 },
          { en: { q: 'What is the main role of an Operating System?', opts: ['Bridge user and hardware', 'Increase Wi-Fi speed', 'Design logos', 'Replace CPU'], exp: 'The OS manages hardware resources and user permissions.' }, hinglish: { q: 'Operating System ka main kaam kya hai?', opts: ['User aur hardware ke beech bridge banna', 'Wi-Fi speed badhana', 'Logo banana', 'CPU badalna'], exp: 'OS hardware aur user permissions manage karta hai.' }, ans: 0 },
          { en: { q: 'Which command displays Linux kernel info?', opts: ['uname -a', 'exit', 'mkdir', 'clear'], exp: 'uname -a prints system and kernel information.' }, hinglish: { q: 'Linux kernel info dekhne ki command kaunsi hai?', opts: ['uname -a', 'exit', 'mkdir', 'clear'], exp: 'uname -a se Linux kernel info dikhti hai.' }, ans: 0 },
          { en: { q: 'Which storage keeps data permanently after shutdown?', opts: ['RAM', 'CPU Cache', 'SSD / HDD', 'Clipboard'], exp: 'SSD and HDD are non-volatile permanent storage.' }, hinglish: { q: 'PC band hone ke baad data kahan save rehta hai?', opts: ['RAM', 'CPU Cache', 'SSD / HDD', 'Clipboard'], exp: 'SSD/HDD permanent storage hoti hai.' }, ans: 2 },
          { en: { q: 'Why avoid running unknown files as Admin/Root?', opts: ['They get full system control', 'Screen turns dark', 'Slows mouse', 'No reason'], exp: 'Admin/Root privileges allow a program to modify critical system files.' }, hinglish: { q: 'Anjaan files ko Admin/Root se kyun nahi chalana chahiye?', opts: ['Unhe poora system control mil jata hai', 'Screen dark ho jati hai', 'Mouse slow hota hai', 'Koi wajah nahi'], exp: 'Admin/Root se koi bhi program system files ko nuksaan pahuncha sakta hai.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-2-networking',
    level: 2,
    isFree: true,
    price: 0,
    en: { title: 'Networking Fundamentals', desc: 'Master IP addresses, MAC addresses, DNS, HTTP/HTTPS, TCP/UDP, ports, and firewalls.' },
    hinglish: { title: 'Networking Fundamentals', desc: 'IP addresses, MAC addresses, DNS, HTTP/HTTPS, TCP/UDP, ports aur firewalls aasaan bhasha mein seekho.' },
    lessons: [
      {
        id: 'l2-1',
        en: {
          title: 'IP Addresses, DNS & Ports Explained',
          intro: 'To defend networks, you must know how devices find and talk to each other over the internet.',
          explanation: 'An IP address identifies a device on a network. DNS translates domain names into IP addresses. Ports (80 HTTP, 443 HTTPS, 22 SSH) act as service doors.',
          example: 'IP = Home address. DNS = Phone contacts list. Ports = Different doors in a building.',
          steps: ['Understand IPv4 local vs public addresses.', 'Learn HTTP (80) vs encrypted HTTPS (443).', 'Test localhost connectivity using ping 127.0.0.1.'],
          labPrompt: 'Run "ping 127.0.0.1" in the safe terminal to test loopback connectivity.',
          labCommand: 'ping 127.0.0.1',
          importantPoints: ['127.0.0.1 is always localhost (your own machine).', 'HTTPS encrypts traffic; HTTP sends plain text.'],
          mistakes: ['Sharing private IP (192.168.x.x) thinking it is public.', 'Ignoring HTTPS padlock warnings.'],
          notes: 'IP = Device address. DNS = Name to IP. Port 80 = HTTP, 443 = HTTPS, 22 = SSH.'
        },
        hinglish: {
          title: 'IP Address, DNS aur Ports Samjho',
          intro: 'Network protect karne ke liye janna zaroori hai ki devices internet par kaise baat karte hain.',
          explanation: 'IP address device ka unique address hota hai. DNS domain names ko IP mein badalta hai. Ports (80 HTTP, 443 HTTPS, 22 SSH) alag-alag services ke darwaze hote hain.',
          example: 'IP = Ghar ka pata. DNS = Phone contacts. Ports = Building ke alag darwaze.',
          steps: ['Local aur public IP ka fark samjho.', 'HTTP (80) aur encrypted HTTPS (443) samjho.', 'ping 127.0.0.1 se localhost test karo.'],
          labPrompt: 'Safe terminal mein "ping 127.0.0.1" chalao.',
          labCommand: 'ping 127.0.0.1',
          importantPoints: ['127.0.0.1 hamesha aapka apna computer (localhost) hota hai.', 'HTTPS data encrypt karta hai.'],
          mistakes: ['192.168.x.x ko public IP samajhna.', 'HTTPS warnings ignore karna.'],
          notes: 'IP = Device address. DNS = Name to IP. Port 80 = HTTP, 443 = HTTPS, 22 = SSH.'
        },
        quiz: [
          { en: { q: 'Which port is used by HTTPS?', opts: ['21', '80', '443', '25'], exp: 'Port 443 is standard for encrypted HTTPS traffic.' }, hinglish: { q: 'HTTPS kaunse port par chalta hai?', opts: ['21', '80', '443', '25'], exp: 'Port 443 encrypted HTTPS traffic ke liye hota hai.' }, ans: 2 },
          { en: { q: 'What does DNS do?', opts: ['Maps domain names to IP addresses', 'Blocks viruses', 'Creates passwords', 'Edits files'], exp: 'DNS resolves domain names into IP addresses.' }, hinglish: { q: 'DNS ka kya kaam hai?', opts: ['Domain names ko IP mein badalna', 'Virus rokna', 'Password banana', 'Files edit karna'], exp: 'DNS domain names ko IP address mein convert karta hai.' }, ans: 0 },
          { en: { q: 'What is 127.0.0.1?', opts: ['Localhost / Loopback', 'Google DNS', 'Public Router', 'MAC Address'], exp: '127.0.0.1 always points to your own machine.' }, hinglish: { q: '127.0.0.1 kya hota hai?', opts: ['Localhost / Loopback', 'Google DNS', 'Public Router', 'MAC Address'], exp: '127.0.0.1 aapke khud ke computer ko point karta hai.' }, ans: 0 },
          { en: { q: 'Which port is standard for SSH?', opts: ['22', '80', '53', '110'], exp: 'SSH uses port 22 by default.' }, hinglish: { q: 'SSH ka default port kaunsa hai?', opts: ['22', '80', '53', '110'], exp: 'SSH default port 22 par chalta hai.' }, ans: 0 },
          { en: { q: 'Why is HTTPS safer than HTTP?', opts: ['It encrypts data in transit', 'Bigger fonts', 'Uses no IP', 'Offline'], exp: 'HTTPS uses TLS encryption to protect data.' }, hinglish: { q: 'HTTPS, HTTP se zyada safe kyun hai?', opts: ['Ye data encrypt karta hai', 'Fonts bade hote hain', 'IP nahi lagta', 'Offline chalta hai'], exp: 'HTTPS data ko TLS se encrypt karta hai.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-3-linux',
    level: 3,
    isFree: true,
    price: 0,
    en: { title: 'Linux for Hackers', desc: 'Learn Kali Linux basics, terminal navigation, file permissions, users, and Bash fundamentals.' },
    hinglish: { title: 'Linux for Hackers', desc: 'Kali Linux basics, terminal commands, file permissions, users aur Bash scripting seekho.' },
    lessons: [
      {
        id: 'l3-1',
        en: {
          title: 'Essential Linux Terminal Commands',
          intro: 'The Linux terminal gives you speed, precision, and full visibility into the operating system.',
          explanation: 'Commands like pwd, ls -la, whoami, cat, and chmod are used daily by cybersecurity professionals.',
          example: 'Using the terminal is like speaking directly to the chef instead of pointing at pictures on a menu.',
          steps: ['Check current directory with pwd.', 'List files with ls -la.', 'Read files with cat notes.txt.'],
          labPrompt: 'Type "ls -la" or "cat notes.txt" in the safe terminal below.',
          labCommand: 'ls -la',
          importantPoints: ['Linux commands are case-sensitive.', 'Files starting with a dot (.) are hidden.'],
          mistakes: ['Wrong capitalization in filenames.', 'Running rm -rf carelessly.'],
          notes: 'pwd = current path. ls -la = list all files. whoami = current user. cat = read file.'
        },
        hinglish: {
          title: 'Zaroori Linux Terminal Commands',
          intro: 'Linux terminal aapko fast kaam karne aur system ko andar se samajhne ki power deta hai.',
          explanation: 'pwd, ls -la, whoami, cat aur chmod har security engineer roz use karta hai.',
          example: 'Terminal use karna aisa hai jaise seedha chef se baat karke fast order dena.',
          steps: ['pwd se current folder dekho.', 'ls -la se saari files dekho.', 'cat notes.txt se file padho.'],
          labPrompt: 'Neeche safe terminal mein "ls -la" ya "cat notes.txt" type karo.',
          labCommand: 'ls -la',
          importantPoints: ['Linux commands case-sensitive hoti hain.', 'Dot (.) se shuru hone wali files hidden hoti hain.'],
          mistakes: ['Capital/small letters mein galti karna.', 'Bina soche rm -rf chalana.'],
          notes: 'pwd = current folder. ls -la = saari files. whoami = current user. cat = file padho.'
        },
        quiz: [
          { en: { q: 'Which command prints your current directory?', opts: ['pwd', 'ls', 'rm', 'cd'], exp: 'pwd stands for Print Working Directory.' }, hinglish: { q: 'Current folder ka path kaunsi command dikhati hai?', opts: ['pwd', 'ls', 'rm', 'cd'], exp: 'pwd ka matlab Print Working Directory hota hai.' }, ans: 0 },
          { en: { q: 'Which command lists all files including hidden ones?', opts: ['ls -la', 'ping', 'echo', 'exit'], exp: 'ls -la lists all directory contents including hidden files.' }, hinglish: { q: 'Hidden files ke saath saari files dekhne ki command?', opts: ['ls -la', 'ping', 'echo', 'exit'], exp: 'ls -la command se saari files dikhti hain.' }, ans: 0 },
          { en: { q: 'Which command displays file contents?', opts: ['cat', 'mkdir', 'cd', 'whoami'], exp: 'cat prints the contents of a text file.' }, hinglish: { q: 'Text file ka content dekhne ki command?', opts: ['cat', 'mkdir', 'cd', 'whoami'], exp: 'cat se text file ka content dikhta hai.' }, ans: 0 },
          { en: { q: 'Are Linux filenames case-sensitive?', opts: ['Yes', 'No', 'Only numbers', 'Never'], exp: 'Notes.txt and notes.txt are two different files in Linux.' }, hinglish: { q: 'Kya Linux mein filenames case-sensitive hote hain?', opts: ['Haan', 'Nahi', 'Sirf numbers', 'Kabhi nahi'], exp: 'Linux mein Notes.txt aur notes.txt alag files hoti hain.' }, ans: 0 },
          { en: { q: 'Which command changes file permissions?', opts: ['chmod', 'ping', 'pwd', 'cat'], exp: 'chmod modifies read, write, and execute permissions.' }, hinglish: { q: 'File permissions badalne ki command kaunsi hai?', opts: ['chmod', 'ping', 'pwd', 'cat'], exp: 'chmod se permissions badli jati hain.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-4-python',
    level: 4,
    isFree: true,
    price: 0,
    en: { title: 'Programming Fundamentals (Python Basics)', desc: 'Learn variables, data types, conditions, loops, and functions in Python from scratch.' },
    hinglish: { title: 'Programming Fundamentals (Python Basics)', desc: 'Bilkul zero se Python ke variables, data types, conditions, loops aur functions seekho.' },
    lessons: [
      {
        id: 'l4-1',
        en: {
          title: 'Python Variables, Loops & Automation',
          intro: 'Programming helps ethical hackers automate repetitive security checks in seconds.',
          explanation: 'Python uses clean, readable syntax. With variables, if-else conditions, and loops, you can inspect log files and validate inputs automatically.',
          example: 'Instead of reading 5,000 server logs by hand, a 10-line Python script finds suspicious failed logins in 1 second.',
          steps: ['Store values in variables.', 'Use if/else for decision making.', 'Use for-loops to process lists.'],
          labPrompt: 'Type "help" in the safe terminal to see all available lab commands.',
          labCommand: 'help',
          importantPoints: ['Python relies on indentation (spaces).', 'Never hardcode passwords in scripts.'],
          mistakes: ['Forgetting colons (:) after if/for/def.', 'Mixing tabs and spaces.'],
          notes: 'Python = #1 language for security automation. Master variables, if/else, loops, and def functions.'
        },
        hinglish: {
          title: 'Python Variables, Loops aur Automation',
          intro: 'Programming se ethical hackers repetitive security tasks ko seconds mein automate kar lete hain.',
          explanation: 'Python padhne mein bahut aasaan hai. Variables, if-else aur loops se aap logs check kar sakte ho aur defensive scripts bana sakte ho.',
          example: '5,000 logs haath se padhne ke bajay 10 line ki Python script 1 second mein failed logins nikal deti hai.',
          steps: ['Variables mein data store karo.', 'if/else se decisions lo.', 'for-loops se lists process karo.'],
          labPrompt: 'Safe terminal mein "help" type karo lab commands dekhne ke liye.',
          labCommand: 'help',
          importantPoints: ['Python mein indentation (spaces) zaroori hai.', 'Scripts mein passwords hardcode mat karo.'],
          mistakes: ['if/for/def ke baad colon (:) bhoolna.', 'Tabs aur spaces mix karna.'],
          notes: 'Python = Security automation ke liye best language.'
        },
        quiz: [
          { en: { q: 'Which keyword defines a function in Python?', opts: ['def', 'func', 'function', 'make'], exp: 'Python uses def to define functions.' }, hinglish: { q: 'Python mein function banane ka keyword?', opts: ['def', 'func', 'function', 'make'], exp: 'Python mein def keyword use hota hai.' }, ans: 0 },
          { en: { q: 'What does Python use to define code blocks?', opts: ['Indentation (spaces)', 'Curly braces {}', 'Semicolons ;', 'Quotes'], exp: 'Python uses consistent indentation.' }, hinglish: { q: 'Python code blocks ke liye kya use karta hai?', opts: ['Indentation (spaces)', 'Curly braces {}', 'Semicolons ;', 'Quotes'], exp: 'Python indentation use karta hai.' }, ans: 0 },
          { en: { q: 'Which loop iterates over a list in Python?', opts: ['for', 'repeat', 'loop', 'next'], exp: 'for-loops iterate over sequences like lists.' }, hinglish: { q: 'List par chalne wala loop kaunsa hai?', opts: ['for', 'repeat', 'loop', 'next'], exp: 'for loop lists par iterate karta hai.' }, ans: 0 },
          { en: { q: 'Should you hardcode secret API keys in code?', opts: ['No, use environment variables', 'Yes always', 'Only in Python', 'Sometimes'], exp: 'Secrets belong in environment variables.' }, hinglish: { q: 'Kya code mein secret API keys likhni chahiye?', opts: ['Nahi, environment variables use karo', 'Haan hamesha', 'Sirf Python mein', 'Kabhi kabhi'], exp: 'Secrets hamesha environment variables mein rakho.' }, ans: 0 },
          { en: { q: 'What is len("Cyber")?', opts: ['5', '4', '6', 'Error'], exp: '"Cyber" has 5 characters.' }, hinglish: { q: 'len("Cyber") ka answer kya hoga?', opts: ['5', '4', '6', 'Error'], exp: '"Cyber" mein 5 characters hain.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-5-cybersecurity',
    level: 5,
    isFree: true,
    price: 0,
    en: { title: 'Cybersecurity Fundamentals', desc: 'Understand the CIA Triad, encryption vs hashing, malware awareness, phishing defense, and password security.' },
    hinglish: { title: 'Cybersecurity Fundamentals', desc: 'CIA Triad, encryption vs hashing, malware & phishing se bachav aur strong password security seekho.' },
    lessons: [
      {
        id: 'l5-1',
        en: {
          title: 'CIA Triad, Encryption & Hashing',
          intro: 'Every cybersecurity defense is built on Confidentiality, Integrity, and Availability.',
          explanation: 'Confidentiality protects secrets (Encryption). Integrity ensures data is unaltered (Hashing). Availability keeps systems online. Encryption is two-way; Hashing is one-way.',
          example: 'Encryption = Locking a diary with a key. Hashing = A unique fingerprint that cannot be reversed.',
          steps: ['Learn Confidentiality, Integrity, Availability.', 'Distinguish Encryption from Hashing.', 'Enable 2FA on all important accounts.'],
          labPrompt: 'Run "whoami" in the safe terminal to check your authenticated session.',
          labCommand: 'whoami',
          importantPoints: ['Use unique passwords + 2FA everywhere.', 'Verify email sender domains before clicking links.'],
          mistakes: ['Reusing one password on every site.', 'Confusing hashing with encryption.'],
          notes: 'CIA = Confidentiality, Integrity, Availability. Encryption = reversible. Hashing = one-way.'
        },
        hinglish: {
          title: 'CIA Triad, Encryption aur Hashing',
          intro: 'Har cybersecurity defense teen pillars par tiki hoti hai: Confidentiality, Integrity, aur Availability.',
          explanation: 'Confidentiality data ko secret rakhti hai (Encryption). Integrity ensure karti hai data badla nahi gaya (Hashing). Availability systems ko online rakhti hai.',
          example: 'Encryption = Tala-chabi (wapas khul sakta hai). Hashing = Fingerprint (one-way, reverse nahi hota).',
          steps: ['CIA Triad ke teeno pillars samjho.', 'Encryption aur Hashing ka fark jano.', 'Saare accounts par 2FA on karo.'],
          labPrompt: 'Safe terminal mein "whoami" type karo.',
          labCommand: 'whoami',
          importantPoints: ['Har website par alag password aur 2FA use karo.', 'Link click karne se pehle sender verify karo.'],
          mistakes: ['Ek hi password har jagah use karna.', 'Hashing ko encryption samajhna.'],
          notes: 'CIA = Confidentiality, Integrity, Availability. Encryption = reversible. Hashing = one-way.'
        },
        quiz: [
          { en: { q: 'What does "I" in CIA Triad stand for?', opts: ['Integrity', 'Internet', 'Input', 'IP'], exp: 'Integrity ensures data is accurate and untampered.' }, hinglish: { q: 'CIA Triad mein "I" ka matlab?', opts: ['Integrity', 'Internet', 'Input', 'IP'], exp: 'Integrity ka matlab data mein koi unauthorized badlav na hona.' }, ans: 0 },
          { en: { q: 'Which process is strictly one-way?', opts: ['Hashing', 'Encryption', 'Zipping', 'Copying'], exp: 'Cryptographic hashing (like SHA-256) cannot be reversed.' }, hinglish: { q: 'Kaunsa process one-way hota hai?', opts: ['Hashing', 'Encryption', 'Zipping', 'Copying'], exp: 'Hashing (jaise SHA-256) reverse nahi ho sakta.' }, ans: 0 },
          { en: { q: 'Best defense against phishing?', opts: ['Verify sender & URL before clicking', 'Click fast', 'Share OTP', 'Turn off updates'], exp: 'Always verify sender domains and never share OTPs.' }, hinglish: { q: 'Phishing se bachne ka best tarika?', opts: ['Sender aur URL verify karo', 'Jaldi click karo', 'OTP share karo', 'Updates band karo'], exp: 'Hamesha sender aur URL check karo.' }, ans: 0 },
          { en: { q: 'What does 2FA add to your login?', opts: ['A second verification factor', 'Slower Wi-Fi', 'Public access', 'Nothing'], exp: '2FA protects accounts even if a password is leaked.' }, hinglish: { q: '2FA login mein kya add karta hai?', opts: ['Second verification layer', 'Slow Wi-Fi', 'Public access', 'Kuch nahi'], exp: '2FA password leak hone par bhi account bachata hai.' }, ans: 0 },
          { en: { q: 'What does Availability ensure?', opts: ['Authorized users can access systems when needed', 'Data is deleted', 'Passwords are public', 'PC is off'], exp: 'Availability ensures reliable uptime for legitimate users.' }, hinglish: { q: 'Availability kya ensure karti hai?', opts: ['System zaroorat ke time online rahe', 'Data delete ho', 'Password public ho', 'PC band rahe'], exp: 'Availability se legitimate users ko system hamesha milta hai.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-6-ethical-hacking',
    level: 6,
    isFree: false,
    price: 150,
    en: { title: 'Ethical Hacking Fundamentals', desc: 'Legal permissions, reconnaissance, footprinting, scanning fundamentals, and vulnerability assessment.' },
    hinglish: { title: 'Ethical Hacking Fundamentals', desc: 'Legal permissions, reconnaissance, footprinting, scanning fundamentals aur vulnerability assessment seekho.' },
    lessons: [
      {
        id: 'l6-1',
        en: {
          title: 'Legal Scope & Passive Reconnaissance',
          intro: 'Written authorization and a clear scope are mandatory before any ethical security assessment.',
          explanation: 'Passive Reconnaissance collects public data (like DNS or WHOIS) without directly probing target servers.',
          example: 'Reading a building’s public blueprint before conducting an authorized security audit.',
          steps: ['Obtain written Rules of Engagement.', 'Confirm in-scope targets.', 'Perform passive lookup only on authorized lab targets.'],
          labPrompt: 'Run "nmap --demo" in the safe terminal to see a simulated authorized lab scan.',
          labCommand: 'nmap --demo',
          importantPoints: ['Never test systems without explicit written permission.', 'Document every finding clearly.'],
          mistakes: ['Scanning random public websites.', 'Ignoring out-of-scope rules.'],
          notes: 'Rule #1: Written permission first. Passive Recon = public info without touching target.'
        },
        hinglish: {
          title: 'Legal Scope aur Passive Reconnaissance',
          intro: 'Koi bhi ethical security test karne se pehle written permission aur scope zaroori hai.',
          explanation: 'Passive Reconnaissance mein bina target server ko touch kiye public info (DNS, WHOIS) collect ki jati hai.',
          example: 'Authorized audit se pehle building ka public map dekhna.',
          steps: ['Written permission lo.', 'In-scope targets confirm karo.', 'Sirf authorized lab par practice karo.'],
          labPrompt: 'Safe terminal mein "nmap --demo" chalao.',
          labCommand: 'nmap --demo',
          importantPoints: ['Bina written permission testing illegal hai.', 'Har finding ko properly document karo.'],
          mistakes: ['Random websites scan karna.', 'Scope rules ignore karna.'],
          notes: 'Rule #1: Written permission pehle. Passive Recon = public info.'
        },
        quiz: [
          { en: { q: 'What is mandatory before ethical testing?', opts: ['Written authorization & scope', 'Fast Wi-Fi', 'Dark mode', 'New mouse'], exp: 'Written permission keeps your testing legal.' }, hinglish: { q: 'Ethical testing se pehle kya zaroori hai?', opts: ['Written permission aur scope', 'Fast Wi-Fi', 'Dark mode', 'Naya mouse'], exp: 'Written permission ke bina testing illegal hai.' }, ans: 0 },
          { en: { q: 'Passive recon uses:', opts: ['Publicly available info', 'Destructive attacks', 'Unauthorized access', 'Malware'], exp: 'Passive recon gathers public data without probing the target.' }, hinglish: { q: 'Passive recon mein kya use hota hai?', opts: ['Publicly available info', 'Destructive attacks', 'Unauthorized access', 'Malware'], exp: 'Passive recon mein sirf public info collect hoti hai.' }, ans: 0 },
          { en: { q: 'Who is a White Hat Hacker?', opts: ['Authorized ethical security professional', 'Malicious attacker', 'Spammer', 'Thief'], exp: 'White Hat hackers work legally to improve security.' }, hinglish: { q: 'White Hat Hacker kaun hota hai?', opts: ['Authorized ethical security professional', 'Malicious attacker', 'Spammer', 'Chor'], exp: 'White Hat hackers legal permission se security strong banate hain.' }, ans: 0 },
          { en: { q: 'What defines which systems you are allowed to test?', opts: ['Scope / Rules of Engagement', 'Guesswork', 'Social media', 'Nothing'], exp: 'Scope defines exact authorized targets.' }, hinglish: { q: 'Kaunse systems test karne hain ye kaun decide karta hai?', opts: ['Scope / Rules of Engagement', 'Andaza', 'Social media', 'Kuch nahi'], exp: 'Scope mein exact authorized targets likhe hote hain.' }, ans: 0 },
          { en: { q: 'Should you test out-of-scope domains?', opts: ['Never', 'Yes', 'At night', 'Sometimes'], exp: 'Testing out-of-scope assets is unauthorized.' }, hinglish: { q: 'Kya out-of-scope domains test karne chahiye?', opts: ['Kabhi nahi', 'Haan', 'Raat mein', 'Kabhi kabhi'], exp: 'Out-of-scope testing unauthorized hoti hai.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-7-web-security',
    level: 7,
    isFree: false,
    price: 249,
    en: { title: 'Web Security Masterclass', desc: 'OWASP Top 10, HTTP requests, cookies, SQLi & XSS defense concepts, and secure coding.' },
    hinglish: { title: 'Web Security Masterclass', desc: 'OWASP Top 10, HTTP requests, cookies, SQLi & XSS defense concepts aur secure coding seekho.' },
    lessons: [
      {
        id: 'l7-1',
        en: {
          title: 'OWASP Top 10 & Parameterized Queries',
          intro: 'Web apps are everywhere. Securing them starts with understanding OWASP Top 10 risks.',
          explanation: 'SQL Injection occurs when user input is concatenated directly into SQL queries. Using Parameterized Queries ensures user input is always treated as data, never executable SQL.',
          example: 'A pre-printed bank form only lets you write numbers in the amount box — you cannot rewrite bank rules.',
          steps: ['Understand HTTP GET vs POST.', 'Use Prepared Statements for all database queries.', 'Set HttpOnly and Secure flags on session cookies.'],
          labPrompt: 'Run "nmap --demo" in the safe terminal.',
          labCommand: 'nmap --demo',
          importantPoints: ['Always validate input on the server side.', 'Use CSP and HSTS security headers.'],
          mistakes: ['Trusting client-side JavaScript validation alone.'],
          notes: 'Fix SQLi with Parameterized Queries. Protect cookies with HttpOnly + Secure flags.'
        },
        hinglish: {
          title: 'OWASP Top 10 aur Parameterized Queries',
          intro: 'Web applications ko secure karne ke liye OWASP Top 10 samajhna zaroori hai.',
          explanation: 'SQL Injection tab hota hai jab user input seedha SQL query mein jod diya jaye. Parameterized Queries input ko sirf data maanti hain, code nahi.',
          example: 'Bank form mein aap sirf amount box mein number likh sakte ho, bank ke rules nahi badal sakte.',
          steps: ['HTTP GET aur POST samjho.', 'Database queries mein Prepared Statements use karo.', 'Cookies par HttpOnly aur Secure flags lagao.'],
          labPrompt: 'Safe terminal mein "nmap --demo" chalao.',
          labCommand: 'nmap --demo',
          importantPoints: ['Input validation hamesha server-side par karo.', 'CSP aur HSTS headers lagao.'],
          mistakes: ['Sirf browser validation par bharosa karna.'],
          notes: 'SQLi fix = Parameterized Queries. Cookies = HttpOnly + Secure.'
        },
        quiz: [
          { en: { q: 'Best defense against SQL Injection?', opts: ['Parameterized Queries', 'Hiding URL', 'Using HTTP', 'Longer HTML'], exp: 'Prepared statements separate SQL logic from user data.' }, hinglish: { q: 'SQL Injection rokne ka best tarika?', opts: ['Parameterized Queries', 'URL chhupana', 'HTTP use karna', 'Lamba HTML'], exp: 'Prepared statements SQL aur user data ko alag rakhti hain.' }, ans: 0 },
          { en: { q: 'Which cookie flag blocks JavaScript from reading cookies?', opts: ['HttpOnly', 'Public', 'Visible', 'Plain'], exp: 'HttpOnly protects session cookies against XSS.' }, hinglish: { q: 'Kaunsa cookie flag JavaScript ko cookie padhne se rokta hai?', opts: ['HttpOnly', 'Public', 'Visible', 'Plain'], exp: 'HttpOnly XSS se session cookie bachata hai.' }, ans: 0 },
          { en: { q: 'Where must input validation happen?', opts: ['Server-side (always)', 'Only in CSS', 'Nowhere', 'Only in comments'], exp: 'Client-side checks can be bypassed; server-side validation is mandatory.' }, hinglish: { q: 'Input validation kahan honi chahiye?', opts: ['Server-side par hamesha', 'Sirf CSS mein', 'Kahin nahi', 'Comments mein'], exp: 'Server-side validation mandatory hoti hai.' }, ans: 0 },
          { en: { q: 'What is OWASP Top 10?', opts: ['List of top 10 web security risks', 'A game', 'A Linux distro', 'A router'], exp: 'OWASP Top 10 is the global standard for web app security.' }, hinglish: { q: 'OWASP Top 10 kya hai?', opts: ['Top 10 web security risks ki list', 'Ek game', 'Linux distro', 'Router'], exp: 'OWASP Top 10 web security risks ki standard list hai.' }, ans: 0 },
          { en: { q: 'What does XSS stand for?', opts: ['Cross-Site Scripting', 'Extra Safe System', 'XML Server Sync', 'None'], exp: 'XSS involves injecting malicious scripts into web pages.' }, hinglish: { q: 'XSS ka full form kya hai?', opts: ['Cross-Site Scripting', 'Extra Safe System', 'XML Server Sync', 'None'], exp: 'XSS ka matlab Cross-Site Scripting hota hai.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-8-pentesting',
    level: 8,
    isFree: false,
    price: 299,
    en: { title: 'Practical Security Tools & Penetration Testing', desc: 'Hands-on with Nmap, Wireshark, Burp Suite Community, Gobuster, and isolated lab methodology.' },
    hinglish: { title: 'Practical Security Tools & Penetration Testing', desc: 'Isolated labs mein Nmap, Wireshark, Burp Suite Community aur pentesting methodology seekho.' },
    lessons: [
      {
        id: 'l8-1',
        en: {
          title: 'Authorized Port Discovery with Nmap',
          intro: 'Nmap helps defenders and authorized pentesters see which ports and services are exposed.',
          explanation: 'Closing unnecessary open ports immediately reduces a server’s attack surface.',
          example: 'Checking all doors and windows of your own house at night to make sure none were left unlocked.',
          steps: ['Confirm target is your isolated lab.', 'Run service discovery scan.', 'Disable unused services.'],
          labPrompt: 'Type "nmap --demo" in the safe terminal below.',
          labCommand: 'nmap --demo',
          importantPoints: ['Only scan systems you own or have written permission to test.'],
          mistakes: ['Scanning public IPs without authorization.'],
          notes: 'Nmap discovers open ports and services. Always close unused ports.'
        },
        hinglish: {
          title: 'Nmap Se Authorized Port Discovery',
          intro: 'Nmap se pata chalta hai ki server par kaunse ports aur services khuli hain.',
          explanation: 'Faltu open ports band karne se server turant zyada secure ho jata hai.',
          example: 'Raat ko apne ghar ke darwaze aur khidkiyan check karna ki koi khula toh nahi reh gaya.',
          steps: ['Confirm karo target aapka isolated lab hai.', 'Service discovery scan chalao.', 'Faltu services band karo.'],
          labPrompt: 'Safe terminal mein "nmap --demo" type karo.',
          labCommand: 'nmap --demo',
          importantPoints: ['Sirf apne ya authorized systems ko hi scan karo.'],
          mistakes: ['Bina permission public IPs scan karna.'],
          notes: 'Nmap open ports dikhata hai. Faltu ports hamesha band rakho.'
        },
        quiz: [
          { en: { q: 'What is Nmap used for?', opts: ['Network & port discovery', 'Video editing', 'Sending emails', 'Drawing'], exp: 'Nmap discovers hosts, open ports, and services.' }, hinglish: { q: 'Nmap kis kaam aata hai?', opts: ['Network aur port discovery', 'Video editing', 'Email bhejna', 'Drawing'], exp: 'Nmap open ports aur services discover karta hai.' }, ans: 0 },
          { en: { q: 'What should you do with unnecessary open ports?', opts: ['Close/disable them', 'Leave them open', 'Share publicly', 'Ignore'], exp: 'Closing unused ports reduces attack surface.' }, hinglish: { q: 'Faltu open ports ka kya karna chahiye?', opts: ['Band/disable kar do', 'Khula chhod do', 'Publicly share karo', 'Ignore karo'], exp: 'Faltu ports band karne se security badhti hai.' }, ans: 0 },
          { en: { q: 'Which tool analyzes live network packets?', opts: ['Wireshark', 'Notepad', 'Paint', 'Calculator'], exp: 'Wireshark is the standard packet analyzer.' }, hinglish: { q: 'Network packets analyze karne ka tool?', opts: ['Wireshark', 'Notepad', 'Paint', 'Calculator'], exp: 'Wireshark network packets analyze karta hai.' }, ans: 0 },
          { en: { q: 'Where should you practice Nmap?', opts: ['Isolated authorized labs', 'Random company servers', 'Stranger Wi-Fi', 'Nowhere'], exp: 'Always practice in legal, isolated labs.' }, hinglish: { q: 'Nmap kahan practice karna chahiye?', opts: ['Isolated authorized labs mein', 'Random servers par', 'Stranger Wi-Fi par', 'Kahin nahi'], exp: 'Hamesha legal isolated labs mein practice karo.' }, ans: 0 },
          { en: { q: 'Which tool is widely used for web proxy testing?', opts: ['Burp Suite Community', 'Excel', 'VLC', 'Word'], exp: 'Burp Suite Community inspects HTTP requests in authorized labs.' }, hinglish: { q: 'Web proxy testing ka popular tool?', opts: ['Burp Suite Community', 'Excel', 'VLC', 'Word'], exp: 'Burp Suite Community web traffic inspect karta hai.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-9-adv-network',
    level: 9,
    isFree: false,
    price: 349,
    en: { title: 'Advanced Network & Cloud Cybersecurity', desc: 'Firewalls, IDS/IPS, Active Directory security, API & Cloud security, and Incident Response.' },
    hinglish: { title: 'Advanced Network & Cloud Cybersecurity', desc: 'Firewalls, IDS/IPS, Active Directory security, API & Cloud security aur Incident Response seekho.' },
    lessons: [
      {
        id: 'l9-1',
        en: {
          title: 'Defense in Depth: Firewalls & IDS/IPS',
          intro: 'Enterprise networks use multiple independent layers of defense so no single failure breaks security.',
          explanation: 'Firewalls filter traffic by rules. IDS alerts on suspicious patterns. IPS actively blocks threats.',
          example: 'Firewall = Main gate, IDS = CCTV alert, IPS = Security guard stopping the intruder.',
          steps: ['Use default-deny inbound firewall rules.', 'Rate-limit SSH (port 22).', 'Monitor IDS logs regularly.'],
          labPrompt: 'Type "ping 127.0.0.1" to verify local interface reachability.',
          labCommand: 'ping 127.0.0.1',
          importantPoints: ['Never open all ports (0.0.0.0/0) on production servers.'],
          mistakes: ['Ignoring firewall alert logs.'],
          notes: 'Firewall = Filter. IDS = Detect & Alert. IPS = Detect & Block.'
        },
        hinglish: {
          title: 'Defense in Depth: Firewalls aur IDS/IPS',
          intro: 'Bade networks multiple security layers lagate hain taaki ek layer fail hone par bhi system safe rahe.',
          explanation: 'Firewall traffic filter karta hai. IDS alert deta hai. IPS threat ko khud block karta hai.',
          example: 'Firewall = Main gate, IDS = CCTV alert, IPS = Security guard.',
          steps: ['Default-deny inbound firewall rules lagao.', 'SSH (port 22) par rate-limit lagao.', 'IDS logs regular check karo.'],
          labPrompt: 'Safe terminal mein "ping 127.0.0.1" chalao.',
          labCommand: 'ping 127.0.0.1',
          importantPoints: ['Production server par kabhi saare ports open mat karo.'],
          mistakes: ['Firewall logs ignore karna.'],
          notes: 'Firewall = Filter. IDS = Alert. IPS = Block.'
        },
        quiz: [
          { en: { q: 'Difference between IDS and IPS?', opts: ['IDS alerts; IPS actively blocks', 'Same thing', 'IPS is Wi-Fi', 'IDS is a mouse'], exp: 'IPS sits inline to block detected threats.' }, hinglish: { q: 'IDS aur IPS mein fark?', opts: ['IDS alert deta hai; IPS block karta hai', 'Ek hi hain', 'IPS Wi-Fi hai', 'IDS mouse hai'], exp: 'IPS threats ko actively block karta hai.' }, ans: 0 },
          { en: { q: 'What is Defense in Depth?', opts: ['Multiple layers of security', 'One password', 'No firewall', 'Offline PC'], exp: 'Layered controls protect even if one layer fails.' }, hinglish: { q: 'Defense in Depth kya hai?', opts: ['Multiple security layers', 'Ek password', 'No firewall', 'Offline PC'], exp: 'Multiple layers se security strong hoti hai.' }, ans: 0 },
          { en: { q: 'Best inbound firewall policy?', opts: ['Default-deny, allow only needed ports', 'Allow everything', 'Disable firewall', 'Random'], exp: 'Least privilege minimizes exposure.' }, hinglish: { q: 'Best inbound firewall policy?', opts: ['Default-deny, sirf zaroori ports allow karo', 'Sab allow karo', 'Firewall band karo', 'Random'], exp: 'Sirf zaroori ports allow karna sabse safe hai.' }, ans: 0 },
          { en: { q: 'Why rate-limit SSH?', opts: ['Stops automated brute-force attempts', 'Makes SSH colorful', 'Deletes files', 'No reason'], exp: 'Rate limiting slows down password guessing.' }, hinglish: { q: 'SSH par rate-limit kyun lagate hain?', opts: ['Brute-force rokne ke liye', 'Color ke liye', 'Files delete karne', 'Koi wajah nahi'], exp: 'Rate-limiting se automated login attacks rukte hain.' }, ans: 0 },
          { en: { q: 'What does Least Privilege mean?', opts: ['Give users only the minimum access needed', 'Make everyone Admin', 'Share root password', 'No logins'], exp: 'Limiting privileges reduces blast radius.' }, hinglish: { q: 'Least Privilege ka matlab?', opts: ['Sirf utni hi permission do jitni zaroori hai', 'Sabko Admin banao', 'Root password share karo', 'No login'], exp: 'Kam permissions se risk kam hota hai.' }, ans: 0 }
        ]
      }
    ]
  },
  {
    id: 'level-10-bug-bounty',
    level: 10,
    isFree: false,
    price: 399,
    en: { title: 'Bug Bounty & Career Professional', desc: 'Responsible disclosure, professional security reports, CTF strategy, resume & interview prep.' },
    hinglish: { title: 'Bug Bounty & Career Professional', desc: 'Responsible disclosure, professional security reports, CTF strategy, resume aur interview prep.' },
    lessons: [
      {
        id: 'l10-1',
        en: {
          title: 'Responsible Disclosure & Report Writing',
          intro: 'Clear, ethical reporting is what turns a technical finding into a respected security contribution.',
          explanation: 'A quality report includes: Title, Severity, Scope, Steps to Reproduce, Impact, and Remediation.',
          example: 'Providing exact steps and a code fix helps developers patch bugs fast.',
          steps: ['Read program policy & scope.', 'Reproduce safely without touching other users’ data.', 'Submit privately and wait for patch.'],
          labPrompt: 'Type "cat notes.txt" to inspect your lab notes.',
          labCommand: 'cat notes.txt',
          importantPoints: ['Never disclose a bug publicly before it is fixed.'],
          mistakes: ['Submitting unverified automated scanner output.'],
          notes: 'Great Report = Title + Severity + Repro Steps + Impact + Fix.'
        },
        hinglish: {
          title: 'Responsible Disclosure aur Report Writing',
          intro: 'Achhi aur ethical report likhna aapko ek true professional banata hai.',
          explanation: 'Quality report mein Title, Severity, Scope, Steps to Reproduce, Impact aur Fix hona chahiye.',
          example: 'Exact steps aur fix batane se developers jaldi bug patch kar dete hain.',
          steps: ['Program policy aur scope padho.', 'Bina kisi nuksaan ke reproduce karo.', 'Privately submit karo aur fix ka wait karo.'],
          labPrompt: 'Safe terminal mein "cat notes.txt" type karo.',
          labCommand: 'cat notes.txt',
          importantPoints: ['Fix hone se pehle bug publicly disclose mat karo.'],
          mistakes: ['Bina verify kiye scanner output bhejna.'],
          notes: 'Achhi Report = Title + Severity + Repro Steps + Impact + Fix.'
        },
        quiz: [
          { en: { q: 'What is Responsible Disclosure?', opts: ['Reporting privately and allowing time to fix', 'Tweeting immediately', 'Selling bugs', 'Deleting data'], exp: 'Protects users by letting owners patch first.' }, hinglish: { q: 'Responsible Disclosure kya hai?', opts: ['Privately report karna aur fix ka time dena', 'Turant tweet karna', 'Bugs bechna', 'Data delete karna'], exp: 'Owner ko fix ka time dene se users safe rehte hain.' }, ans: 0 },
          { en: { q: 'What makes a report professional?', opts: ['Clear repro steps, impact & fix', 'All caps', 'Threats', 'Guessing'], exp: 'Actionable steps help developers fix issues quickly.' }, hinglish: { q: 'Report ko professional kya banata hai?', opts: ['Clear steps, impact aur fix', 'All caps', 'Dhamki', 'Andaza'], exp: 'Clear steps se developers jaldi fix karte hain.' }, ans: 0 },
          { en: { q: 'First step in any bug bounty program?', opts: ['Read scope & rules carefully', 'Run noisy scans', 'Ignore policy', 'Guess'], exp: 'Always stay strictly inside scope.' }, hinglish: { q: 'Bug bounty ka pehla step?', opts: ['Scope aur rules dhyan se padho', 'Noisy scan chalao', 'Policy ignore karo', 'Andaza'], exp: 'Hamesha scope ke andar rehkar test karo.' }, ans: 0 },
          { en: { q: 'What does CTF stand for?', opts: ['Capture The Flag', 'Copy The File', 'Create The Folder', 'None'], exp: 'CTFs are legal cybersecurity puzzle competitions.' }, hinglish: { q: 'CTF ka full form?', opts: ['Capture The Flag', 'Copy The File', 'Create The Folder', 'None'], exp: 'CTF legal cybersecurity competitions hote hain.' }, ans: 0 },
          { en: { q: 'If you encounter real user data during authorized testing, you should:', opts: ['Stop immediately and report', 'Download it', 'Share it', 'Modify it'], exp: 'Always respect user privacy.' }, hinglish: { q: 'Authorized testing mein real user data dikhe toh kya karein?', opts: ['Turant ruk jao aur report karo', 'Download karo', 'Share karo', 'Modify karo'], exp: 'User privacy ka hamesha dhyan rakho.' }, ans: 0 }
        ]
      }
    ]
  }
];

const GLOSSARY_TERMS = [
  { term: 'Ethical Hacker', en: 'An authorized cybersecurity professional who legally tests systems to strengthen defenses.', hinglish: 'Ek authorized cybersecurity professional jo legal permission se systems test karke unhe secure banata hai.' },
  { term: 'IP Address', en: 'A unique numeric address assigned to every device on a network.', hinglish: 'Network par har device ko milne wala unique number address.' },
  { term: 'DNS', en: 'Domain Name System — translates website names into IP addresses.', hinglish: 'Website ke naam ko IP address mein badalne wala system.' },
  { term: 'Firewall', en: 'A security system that filters incoming and outgoing network traffic.', hinglish: 'Network traffic ko filter karne wala security guard.' },
  { term: 'Encryption', en: 'Scrambling readable data with a key so only authorized users can read it.', hinglish: 'Data ko key se secret code mein badalna.' },
  { term: 'Hashing', en: 'A one-way mathematical function producing a unique digital fingerprint.', hinglish: 'One-way process jo data ka digital fingerprint banata hai.' },
  { term: 'Phishing', en: 'Fake emails or messages trying to trick users into revealing passwords or OTPs.', hinglish: 'Nakli emails/messages jo password ya OTP churaane ke liye bheje jate hain.' },
  { term: 'OWASP Top 10', en: 'The 10 most critical web application security risks.', hinglish: 'Web applications ke 10 sabse bade security risks ki list.' },
  { term: 'CTF (Capture The Flag)', en: 'Legal cybersecurity puzzle competitions for hands-on practice.', hinglish: 'Legal cybersecurity games jahan puzzles solve karke flags dhoondhne hote hain.' }
];

const FAQ_ITEMS = [
  { en: { q: 'Do I need prior coding or computer knowledge?', a: 'No! ShanHacks starts from Level 1 (Computer Fundamentals) in simple English or Hinglish.' }, hinglish: { q: 'Kya pehle se coding aani chahiye?', a: 'Bilkul nahi! ShanHacks Level 1 (Computer Fundamentals) se simple English ya Hinglish mein shuru hota hai.' } },
  { en: { q: 'How does UPI payment verification work?', a: 'Pay via UPI ID (9321517566@ybl) or QR code and send your payment screenshot + registered email on WhatsApp. Admin will send your unique Unlock Code to unlock the course instantly.' }, hinglish: { q: 'UPI payment verification kaise hota hai?', a: 'UPI ID (9321517566@ybl) ya QR par pay karo aur WhatsApp par screenshot + apna email bhejo. Admin aapko unique Unlock Code bhejega jisse course turant unlock ho jayega.' } },
  { en: { q: 'Are all labs legal and safe?', a: 'Yes. All exercises run in safe, isolated browser/virtual labs strictly for ethical education.' }, hinglish: { q: 'Kya saare labs legal aur safe hain?', a: 'Haan. Saari practice sirf safe aur isolated labs mein hoti hai.' } },
  { en: { q: 'Will I get a certificate?', a: 'Yes! Completing a course unlocks a downloadable Course-Completion Certificate with a unique ID and verification QR code.' }, hinglish: { q: 'Kya certificate milega?', a: 'Haan! Course complete karne par unique ID aur verification QR wala Course-Completion Certificate milega.' } }
];

const DAILY_FACT = {
  en: 'Over 80% of security breaches involve weak or reused passwords. Always use a password manager and enable 2FA!',
  hinglish: '80% se zyada security breaches kamzor ya baar-baar use kiye gaye passwords ki wajah se hote hain. Hamesha 2FA on rakho!'
};

// Compress uploaded screenshot to fit safely inside Firestore (< 300KB)
const compressImageToDataURL = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.65));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

// ============================================================================
// 5. MAIN APPLICATION
// ============================================================================
export default function App() {
  // Firebase Auth User
  const [fbUser, setFbUser] = useState(null);

  // App State
  const [lang, setLang] = useState('en');
  const [activeView, setActiveView] = useState('home'); // home | courses | roadmap | glossary | dashboard | lesson | admin
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persisted Collections (backed by Firestore + localStorage fallback for Vercel)
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shanhacks_students') || '[]');
    } catch {
      return [];
    }
  });
  const [payments, setPayments] = useState([]);
  const [announcements, setAnnouncements] = useState([
    { id: 'welcome-ann', date: '2026-12-14', text: 'Welcome to ShanHacks! Start with Levels 1–5 completely FREE and practice in our Safe Lab Terminal.' }
  ]);
  const [discussions, setDiscussions] = useState([]);

  // Local Device Unlocked Courses (persists in browser when student enters their Unique Unlock Code)
  const [localUnlockedCourses, setLocalUnlockedCourses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shanhacks_unlocked_courses') || '[]');
    } catch {
      return [];
    }
  });

  // Student Unlock Code Input States (in Payment Modal)
  const [unlockEmailInput, setUnlockEmailInput] = useState('');
  const [unlockCodeInput, setUnlockCodeInput] = useState('');
  const [unlockCodeError, setUnlockCodeError] = useState('');

  // Admin Unlock Code Generator States
  const [adminGenEmail, setAdminGenEmail] = useState('');
  const [adminGenPlan, setAdminGenPlan] = useState('ALL');
  const [adminGeneratedCode, setAdminGeneratedCode] = useState('');
  const [copiedGenCode, setCopiedGenCode] = useState(false);
  const [copiedWaTemplate, setCopiedWaTemplate] = useState(false);

  // Active Student Session
  const [currentStudentId, setCurrentStudentId] = useState(() => localStorage.getItem('shanhacks_current_student') || null);
  const currentStudent = useMemo(() => students.find((s) => s.id === currentStudentId) || null, [students, currentStudentId]);

  useEffect(() => {
    if (!db) {
      try {
        localStorage.setItem('shanhacks_students', JSON.stringify(students));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [students]);

  useEffect(() => {
    if (currentStudentId) localStorage.setItem('shanhacks_current_student', currentStudentId);
    else localStorage.removeItem('shanhacks_current_student');
  }, [currentStudentId]);

  // Admin Auth (Protected — NO hints shown on UI)
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminTab, setAdminTab] = useState('overview');

  // Modals & Active Lesson
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', phone: '', password: '' });

  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);

  const [paymentModalCourse, setPaymentModalCourse] = useState(null);
  const [paymentForm, setPaymentForm] = useState({ name: '', phone: '', utr: '', screenshot: null });
  const [copiedUpi, setCopiedUpi] = useState(false);

  const [certificateModalCourse, setCertificateModalCourse] = useState(null);
  const [previewScreenshot, setPreviewScreenshot] = useState(null);

  // Search, FAQ, Lab, Quiz, Discussion
  const [lessonSearch, setLessonSearch] = useState('');
  const [glossarySearch, setGlossarySearch] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [labInput, setLabInput] = useState('');
  const [labHistory, setLabHistory] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [miniChallengeChoice, setMiniChallengeChoice] = useState(null);
  const [newComment, setNewComment] = useState('');

  // Admin Forms
  const [editingPriceId, setEditingPriceId] = useState(null);
  const [editingPriceVal, setEditingPriceVal] = useState('');
  const [newAnnouncement, setNewAnnouncement] = useState('');
  const [newCourseForm, setNewCourseForm] = useState({ title: '', desc: '', level: 6, price: 199, isFree: false });
  const [newLessonForm, setNewLessonForm] = useState({ courseId: 'level-1-computer', title: '', explanation: '', labCommand: 'whoami' });

  // Toast Notification
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // ============================================================================
  // 6. FIREBASE AUTH + REALTIME FIRESTORE SYNC (RULE 1, 2, 3)
  // ============================================================================
  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Auth init error:', err);
      }
    };
    initAuth();
    const unsub = onAuthStateChanged(auth, (u) => setFbUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!fbUser || !db) return;

    const unsubCourses = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'courses'),
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.level || 0) - (b.level || 0));
          setCourses(list);
        } else {
          INITIAL_COURSES.forEach((c) => {
            setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'courses', c.id), c).catch(() => {});
          });
        }
      },
      (err) => console.error('Courses listener error:', err)
    );

    const unsubStudents = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'students'),
      (snap) => {
        setStudents(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (err) => console.error('Students listener error:', err)
    );

    const unsubPayments = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'payments'),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setPayments(list);
      },
      (err) => console.error('Payments listener error:', err)
    );

    const unsubAnnouncements = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'announcements'),
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          setAnnouncements(list);
        }
      },
      (err) => console.error('Announcements listener error:', err)
    );

    const unsubDiscussions = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'discussions'),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setDiscussions(list);
      },
      (err) => console.error('Discussions listener error:', err)
    );

    return () => {
      unsubCourses();
      unsubStudents();
      unsubPayments();
      unsubAnnouncements();
      unsubDiscussions();
    };
  }, [fbUser]);

  const t = UI_TEXT[lang];
  const UPI_ID = '9321517566@ybl';
  const WHATSAPP_NUM = '919321517566';

  const hasCourseAccess = (course) => {
    if (course.isFree) return true;
    if (localUnlockedCourses.includes('ALL') || localUnlockedCourses.includes(course.id)) return true;
    if (!currentStudent) return false;
    return (currentStudent.unlockedCourses || []).includes('ALL') || (currentStudent.unlockedCourses || []).includes(course.id);
  };

  const getCoursePaymentStatus = (courseId) => {
    if (!currentStudent) return null;
    const list = payments.filter((p) => p.studentId === currentStudent.id && p.courseId === courseId);
    return list.length ? list[0].status : null;
  };

  const getCourseProgress = (course) => {
    if (!currentStudent || !course.lessons?.length) return 0;
    const done = course.lessons.filter((l) => (currentStudent.completedLessons || []).includes(l.id)).length;
    return Math.round((done / course.lessons.length) * 100);
  };

  const getUserBadges = (student) => {
    if (!student) return [];
    const b = [];
    if ((student.completedLessons || []).length >= 1) b.push({ name: 'First Lab', icon: '🛡️' });
    if ((student.xp || 0) >= 100) b.push({ name: 'Cyber Initiate', icon: '⚡' });
    if ((student.streak || 0) >= 3) b.push({ name: '3-Day Streak', icon: '🔥' });
    if ((student.unlockedCourses || []).length >= 1 || localUnlockedCourses.length >= 1) b.push({ name: 'Pro Learner', icon: '👑' });
    return b;
  };

  // ============================================================================
  // 7. STUDENT AUTH & PROGRESS HANDLERS
  // ============================================================================
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (authMode === 'login') {
      const found = students.find((s) => s.email.toLowerCase() === authForm.email.toLowerCase() && s.password === authForm.password);
      if (!found) return showToast('Invalid email or password.', 'error');
      setCurrentStudentId(found.id);
      if (found.preferredLang) setLang(found.preferredLang);
      setAuthModalOpen(false);
      showToast(`Welcome back, ${found.name}!`);
    } else {
      if (!authForm.name || !authForm.email || !authForm.password) return showToast('Please fill all required fields.', 'error');
      if (students.some((s) => s.email.toLowerCase() === authForm.email.toLowerCase())) return showToast('Email already registered.', 'error');
      const newId = 'stu-' + Date.now();
      const newStudent = {
        id: newId,
        name: authForm.name.trim(),
        email: authForm.email.trim().toLowerCase(),
        phone: authForm.phone.trim() || 'Not Provided',
        password: authForm.password,
        xp: 25,
        streak: 1,
        preferredLang: lang,
        completedLessons: [],
        unlockedCourses: [],
        bookmarks: [],
        quizHistory: [],
        createdAt: Date.now()
      };
      if (db && fbUser) {
        await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', newId), newStudent);
      } else {
        setStudents((prev) => [...prev, newStudent]);
      }
      setCurrentStudentId(newId);
      setAuthModalOpen(false);
      showToast('Account created! +25 Welcome XP');
    }
  };

  const handleLanguageSwitch = async (nextLang) => {
    setLang(nextLang);
    if (currentStudent && db && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', currentStudent.id), { preferredLang: nextLang }).catch(() => {});
    }
  };

  const openCourse = (course, idx = 0) => {
    setSelectedCourseId(course.id);
    setSelectedLessonIndex(idx);
    setLabHistory([]);
    setLabInput('');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setActiveView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRunLab = (e) => {
    e.preventDefault();
    const cmd = labInput.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    let output = '';
    if (lower === 'clear') {
      setLabHistory([]);
      setLabInput('');
      return;
    } else if (lower === 'help') {
      output =
        'Available safe lab commands:\n  help            Show this command list\n  whoami          Show current lab user\n  pwd             Print working directory\n  ls -la          List all lab files\n  cat notes.txt   Read lab revision notes\n  uname -a        Show Linux kernel info\n  ping 127.0.0.1  Test localhost connectivity\n  nmap --demo     Run simulated local port discovery\n  clear           Clear terminal';
    } else if (lower === 'whoami') {
      output = currentStudent ? currentStudent.name.toLowerCase().replace(/\s+/g, '_') : 'shanhacks_student';
    } else if (lower === 'pwd') {
      output = '/home/shanhacks_student/isolated-lab';
    } else if (lower === 'ls' || lower === 'ls -la') {
      output = 'drwxr-xr-x  .hidden_config\n-rw-r--r--  notes.txt\n-rw-r--r--  check_pass.py\n-rw-r--r--  report_template.md\n-rw-r--r--  lab_scope.txt';
    } else if (lower === 'cat notes.txt') {
      output = '=== SHANHACKS SAFE LAB NOTES ===\nRule 1: Always obtain written permission before testing.\nRule 2: Practice strictly in isolated labs or authorized CTFs.\nRule 3: Document findings clearly with remediation steps.';
    } else if (lower === 'uname -a') {
      output = 'Linux shanhacks-lab 6.1.0-kali9-amd64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux';
    } else if (lower.startsWith('ping 127.0.0.1')) {
      output = 'PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.04 ms\n64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.03 ms\n--- 2 packets transmitted, 2 received, 0% packet loss ---';
    } else if (lower === 'nmap --demo') {
      output = 'Starting Nmap 7.94 (Isolated Demo Lab)\nNmap scan report for localhost (127.0.0.1)\nPORT    STATE SERVICE VERSION\n22/tcp  open  ssh     OpenSSH 9.2p1\n443/tcp open  https   nginx 1.24.0\nNmap done: 1 IP address scanned in 0.35s';
    } else {
      output = `shanhacks-lab: command not found: "${cmd}". Type "help" for safe commands.`;
    }
    setLabHistory((prev) => [...prev, { cmd, output }]);
    setLabInput('');
  };

  const handleCompleteLesson = async (lessonId) => {
    if (!currentStudent) {
      setAuthModalOpen(true);
      return showToast('Please login to save your progress.', 'error');
    }
    if ((currentStudent.completedLessons || []).includes(lessonId)) return;
    const updatedLessons = [...(currentStudent.completedLessons || []), lessonId];
    const updatedXp = (currentStudent.xp || 0) + 50;
    if (db && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', currentStudent.id), {
        completedLessons: updatedLessons,
        xp: updatedXp
      });
    } else {
      setStudents((prev) => prev.map((s) => (s.id === currentStudent.id ? { ...s, completedLessons: updatedLessons, xp: updatedXp } : s)));
    }
    showToast('Lesson Completed! +50 XP');
  };

  const handleToggleBookmark = async (lessonId) => {
    if (!currentStudent) return setAuthModalOpen(true);
    const current = currentStudent.bookmarks || [];
    const updated = current.includes(lessonId) ? current.filter((id) => id !== lessonId) : [...current, lessonId];
    if (db && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', currentStudent.id), { bookmarks: updated });
    } else {
      setStudents((prev) => prev.map((s) => (s.id === currentStudent.id ? { ...s, bookmarks: updated } : s)));
    }
  };

  const handleSubmitQuiz = async (lesson) => {
    let correct = 0;
    lesson.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.ans) correct++;
    });
    const score = Math.round((correct / lesson.quiz.length) * 100);
    setQuizSubmitted(true);
    if (currentStudent) {
      const xpGain = score >= 70 ? 40 : 10;
      const entry = { lessonId: lesson.id, lessonTitle: lesson[lang].title, score, date: new Date().toISOString().slice(0, 10) };
      if (db && fbUser) {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', currentStudent.id), {
          xp: (currentStudent.xp || 0) + xpGain,
          quizHistory: [entry, ...(currentStudent.quizHistory || [])]
        });
      } else {
        setStudents((prev) =>
          prev.map((s) =>
            s.id === currentStudent.id ? { ...s, xp: (s.xp || 0) + xpGain, quizHistory: [entry, ...(s.quizHistory || [])] } : s
          )
        );
      }
      showToast(score >= 70 ? `Passed with ${score}%! +40 XP` : `Scored ${score}%. Need 70% to pass. Try again!`, score >= 70 ? 'success' : 'error');
    }
  };

  const handleDownloadNotes = (lesson) => {
    const content = `SHANHACKS REVISION NOTES\n========================\nTopic: ${lesson[lang].title}\n\nSummary:\n${lesson[lang].notes}\n\nImportant Points:\n- ${lesson[lang].importantPoints.join('\n- ')}\n\nCommon Mistakes:\n- ${lesson[lang].mistakes.join('\n- ')}\n\nShanHacks — Think Like a Hacker. Protect Like a Professional.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ShanHacks-${lesson.id}-Notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Revision notes downloaded!');
  };

  const handlePostComment = async (e, lessonId) => {
    e.preventDefault();
    if (!currentStudent) {
      setAuthModalOpen(true);
      return showToast('Please login to post in discussion.', 'error');
    }
    if (!newComment.trim()) return;
    if (db && fbUser) {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'discussions'), {
        lessonId,
        author: currentStudent.name,
        text: newComment.trim(),
        date: new Date().toISOString().slice(0, 10),
        createdAt: Date.now()
      });
    } else {
      setDiscussions((prev) => [
        { id: 'disc-' + Date.now(), lessonId, author: currentStudent.name, text: newComment.trim(), date: new Date().toISOString().slice(0, 10) },
        ...prev
      ]);
    }
    setNewComment('');
  };

  // ============================================================================
  // 8. UPI PAYMENT, WHATSAPP & UNIQUE UNLOCK CODE HANDLERS
  // ============================================================================
  const openPaymentModal = (course) => {
    setPaymentForm({
      name: currentStudent?.name || '',
      phone: currentStudent?.phone && currentStudent.phone !== 'Not Provided' ? currentStudent.phone : '',
      utr: '',
      screenshot: null
    });
    setUnlockEmailInput(currentStudent?.email || '');
    setUnlockCodeInput('');
    setUnlockCodeError('');
    setPaymentModalCourse(course);
  };

  const handleRedeemUnlockCode = async (e) => {
    e.preventDefault();
    if (!paymentModalCourse) return;
    const cleanEmail = unlockEmailInput.trim().toLowerCase();
    const cleanCode = unlockCodeInput.trim().toUpperCase();

    if (!cleanEmail || !cleanCode) {
      setUnlockCodeError('Please enter both your Email and Unlock Code.');
      return;
    }

    const matchType = verifyShanUnlockCode(cleanEmail, paymentModalCourse.id, cleanCode);
    if (!matchType) {
      setUnlockCodeError('Invalid Unlock Code for this Email. Check spelling & try again.');
      showToast('Invalid Unlock Code for this Email.', 'error');
      return;
    }

    const unlockedValue = matchType === 'ALL' ? 'ALL' : paymentModalCourse.id;
    const updatedLocal = Array.from(new Set([...localUnlockedCourses, unlockedValue]));
    setLocalUnlockedCourses(updatedLocal);
    try {
      localStorage.setItem('shanhacks_unlocked_courses', JSON.stringify(updatedLocal));
    } catch {
      // ignore
    }

    // Also attach to student profile if logged in or matching email exists
    const targetStu = currentStudent || students.find((s) => s.email.toLowerCase() === cleanEmail);
    if (targetStu) {
      const nextStuCourses = Array.from(new Set([...(targetStu.unlockedCourses || []), unlockedValue]));
      if (db && fbUser) {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', targetStu.id), {
          unlockedCourses: nextStuCourses
        }).catch(() => {});
      } else {
        setStudents((prev) => prev.map((s) => (s.id === targetStu.id ? { ...s, unlockedCourses: nextStuCourses } : s)));
      }
    }

    setUnlockCodeError('');
    setUnlockCodeInput('');
    setPaymentModalCourse(null);
    showToast(matchType === 'ALL' ? 'Full Access Pass Unlocked! All courses are now open.' : 'Course Unlocked! You can start learning now.');
  };

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
    showToast('UPI ID copied!');
  };

  const handleScreenshotUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataURL(file);
      setPaymentForm((prev) => ({ ...prev, screenshot: compressed }));
      showToast('Screenshot attached!');
    } catch {
      showToast('Could not process image.', 'error');
    }
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    if (!paymentForm.name || !paymentForm.phone || !paymentForm.utr) {
      return showToast('Enter Name, Mobile, and UTR.', 'error');
    }
    const payId = 'PAY-' + Math.floor(10000 + Math.random() * 90000);
    const newPay = {
      id: payId,
      studentId: currentStudent?.id || 'guest',
      studentName: paymentForm.name.trim(),
      phone: paymentForm.phone.trim(),
      courseId: paymentModalCourse.id,
      courseTitle: paymentModalCourse.en.title,
      amount: paymentModalCourse.price,
      utr: paymentForm.utr.trim(),
      screenshot: paymentForm.screenshot,
      status: 'Under Verification',
      date: new Date().toLocaleString(),
      createdAt: Date.now()
    };
    if (db && fbUser) {
      await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'payments', payId), newPay);
    } else {
      setPayments((prev) => [newPay, ...prev]);
    }
    showToast('Submitted! Now send screenshot on WhatsApp to receive your Unlock Code.');
  };

  const getWhatsAppVerifyUrl = (course) => {
    const studentMail = currentStudent?.email || unlockEmailInput || 'Not Provided';
    const msg = `Hello ShanHacks Admin, I have completed UPI payment for verification:\n\nStudent Name: ${paymentForm.name || currentStudent?.name || ''}\nRegistered Email: ${studentMail}\nMobile Number: ${paymentForm.phone || ''}\nCourse Name: ${course.en.title}\nAmount Paid: ₹${course.price}\nTransaction Ref (UTR): ${paymentForm.utr || 'Attached in screenshot'}\n\nPlease send my Unique Unlock Code. (Attaching payment screenshot below)`;
    return `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`;
  };

  // ============================================================================
  // 9. PROTECTED ADMIN PANEL HANDLERS
  // ============================================================================
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminEmail.trim().toLowerCase() === 'sonuranass913@gmail.com' && adminPass === 'Indian@123') {
      setIsAdminAuth(true);
      setAdminError('');
      setAdminPass('');
      showToast('Admin access granted.');
    } else {
      setAdminError('Invalid email or password.');
      showToast('Invalid Admin credentials.', 'error');
    }
  };

  const handleGenerateAdminCode = (e) => {
    e.preventDefault();
    if (!adminGenEmail.trim()) {
      showToast('Enter student email first.', 'error');
      return;
    }
    const code = generateShanUnlockCode(adminGenEmail, adminGenPlan);
    setAdminGeneratedCode(code);
    setCopiedGenCode(false);
    setCopiedWaTemplate(false);
    showToast('Unique Unlock Code generated!');
  };

  const getAdminWhatsAppReplyText = () => {
    const selectedLabel =
      adminGenPlan === 'ALL'
        ? 'All Premium Courses (Full Access Pass)'
        : courses.find((c) => c.id === adminGenPlan)?.en?.title || adminGenPlan;
    return `Payment Verified! Welcome to ShanHacks.\n\nCourse: ${selectedLabel}\nRegistered Email: ${adminGenEmail.trim().toLowerCase()}\nYour Unique Unlock Code: ${adminGeneratedCode}\n\nHow to Unlock:\n1. Open ShanHacks -> Click "Unlock Course"\n2. Scroll to "Already Received Unlock Code?"\n3. Enter your Email & Code above -> Click "Unlock Course Now"`;
  };

  const handleApprovePayment = async (pay) => {
    if (!db || !fbUser) {
      setPayments((prev) => prev.map((p) => (p.id === pay.id ? { ...p, status: 'Approved' } : p)));
      return showToast(`Approved ${pay.id}!`);
    }
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'payments', pay.id), { status: 'Approved' });
    const stu = students.find((s) => s.id === pay.studentId);
    if (stu) {
      const unlocked = stu.unlockedCourses || [];
      if (!unlocked.includes(pay.courseId)) {
        await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', stu.id), {
          unlockedCourses: [...unlocked, pay.courseId]
        });
      }
    }
    showToast(`Approved ${pay.id}! Course unlocked for ${pay.studentName}.`);
  };

  const handleRejectPayment = async (payId) => {
    if (!db || !fbUser) {
      setPayments((prev) => prev.map((p) => (p.id === payId ? { ...p, status: 'Rejected' } : p)));
      return showToast(`Rejected ${payId}.`, 'error');
    }
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'payments', payId), { status: 'Rejected' });
    showToast(`Rejected ${payId}.`, 'error');
  };

  const handleSaveCoursePrice = async (courseId) => {
    const num = Math.max(0, Number(editingPriceVal) || 0);
    if (db && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'courses', courseId), { price: num, isFree: num === 0 });
    } else {
      setCourses((prev) => prev.map((c) => (c.id === courseId ? { ...c, price: num, isFree: num === 0 } : c)));
    }
    setEditingPriceId(null);
    showToast('Course price updated!');
  };

  const handleToggleCourseFree = async (course) => {
    const nextFree = !course.isFree;
    if (db && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'courses', course.id), {
        isFree: nextFree,
        price: nextFree ? 0 : course.price || 199
      });
    } else {
      setCourses((prev) =>
        prev.map((c) => (c.id === course.id ? { ...c, isFree: nextFree, price: nextFree ? 0 : c.price || 199 } : c))
      );
    }
    showToast('Course status updated!');
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!newCourseForm.title || !newCourseForm.desc) return;
    const id = 'course-' + Date.now();
    const created = {
      id,
      level: Number(newCourseForm.level),
      isFree: newCourseForm.isFree,
      price: newCourseForm.isFree ? 0 : Number(newCourseForm.price),
      en: { title: newCourseForm.title, desc: newCourseForm.desc },
      hinglish: { title: newCourseForm.title, desc: newCourseForm.desc },
      lessons: [
        {
          id: id + '-l1',
          en: {
            title: 'Introduction to ' + newCourseForm.title,
            intro: newCourseForm.desc,
            explanation: 'Created via ShanHacks Admin Panel. Follow safe, authorized lab practices.',
            example: 'Always test new skills inside an isolated virtual lab.',
            steps: ['Review the core concept.', 'Practice in the safe terminal.', 'Complete the quiz.'],
            labPrompt: 'Type "whoami" to verify your lab session.',
            labCommand: 'whoami',
            importantPoints: ['Stay ethical and legal at all times.'],
            mistakes: ['Skipping foundational concepts.'],
            notes: newCourseForm.desc
          },
          hinglish: {
            title: newCourseForm.title + ' ka Introduction',
            intro: newCourseForm.desc,
            explanation: 'ShanHacks Admin Panel se add kiya gaya lesson. Safe isolated labs mein practice karo.',
            example: 'Nayi skills hamesha isolated virtual lab mein test karo.',
            steps: ['Core concept samjho.', 'Safe terminal mein practice karo.', 'Quiz complete karo.'],
            labPrompt: 'Lab session check karne ke liye "whoami" type karo.',
            labCommand: 'whoami',
            importantPoints: ['Hamesha ethical aur legal raho.'],
            mistakes: ['Basic concepts skip karna.'],
            notes: newCourseForm.desc
          },
          quiz: [
            {
              en: { q: 'Where should you practice cybersecurity labs?', opts: ['Isolated authorized labs', 'Random sites', 'Others’ PCs', 'Nowhere'], exp: 'Always use isolated authorized labs.' },
              hinglish: { q: 'Labs kahan practice karni chahiye?', opts: ['Isolated authorized labs mein', 'Random sites par', 'Doosron ke PC par', 'Kahin nahi'], exp: 'Hamesha isolated authorized labs use karo.' },
              ans: 0
            }
          ]
        }
      ]
    };
    if (db && fbUser) {
      await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'courses', id), created);
    } else {
      setCourses((prev) => [...prev, created]);
    }
    setNewCourseForm({ title: '', desc: '', level: 6, price: 199, isFree: false });
    showToast('New course published!');
  };

  const handleAddLesson = async (e) => {
    e.preventDefault();
    if (!newLessonForm.title || !newLessonForm.explanation) return;
    const target = courses.find((c) => c.id === newLessonForm.courseId);
    if (!target) return;
    const newLesson = {
      id: 'les-' + Date.now(),
      en: {
        title: newLessonForm.title,
        intro: newLessonForm.title,
        explanation: newLessonForm.explanation,
        example: 'Apply this concept safely in your isolated lab.',
        steps: ['Read the explanation carefully.', 'Run the lab command.', 'Attempt the quiz.'],
        labPrompt: `Run "${newLessonForm.labCommand || 'help'}" in the safe terminal.`,
        labCommand: newLessonForm.labCommand || 'help',
        importantPoints: ['Practice ethically and document your learning.'],
        mistakes: ['Rushing without understanding fundamentals.'],
        notes: newLessonForm.explanation
      },
      hinglish: {
        title: newLessonForm.title,
        intro: newLessonForm.title,
        explanation: newLessonForm.explanation,
        example: 'Is concept ko apne isolated lab mein safely practice karo.',
        steps: ['Explanation dhyan se padho.', 'Lab command chalao.', 'Quiz attempt karo.'],
        labPrompt: `Safe terminal mein "${newLessonForm.labCommand || 'help'}" chalao.`,
        labCommand: newLessonForm.labCommand || 'help',
        importantPoints: ['Hamesha ethical aur legal practice karo.'],
        mistakes: ['Fundamentals bina samjhe aage badhna.'],
        notes: newLessonForm.explanation
      },
      quiz: [
        {
          en: { q: 'Which rule comes first in ethical hacking?', opts: ['Written authorization', 'Guessing', 'No scope', 'Random scanning'], exp: 'Always obtain written authorization.' },
          hinglish: { q: 'Ethical hacking ka pehla rule kya hai?', opts: ['Written authorization', 'Andaza', 'No scope', 'Random scanning'], exp: 'Hamesha written permission lo.' },
          ans: 0
        }
      ]
    };
    if (db && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'courses', target.id), {
        lessons: [...(target.lessons || []), newLesson]
      });
    } else {
      setCourses((prev) =>
        prev.map((c) => (c.id === target.id ? { ...c, lessons: [...(c.lessons || []), newLesson] } : c))
      );
    }
    setNewLessonForm({ ...newLessonForm, title: '', explanation: '' });
    showToast('New lesson added to course!');
  };

  const handleToggleStudentAccess = async (student, courseId) => {
    const current = student.unlockedCourses || [];
    const updated = current.includes(courseId) ? current.filter((id) => id !== courseId) : [...current, courseId];
    if (db && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'students', student.id), { unlockedCourses: updated });
    } else {
      setStudents((prev) => prev.map((s) => (s.id === student.id ? { ...s, unlockedCourses: updated } : s)));
    }
    showToast('Student access updated!');
  };

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    if (!newAnnouncement.trim()) return;
    if (db && fbUser) {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'announcements'), {
        text: newAnnouncement.trim(),
        date: new Date().toISOString().slice(0, 10),
        createdAt: Date.now()
      });
    } else {
      setAnnouncements((prev) => [
        { id: 'ann-' + Date.now(), text: newAnnouncement.trim(), date: new Date().toISOString().slice(0, 10) },
        ...prev
      ]);
    }
    setNewAnnouncement('');
    showToast('Announcement published!');
  };

  // Derived Analytics
  const approvedPayments = payments.filter((p) => p.status === 'Approved');
  const totalRevenue = approvedPayments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const pendingCount = payments.filter((p) => p.status === 'Under Verification' || p.status === 'Pending').length;
  const leaderboard = useMemo(() => [...students].sort((a, b) => (b.xp || 0) - (a.xp || 0)), [students]);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId);
  const activeLesson = selectedCourse?.lessons?.[selectedLessonIndex];

  // Reusable Course Card
  const CourseCard = ({ course }) => {
    const unlocked = hasCourseAccess(course);
    const payStatus = getCoursePaymentStatus(course.id);
    const progress = getCourseProgress(course);

    return (
      <div className="group bg-[#111116] border border-zinc-800/90 hover:border-red-500/60 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,30,56,0.12)]">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-700 text-zinc-300">
              {t.level} {course.level}
            </span>
            {course.isFree ? (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                {t.freeBadge}
              </span>
            ) : unlocked ? (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Unlock className="w-3 h-3" /> {t.unlockedBadge}
              </span>
            ) : (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 flex items-center gap-1">
                <Lock className="w-3 h-3" /> ₹{course.price}
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors mb-2">{course[lang]?.title || course.en.title}</h3>
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">{course[lang]?.desc || course.en.desc}</p>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-zinc-500 mb-3">
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-red-500" /> {course.lessons?.length || 0} {t.lessons}
            </span>
            {unlocked && currentStudent && <span className="text-zinc-300 font-mono">{progress}%</span>}
          </div>

          {unlocked && currentStudent && (
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all" style={{ width: `${progress}%` }} />
            </div>
          )}

          {unlocked ? (
            <button
              onClick={() => openCourse(course, 0)}
              className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" /> {progress > 0 ? t.continueCourse : t.startCourse}
            </button>
          ) : payStatus === 'Under Verification' || payStatus === 'Pending' ? (
            <div className="space-y-2">
              <div className="w-full py-2 px-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-semibold text-xs flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" /> {t.pendingBadge}
              </div>
              <button
                onClick={() => openPaymentModal(course)}
                className="w-full py-2 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs text-red-400 font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Key className="w-3.5 h-3.5" /> Enter Unlock Code
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => openCourse(course, 0)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" /> {t.previewCourse}
              </button>
              <button
                onClick={() => openPaymentModal(course)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" /> {t.buyCourse}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-red-600 selection:text-white"
      style={{ backgroundImage: 'radial-gradient(rgba(255, 30, 56, 0.08) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
    >
      {/* TOAST */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl border shadow-2xl flex items-center gap-2.5 text-sm font-medium ${
            toast.type === 'error' ? 'bg-red-950/95 border-red-500 text-red-200' : 'bg-zinc-900/95 border-emerald-500 text-emerald-300'
          }`}
        >
          {toast.type === 'error' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
          {toast.msg}
        </div>
      )}

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#09090b]/92 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <button onClick={() => { setActiveView('home'); setMobileMenuOpen(false); }} className="flex items-center gap-2 text-left cursor-pointer shrink-0">
            <ShanHacksLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <div>
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                Shan<span className="text-red-500">Hacks</span>
              </span>
              <p className="text-[10px] text-zinc-400 hidden md:block leading-none">{t.tagline}</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'home', label: t.navHome },
              { id: 'courses', label: t.navCourses },
              { id: 'roadmap', label: t.navRoadmap },
              { id: 'dashboard', label: t.navDashboard },
              { id: 'glossary', label: t.navGlossary }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeView === item.id ? 'bg-red-600/15 text-red-400 border border-red-500/30' : 'text-zinc-300 hover:text-white hover:bg-zinc-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Red-Bordered Admin Button + EN/Hinglish + Auth */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => { setActiveView('admin'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                activeView === 'admin'
                  ? 'bg-red-600 border-red-500 text-white shadow-[0_0_15px_rgba(255,30,56,0.4)]'
                  : 'bg-red-950/40 border-red-500/70 text-red-400 hover:bg-red-600 hover:text-white'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{t.navAdmin}</span>
            </button>

            <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-[11px] sm:text-xs font-semibold">
              <button onClick={() => handleLanguageSwitch('en')} className={`px-2 py-1 rounded-md cursor-pointer ${lang === 'en' ? 'bg-red-600 text-white' : 'text-zinc-400'}`}>
                EN
              </button>
              <button onClick={() => handleLanguageSwitch('hinglish')} className={`px-2 py-1 rounded-md cursor-pointer ${lang === 'hinglish' ? 'bg-red-600 text-white' : 'text-zinc-400'}`}>
                Hinglish
              </button>
            </div>

            {currentStudent ? (
              <div className="hidden sm:flex items-center gap-1.5">
                <button onClick={() => setActiveView('dashboard')} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-medium cursor-pointer">
                  <User className="w-3.5 h-3.5 text-red-400" />
                  <span className="max-w-[90px] truncate">{currentStudent.name}</span>
                  <span className="text-amber-400 font-mono">{currentStudent.xp || 0}XP</span>
                </button>
                <button onClick={() => { setCurrentStudentId(null); showToast('Logged out.'); }} className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-red-400 cursor-pointer">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button onClick={() => setAuthModalOpen(true)} className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold cursor-pointer">
                <LogIn className="w-3.5 h-3.5" /> {t.login}
              </button>
            )}

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 cursor-pointer">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#111116] border-b border-zinc-800 px-4 py-3 space-y-1">
            {[
              { id: 'home', label: t.navHome },
              { id: 'courses', label: t.navCourses },
              { id: 'roadmap', label: t.navRoadmap },
              { id: 'dashboard', label: t.navDashboard },
              { id: 'glossary', label: t.navGlossary }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveView(item.id); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${activeView === item.id ? 'bg-red-600/20 text-red-400' : 'text-zinc-300'}`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-zinc-800">
              {currentStudent ? (
                <button onClick={() => { setCurrentStudentId(null); setMobileMenuOpen(false); }} className="w-full py-2.5 rounded-lg bg-zinc-900 text-red-400 text-sm font-semibold">
                  {t.logout} ({currentStudent.name})
                </button>
              ) : (
                <button onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }} className="w-full py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold">
                  {t.login}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ==================================================================== */}
      {/* VIEW: HOMEPAGE */}
      {/* ==================================================================== */}
      {activeView === 'home' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-16">
          {announcements.length > 0 && (
            <div className="bg-red-950/30 border border-red-500/35 rounded-2xl px-4 py-3 flex items-center gap-3 text-xs sm:text-sm">
              <Bell className="w-4 h-4 text-red-400 shrink-0" />
              <p className="text-zinc-200"><strong className="text-red-400 mr-1.5">Announcement:</strong>{announcements[0].text}</p>
            </div>
          )}

          {/* Hero */}
          <section className="rounded-3xl bg-gradient-to-br from-[#111116] via-[#09090b] to-[#1a080d] border border-red-500/25 p-7 sm:p-12 shadow-[0_0_50px_rgba(255,30,56,0.08)]">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono mb-5">
                <Terminal className="w-3.5 h-3.5" /> {t.heroBadge}
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">{t.heroTitle}</h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-8">{t.heroSub}</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => openCourse(courses[0], 0)} className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(255,30,56,0.35)] cursor-pointer">
                  <Play className="w-4 h-4" /> {t.ctaFree}
                </button>
                <button onClick={() => setActiveView('courses')} className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer">
                  <Shield className="w-4 h-4 text-red-400" /> {t.ctaPremium}
                </button>
              </div>
            </div>
          </section>

          {/* Daily Fact + Mini Challenge */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-mono uppercase text-red-400 font-bold">Daily Cybersecurity Fact</span>
                <p className="text-sm text-zinc-300 mt-1">{DAILY_FACT[lang]}</p>
              </div>
            </div>
            <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Daily Mini Challenge</span>
                <p className="text-sm text-white font-medium mt-1">
                  {lang === 'en' ? 'Default port for encrypted HTTPS?' : 'Encrypted HTTPS ka default port?'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['21', '80', '443', '22'].map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setMiniChallengeChoice(p);
                      if (p === '443') showToast('Correct! Port 443 is HTTPS.');
                      else showToast('Try again!', 'error');
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                      miniChallengeChoice === p
                        ? p === '443' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-red-500/20 border-red-500 text-red-300'
                        : 'bg-zinc-900 border-zinc-700 text-zinc-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Welcome & Why Learn */}
          <section className="space-y-8">
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">{t.welcomeTitle}</h2>
              <p className="text-zinc-400 leading-relaxed">{t.welcomeDesc}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-red-400 mb-4">{t.whyTitle}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.whyCards.map((card, i) => (
                  <div key={i} className="bg-[#111116] border border-zinc-800 rounded-2xl p-5">
                    <div className="w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 font-mono font-bold mb-3">0{i + 1}</div>
                    <h4 className="font-bold text-white mb-1.5">{card.title}</h4>
                    <p className="text-sm text-zinc-400">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Free Courses */}
          <section className="space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.freeCoursesTitle}</h2>
              <p className="text-zinc-400 text-sm mt-1">{t.freeCoursesSub}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.filter((c) => c.isFree).map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          </section>

          {/* Premium Courses */}
          <section className="space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.premiumCoursesTitle}</h2>
              <p className="text-zinc-400 text-sm mt-1">{t.premiumCoursesSub}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.filter((c) => !c.isFree).map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          </section>

          {/* How It Works */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.howItWorksTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.howSteps.map((s) => (
                <div key={s.step} className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 relative overflow-hidden">
                  <span className="text-4xl font-black text-red-500/15 font-mono absolute top-3 right-4">{s.step}</span>
                  <h4 className="font-bold text-white text-lg mb-2">{s.title}</h4>
                  <p className="text-sm text-zinc-400">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t.faqTitle}</h2>
            {FAQ_ITEMS.map((item, idx) => (
              <div key={idx} className="bg-[#111116] border border-zinc-800 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)} className="w-full px-5 py-4 text-left flex items-center justify-between font-semibold text-white cursor-pointer">
                  <span>{item[lang].q}</span>
                  <ChevronDown className={`w-4 h-4 text-red-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-4 text-sm text-zinc-400 border-t border-zinc-800/70 pt-3">{item[lang].a}</div>}
              </div>
            ))}
          </section>

          {/* Contact */}
          <section className="bg-[#111116] border border-zinc-800 rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{t.contactTitle}</h2>
              <p className="text-zinc-400 text-sm max-w-xl">{t.contactDesc}</p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent('Hi ShanHacks Support, I have a question.')}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shrink-0"
            >
              <MessageCircle className="w-4 h-4" /> {t.whatsappSupport}
            </a>
          </section>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW: COURSES */}
      {/* ==================================================================== */}
      {activeView === 'courses' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">{t.navCourses}</h1>
              <p className="text-sm text-zinc-400 mt-1">Levels 1–5 Free • Levels 6–10 Premium Career Track</p>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={lessonSearch}
                onChange={(e) => setLessonSearch(e.target.value)}
                placeholder={t.searchLessons}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#111116] border border-zinc-800 text-sm text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses
              .filter((c) => (c[lang]?.title || c.en.title).toLowerCase().includes(lessonSearch.toLowerCase()) || (c[lang]?.desc || c.en.desc).toLowerCase().includes(lessonSearch.toLowerCase()))
              .map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW: 10-LEVEL ROADMAP */}
      {/* ==================================================================== */}
      {activeView === 'roadmap' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-white">{t.roadmapTitle}</h1>
            <p className="text-zinc-400 text-sm mt-1">{t.roadmapSub}</p>
          </div>
          <div className="space-y-4">
            {courses.map((c) => (
              <div key={c.id} className="bg-[#111116] border border-zinc-800 hover:border-red-500/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center font-mono font-black text-red-400 shrink-0">
                    L{c.level}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-white">{c[lang]?.title || c.en.title}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.isFree ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>
                        {c.isFree ? t.freeBadge : `₹${c.price}`}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400">{c[lang]?.desc || c.en.desc}</p>
                  </div>
                </div>
                <button onClick={() => openCourse(c, 0)} className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-red-600 border border-zinc-700 text-xs font-semibold text-white shrink-0 cursor-pointer">
                  Open →
                </button>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW: GLOSSARY & FAQ */}
      {/* ==================================================================== */}
      {activeView === 'glossary' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white">Beginner Cybersecurity Glossary</h1>
                <p className="text-zinc-400 text-sm mt-1">Simple explanations of common ethical hacking terms.</p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  placeholder="Search terms..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#111116] border border-zinc-800 text-sm text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GLOSSARY_TERMS.filter((g) => g.term.toLowerCase().includes(glossarySearch.toLowerCase()) || g[lang].toLowerCase().includes(glossarySearch.toLowerCase())).map((g, i) => (
                <div key={i} className="bg-[#111116] border border-zinc-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-red-400 font-mono mb-1.5">{g.term}</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{g[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">{t.faqTitle}</h2>
            {FAQ_ITEMS.map((item, idx) => (
              <div key={idx} className="bg-[#111116] border border-zinc-800 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)} className="w-full px-5 py-4 text-left flex items-center justify-between font-semibold text-white cursor-pointer">
                  <span>{item[lang].q}</span>
                  <ChevronDown className={`w-4 h-4 text-red-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-4 text-sm text-zinc-400 border-t border-zinc-800/70 pt-3">{item[lang].a}</div>}
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW: LESSON PLAYER + SAFE LAB + 5-MCQ QUIZ + DISCUSSION */}
      {/* ==================================================================== */}
      {activeView === 'lesson' && selectedCourse && activeLesson && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button onClick={() => setActiveView('courses')} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> Back to Courses
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleToggleBookmark(activeLesson.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                  (currentStudent?.bookmarks || []).includes(activeLesson.id) ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" /> {(currentStudent?.bookmarks || []).includes(activeLesson.id) ? t.bookmarked : t.bookmark}
              </button>
              <button onClick={() => handleDownloadNotes(activeLesson)} className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-red-500/40 text-xs font-semibold text-zinc-200 flex items-center gap-1.5 cursor-pointer">
                <Download className="w-3.5 h-3.5 text-red-400" /> {t.downloadNotes}
              </button>
            </div>
          </div>

          {!hasCourseAccess(selectedCourse) && (
            <div className="bg-red-950/40 border border-red-500/50 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-red-400 shrink-0" />
                <p className="text-sm text-red-200">
                  Free Preview of <strong>{selectedCourse[lang]?.title || selectedCourse.en.title}</strong>. Unlock full access & certificate for ₹{selectedCourse.price}.
                </p>
              </div>
              <button onClick={() => openPaymentModal(selectedCourse)} className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shrink-0 cursor-pointer">
                {t.buyCourse} (₹{selectedCourse.price})
              </button>
            </div>
          )}

          {selectedCourse.lessons.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {selectedCourse.lessons.map((les, idx) => (
                <button
                  key={les.id}
                  onClick={() => { setSelectedLessonIndex(idx); setQuizAnswers({}); setQuizSubmitted(false); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    idx === selectedLessonIndex ? 'bg-red-600 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                  }`}
                >
                  Lesson {idx + 1}: {les[lang]?.title || les.en.title}
                </button>
              ))}
            </div>
          )}

          <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-mono text-red-400 uppercase">{selectedCourse[lang]?.title || selectedCourse.en.title} • Lesson {selectedLessonIndex + 1}</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{activeLesson[lang]?.title || activeLesson.en.title}</h1>
            </div>

            <div className="space-y-3">
              <p className="text-zinc-200 font-medium">{activeLesson[lang]?.intro || activeLesson.en.intro}</p>
              <p className="text-zinc-400 leading-relaxed">{activeLesson[lang]?.explanation || activeLesson.en.explanation}</p>
            </div>

            <div className="bg-zinc-900/80 border-l-4 border-red-500 rounded-r-xl p-4">
              <h4 className="text-xs font-mono uppercase text-red-400 font-bold mb-1">Real-Life Example</h4>
              <p className="text-sm text-zinc-200">{activeLesson[lang]?.example || activeLesson.en.example}</p>
            </div>

            <div>
              <h3 className="text-base font-bold text-white mb-2.5">Step-by-Step Guide</h3>
              <ol className="space-y-2">
                {(activeLesson[lang]?.steps || activeLesson.en.steps).map((st, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <span className="w-5 h-5 rounded-full bg-red-600/20 text-red-400 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    {st}
                  </li>
                ))}
              </ol>
            </div>

            {/* Interactive Safe Lab Terminal */}
            <div className="rounded-2xl overflow-hidden border border-zinc-700 bg-[#050508]">
              <div className="px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-zinc-400 ml-2">shanhacks-safe-lab:~</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">ISOLATED SAFE LAB</span>
              </div>
              <div className="p-4 font-mono text-xs sm:text-sm space-y-2">
                <p className="text-zinc-400"># {activeLesson[lang]?.labPrompt || activeLesson.en.labPrompt} (or type "help")</p>
                {labHistory.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-emerald-400"><span className="text-red-400">student@shanhacks:~$</span> {item.cmd}</div>
                    <pre className="text-zinc-200 whitespace-pre-wrap pl-2 border-l border-zinc-800">{item.output}</pre>
                  </div>
                ))}
                <form onSubmit={handleRunLab} className="flex items-center gap-2 pt-1">
                  <span className="text-red-400 shrink-0">student@shanhacks:~$</span>
                  <input
                    type="text"
                    value={labInput}
                    onChange={(e) => setLabInput(e.target.value)}
                    placeholder={activeLesson[lang]?.labCommand || 'help'}
                    className="flex-1 bg-transparent text-white focus:outline-none"
                  />
                  <button type="submit" className="px-3 py-1 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-sans font-semibold cursor-pointer">
                    Run
                  </button>
                </form>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-950/20 border border-emerald-500/25 rounded-xl p-4">
                <h4 className="text-sm font-bold text-emerald-400 mb-2 flex items-center gap-1.5"><CheckCircle className="w-4 h-4" /> Important Points</h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 list-disc pl-4">
                  {(activeLesson[lang]?.importantPoints || activeLesson.en.importantPoints).map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>
              <div className="bg-red-950/20 border border-red-500/25 rounded-xl p-4">
                <h4 className="text-sm font-bold text-red-400 mb-2 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> Common Mistakes</h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 list-disc pl-4">
                  {(activeLesson[lang]?.mistakes || activeLesson.en.mistakes).map((m, i) => <li key={i}>{m}</li>)}
                </ul>
              </div>
            </div>

            {/* 5-MCQ Quiz */}
            <div className="border-t border-zinc-800 pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2"><Zap className="w-5 h-5 text-red-500" /> {t.takeQuiz}</h3>
                <span className="text-xs font-mono text-zinc-400">{t.passMark}</span>
              </div>
              <div className="space-y-4">
                {(activeLesson.quiz || []).map((q, qIdx) => (
                  <div key={qIdx} className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 space-y-3">
                    <p className="font-semibold text-sm text-white">{qIdx + 1}. {q[lang]?.q || q.en.q}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(q[lang]?.opts || q.en.opts).map((opt, oIdx) => {
                        const selected = quizAnswers[qIdx] === oIdx;
                        const isCorrect = q.ans === oIdx;
                        let style = 'bg-[#0b0c10] border-zinc-800 text-zinc-300 hover:border-zinc-600';
                        if (quizSubmitted) {
                          if (isCorrect) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                          else if (selected && !isCorrect) style = 'bg-red-500/20 border-red-500 text-red-300';
                        } else if (selected) {
                          style = 'bg-red-600/20 border-red-500 text-white';
                        }
                        return (
                          <button key={oIdx} disabled={quizSubmitted} onClick={() => setQuizAnswers((p) => ({ ...p, [qIdx]: oIdx }))} className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer ${style}`}>
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-xs text-zinc-400 bg-zinc-950/80 p-2.5 rounded-lg border border-zinc-800">
                        <strong className="text-emerald-400">Explanation:</strong> {q[lang]?.exp || q.en.exp}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {!quizSubmitted ? (
                  <button onClick={() => handleSubmitQuiz(activeLesson)} className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm cursor-pointer">
                    Submit Quiz
                  </button>
                ) : (
                  <button onClick={() => { setQuizAnswers({}); setQuizSubmitted(false); }} className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer">
                    <RefreshCw className="w-4 h-4" /> {t.retakeQuiz}
                  </button>
                )}

                <button
                  onClick={() => handleCompleteLesson(activeLesson.id)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer ${
                    (currentStudent?.completedLessons || []).includes(activeLesson.id)
                      ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-400'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" /> {(currentStudent?.completedLessons || []).includes(activeLesson.id) ? t.completed : t.markCompleted}
                </button>
              </div>
            </div>

            {/* Lesson Discussion */}
            <div className="border-t border-zinc-800 pt-6 space-y-4">
              <h3 className="text-lg font-bold text-white">Lesson Discussion</h3>
              <form onSubmit={(e) => handlePostComment(e, activeLesson.id)} className="flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Ask a doubt or share a takeaway..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white"
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                  <Send className="w-3.5 h-3.5" /> Post
                </button>
              </form>
              <div className="space-y-2.5">
                {discussions.filter((d) => d.lessonId === activeLesson.id).map((c) => (
                  <div key={c.id} className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-sm">
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span className="font-bold text-zinc-200">{c.author}</span>
                      <span>{c.date}</span>
                    </div>
                    <p className="text-zinc-300">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW: STUDENT DASHBOARD */}
      {/* ==================================================================== */}
      {activeView === 'dashboard' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          {!currentStudent ? (
            <div className="bg-[#111116] border border-zinc-800 rounded-3xl p-10 text-center max-w-lg mx-auto space-y-4">
              <User className="w-12 h-12 text-red-500 mx-auto" />
              <h2 className="text-2xl font-bold text-white">Student Dashboard</h2>
              <p className="text-sm text-zinc-400">Create a free account or login to save your XP, streak, completed lessons, payment verification, and certificates.</p>
              <button onClick={() => setAuthModalOpen(true)} className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm cursor-pointer">
                {t.login}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5">
                  <p className="text-xs text-zinc-400">Student</p>
                  <h3 className="text-lg font-bold text-white mt-1">{currentStudent.name}</h3>
                  <p className="text-xs text-zinc-500">{currentStudent.email}</p>
                </div>
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                  <div><p className="text-xs text-zinc-400">Total XP</p><h3 className="text-2xl font-black text-amber-400 font-mono mt-1">{currentStudent.xp || 0} XP</h3></div>
                  <Zap className="w-8 h-8 text-amber-500/40" />
                </div>
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                  <div><p className="text-xs text-zinc-400">Daily Streak</p><h3 className="text-2xl font-black text-red-400 font-mono mt-1">{currentStudent.streak || 1} Days</h3></div>
                  <Flame className="w-8 h-8 text-red-500/40" />
                </div>
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                  <div><p className="text-xs text-zinc-400">Completed Lessons</p><h3 className="text-2xl font-black text-emerald-400 font-mono mt-1">{(currentStudent.completedLessons || []).length}</h3></div>
                  <CheckCircle className="w-8 h-8 text-emerald-500/40" />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2"><Award className="w-4 h-4 text-red-400" /> Unlocked Badges</h3>
                  <div className="flex flex-wrap gap-2">
                    {getUserBadges(currentStudent).length === 0 ? (
                      <p className="text-xs text-zinc-500">Complete your first lesson to unlock badges!</p>
                    ) : (
                      getUserBadges(currentStudent).map((b, i) => (
                        <span key={i} className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-semibold text-zinc-200">{b.icon} {b.name}</span>
                      ))
                    )}
                  </div>
                </div>
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2"><Trophy className="w-4 h-4 text-amber-400" /> Leaderboard</h3>
                  <div className="space-y-2">
                    {leaderboard.slice(0, 5).map((u, idx) => (
                      <div key={u.id} className="flex items-center justify-between text-xs sm:text-sm px-3 py-2 rounded-lg bg-zinc-900/70">
                        <span className="text-zinc-200"><strong className="text-red-400 mr-2">#{idx + 1}</strong>{u.name}</span>
                        <span className="font-mono text-amber-400">{u.xp || 0} XP</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enrolled Courses & Certificates */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Your Courses & Certificates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {courses.filter((c) => hasCourseAccess(c)).map((c) => {
                    const prog = getCourseProgress(c);
                    return (
                      <div key={c.id} className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
                        <div>
                          <h4 className="font-bold text-white">{c[lang]?.title || c.en.title}</h4>
                          <div className="flex justify-between text-xs text-zinc-400 mt-2 mb-1"><span>Progress</span><span className="font-mono text-zinc-200">{prog}%</span></div>
                          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-red-500" style={{ width: `${prog}%` }} /></div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openCourse(c, 0)} className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer">{t.continueCourse}</button>
                          {prog === 100 && (
                            <button onClick={() => setCertificateModalCourse(c)} className="px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1 cursor-pointer">
                              <Award className="w-3.5 h-3.5" /> Certificate
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Payment History */}
              <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-lg font-bold text-white">Payment History</h3>
                {payments.filter((p) => p.studentId === currentStudent.id).length === 0 ? (
                  <p className="text-sm text-zinc-500">No payments submitted yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="text-zinc-400 border-b border-zinc-800">
                        <tr><th className="py-2 pr-4">Course</th><th className="py-2 pr-4">Amount</th><th className="py-2 pr-4">UTR</th><th className="py-2">Status</th></tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/70">
                        {payments.filter((p) => p.studentId === currentStudent.id).map((p) => (
                          <tr key={p.id}>
                            <td className="py-3 pr-4 font-medium text-white">{p.courseTitle}</td>
                            <td className="py-3 pr-4 font-mono">₹{p.amount}</td>
                            <td className="py-3 pr-4 font-mono text-zinc-400">{p.utr}</td>
                            <td className="py-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${p.status === 'Approved' ? 'bg-emerald-500/15 text-emerald-400' : p.status === 'Rejected' ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-300'}`}>
                                {p.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW: PROTECTED ADMIN PANEL */}
      {/* ==================================================================== */}
      {activeView === 'admin' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          {!isAdminAuth ? (
            <div className="max-w-md mx-auto bg-[#111116] border border-red-500/40 rounded-3xl p-8 space-y-5 shadow-[0_0_40px_rgba(255,30,56,0.1)]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">ShanHacks Admin Login</h2>
                  <p className="text-xs text-zinc-400">Authorized administrators only</p>
                </div>
              </div>

              {adminError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/50 text-xs text-red-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{adminError}</span>
                </div>
              )}

              <form onSubmit={handleAdminLogin} className="space-y-3.5">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Admin Email</label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => { setAdminEmail(e.target.value); setAdminError(''); }}
                    placeholder="Enter admin email"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:outline-none text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">Password</label>
                  <input
                    type="password"
                    required
                    value={adminPass}
                    onChange={(e) => { setAdminPass(e.target.value); setAdminError(''); }}
                    placeholder="Enter admin password"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:outline-none text-sm text-white"
                  />
                </div>
                <button type="submit" className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition-colors cursor-pointer">
                  Sign In to Admin Panel
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2"><Settings className="w-6 h-6 text-red-500" /> ShanHacks Admin Panel</h1>
                  <p className="text-xs text-zinc-400 mt-1">Generate student unlock codes, verify UPI payments, edit course pricing & announcements</p>
                </div>
                <button onClick={() => setIsAdminAuth(false)} className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-semibold text-red-400 cursor-pointer">Lock Admin</button>
              </div>

              <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-3">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'unlock-codes', label: '🔑 Generate Unlock Code' },
                  { id: 'payments', label: `Payments (${pendingCount} Pending)` },
                  { id: 'courses', label: 'Courses & Pricing' },
                  { id: 'students', label: 'Students & Access' },
                  { id: 'announcements', label: 'Announcements' }
                ].map((tab) => (
                  <button key={tab.id} onClick={() => setAdminTab(tab.id)} className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${adminTab === tab.id ? 'bg-red-600 text-white' : 'bg-zinc-900 text-zinc-400 hover:text-white'}`}>
                    {tab.label}
                  </button>
                ))}
              </div>

              {adminTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5"><p className="text-xs text-zinc-400">Registered Students</p><h3 className="text-3xl font-black text-white font-mono mt-1">{students.length}</h3></div>
                    <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5"><p className="text-xs text-zinc-400">Approved Sales</p><h3 className="text-3xl font-black text-emerald-400 font-mono mt-1">{approvedPayments.length}</h3></div>
                    <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5"><p className="text-xs text-zinc-400">Total Revenue</p><h3 className="text-3xl font-black text-amber-400 font-mono mt-1">₹{totalRevenue}</h3></div>
                    <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5"><p className="text-xs text-zinc-400">Pending Verifications</p><h3 className="text-3xl font-black text-red-400 font-mono mt-1">{pendingCount}</h3></div>
                  </div>
                  <div className="bg-[#111116] border border-red-500/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2"><Key className="w-4 h-4 text-red-400" /> Student Paid on WhatsApp?</h3>
                      <p className="text-xs text-zinc-400 mt-1">Generate an email-locked Unique Unlock Code (`SHAN-XXXX-XXXX`) and send it on WhatsApp to unlock their course instantly.</p>
                    </div>
                    <button onClick={() => setAdminTab('unlock-codes')} className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shrink-0 cursor-pointer">
                      Generate Unlock Code →
                    </button>
                  </div>
                </div>
              )}

              {/* ADMIN TAB: GENERATE EMAIL-BOUND UNIQUE UNLOCK CODE */}
              {adminTab === 'unlock-codes' && (
                <div className="max-w-xl bg-[#111116] border border-red-500/40 rounded-2xl p-6 space-y-5 shadow-[0_0_30px_rgba(255,30,56,0.08)]">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Key className="w-5 h-5 text-red-500" /> Generate Student Unlock Code
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Each code is mathematically locked to the student&apos;s email so it cannot be shared with others.
                    </p>
                  </div>

                  <form onSubmit={handleGenerateAdminCode} className="space-y-3.5">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1.5">Student Registered Email</label>
                      <input
                        type="email"
                        required
                        value={adminGenEmail}
                        onChange={(e) => {
                          setAdminGenEmail(e.target.value);
                          setAdminGeneratedCode('');
                        }}
                        placeholder="e.g. student@gmail.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-red-500 focus:outline-none text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-zinc-400 mb-1.5">Select Course / Access Pass</label>
                      <select
                        value={adminGenPlan}
                        onChange={(e) => {
                          setAdminGenPlan(e.target.value);
                          setAdminGeneratedCode('');
                        }}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-red-500 focus:outline-none text-sm text-white"
                      >
                        <option value="ALL">All Premium Courses (Full Access Pass)</option>
                        {courses
                          .filter((c) => !c.isFree)
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              Level {c.level}: {c.en.title} (₹{c.price})
                            </option>
                          ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition-colors cursor-pointer"
                    >
                      Generate Unique Unlock Code
                    </button>
                  </form>

                  {adminGeneratedCode && (
                    <div className="p-4 rounded-2xl bg-zinc-950 border border-red-500/60 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[11px] uppercase font-mono text-zinc-400">Unique Code for {adminGenEmail.trim().toLowerCase()}</span>
                          <p className="text-xl sm:text-2xl font-black font-mono text-red-400 tracking-wider mt-0.5">{adminGeneratedCode}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(adminGeneratedCode);
                            setCopiedGenCode(true);
                            showToast('Unlock Code copied!');
                          }}
                          className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer shrink-0"
                        >
                          {copiedGenCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                          {copiedGenCode ? 'Copied' : 'Copy Code'}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(getAdminWhatsAppReplyText());
                          setCopiedWaTemplate(true);
                          showToast('WhatsApp reply message copied!');
                        }}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {copiedWaTemplate ? 'Copied WhatsApp Message ✓' : 'Copy Ready WhatsApp Reply Message'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {adminTab === 'payments' && (
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 space-y-4">
                  <h3 className="text-lg font-bold text-white">UPI Payment Verification Queue</h3>
                  {payments.length === 0 ? (
                    <p className="text-sm text-zinc-500">No payment requests yet.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="text-zinc-400 border-b border-zinc-800">
                          <tr><th className="py-2 pr-3">ID</th><th className="py-2 pr-3">Student</th><th className="py-2 pr-3">Course</th><th className="py-2 pr-3">Amount</th><th className="py-2 pr-3">UTR</th><th className="py-2 pr-3">Proof</th><th className="py-2 pr-3">Status</th><th className="py-2">Action</th></tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/70">
                          {payments.map((p) => (
                            <tr key={p.id}>
                              <td className="py-3 pr-3 font-mono text-zinc-400">{p.id}</td>
                              <td className="py-3 pr-3"><div className="font-semibold text-white">{p.studentName}</div><div className="text-xs text-zinc-500">{p.phone}</div></td>
                              <td className="py-3 pr-3 text-zinc-200">{p.courseTitle}</td>
                              <td className="py-3 pr-3 font-mono text-amber-400">₹{p.amount}</td>
                              <td className="py-3 pr-3 font-mono text-zinc-300">{p.utr}</td>
                              <td className="py-3 pr-3">
                                {p.screenshot ? (
                                  <button onClick={() => setPreviewScreenshot(p.screenshot)} className="px-2.5 py-1 rounded bg-zinc-800 text-xs text-white cursor-pointer">View</button>
                                ) : (
                                  <span className="text-xs text-zinc-500">WhatsApp</span>
                                )}
                              </td>
                              <td className="py-3 pr-3">
                                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${p.status === 'Approved' ? 'bg-emerald-500/15 text-emerald-400' : p.status === 'Rejected' ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-300'}`}>
                                  {p.status}
                                </span>
                              </td>
                              <td className="py-3 flex gap-1.5">
                                {p.status !== 'Approved' && <button onClick={() => handleApprovePayment(p)} className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer">Approve</button>}
                                {p.status !== 'Rejected' && <button onClick={() => handleRejectPayment(p.id)} className="px-2.5 py-1 rounded-lg bg-red-600/80 hover:bg-red-500 text-white text-xs font-bold cursor-pointer">Reject</button>}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {adminTab === 'courses' && (
                <div className="space-y-6">
                  <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 space-y-3">
                    <h3 className="text-lg font-bold text-white">Edit Course Prices & Free/Paid Status</h3>
                    {courses.map((c) => (
                      <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800">
                        <div>
                          <div className="font-bold text-white text-sm">{c.en.title}</div>
                          <div className="text-xs text-zinc-500">Level {c.level} • {c.lessons?.length || 0} Lessons</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => handleToggleCourseFree(c)} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${c.isFree ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                            {c.isFree ? 'FREE' : 'PAID'}
                          </button>
                          {editingPriceId === c.id ? (
                            <div className="flex items-center gap-1.5">
                              <input type="number" value={editingPriceVal} onChange={(e) => setEditingPriceVal(e.target.value)} className="w-20 px-2 py-1 rounded bg-zinc-950 border border-zinc-700 text-xs text-white" />
                              <button onClick={() => handleSaveCoursePrice(c.id)} className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-bold cursor-pointer">Save</button>
                            </div>
                          ) : (
                            <button onClick={() => { setEditingPriceId(c.id); setEditingPriceVal(String(c.price)); }} className="px-3 py-1.5 rounded-lg bg-zinc-800 text-xs font-mono text-white flex items-center gap-1 cursor-pointer">
                              ₹{c.price} <Edit3 className="w-3 h-3 text-zinc-400" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <form onSubmit={handleAddCourse} className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 space-y-4">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2"><Plus className="w-4 h-4 text-red-400" /> Add New Course</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input type="text" required value={newCourseForm.title} onChange={(e) => setNewCourseForm({ ...newCourseForm, title: e.target.value })} placeholder="Course Title" className="px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
                        <input type="number" value={newCourseForm.price} onChange={(e) => setNewCourseForm({ ...newCourseForm, price: e.target.value })} placeholder="Price (₹)" className="px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
                      </div>
                      <textarea required value={newCourseForm.desc} onChange={(e) => setNewCourseForm({ ...newCourseForm, desc: e.target.value })} placeholder="Course description..." className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" rows={2} />
                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-xs text-zinc-300">
                          <input type="checkbox" checked={newCourseForm.isFree} onChange={(e) => setNewCourseForm({ ...newCourseForm, isFree: e.target.checked })} /> Free Course
                        </label>
                        <button type="submit" className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer">Publish Course</button>
                      </div>
                    </form>

                    <form onSubmit={handleAddLesson} className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 space-y-4">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2"><Plus className="w-4 h-4 text-red-400" /> Add Lesson to Course</h3>
                      <select value={newLessonForm.courseId} onChange={(e) => setNewLessonForm({ ...newLessonForm, courseId: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white">
                        {courses.map((c) => <option key={c.id} value={c.id}>Level {c.level}: {c.en.title}</option>)}
                      </select>
                      <input type="text" required value={newLessonForm.title} onChange={(e) => setNewLessonForm({ ...newLessonForm, title: e.target.value })} placeholder="Lesson Title" className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
                      <textarea required value={newLessonForm.explanation} onChange={(e) => setNewLessonForm({ ...newLessonForm, explanation: e.target.value })} placeholder="Lesson explanation..." className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" rows={2} />
                      <button type="submit" className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer">Add Lesson</button>
                    </form>
                  </div>
                </div>
              )}

              {adminTab === 'students' && (
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 space-y-4">
                  <h3 className="text-lg font-bold text-white">Registered Students & Manual Access</h3>
                  {students.length === 0 ? (
                    <p className="text-sm text-zinc-500">No students registered yet.</p>
                  ) : (
                    students.map((u) => (
                      <div key={u.id} className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-3">
                        <div className="flex flex-wrap justify-between gap-2">
                          <div><div className="font-bold text-white">{u.name}</div><div className="text-xs text-zinc-400">{u.email} • {u.phone}</div></div>
                          <div className="text-xs font-mono text-amber-400">{u.xp || 0} XP • {(u.completedLessons || []).length} Lessons</div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {courses.filter((c) => !c.isFree).map((c) => {
                            const has = (u.unlockedCourses || []).includes(c.id);
                            return (
                              <button key={c.id} onClick={() => handleToggleStudentAccess(u, c.id)} className={`px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${has ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400'}`}>
                                {has ? '✓ ' : '+ '} {c.en.title}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {adminTab === 'announcements' && (
                <div className="bg-[#111116] border border-zinc-800 rounded-2xl p-5 space-y-4">
                  <h3 className="text-lg font-bold text-white">Publish Live Announcement</h3>
                  <form onSubmit={handleAddAnnouncement} className="flex gap-2">
                    <input type="text" value={newAnnouncement} onChange={(e) => setNewAnnouncement(e.target.value)} placeholder="Write announcement..." className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
                    <button type="submit" className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer">Publish</button>
                  </form>
                  {announcements.map((a) => (
                    <div key={a.id} className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-sm text-zinc-300 flex justify-between">
                      <span>{a.text}</span><span className="text-xs text-zinc-500 font-mono">{a.date}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* STUDENT AUTH MODAL */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111116] border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-5 relative">
            <button onClick={() => setAuthModalOpen(false)} className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            <div className="flex items-center gap-2.5"><ShanHacksLogo className="w-8 h-8" /><h3 className="text-xl font-bold text-white">{authMode === 'login' ? 'Student Login' : 'Create Free Account'}</h3></div>
            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <>
                  <input type="text" required value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} placeholder="Full Name" className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
                  <input type="tel" value={authForm.phone} onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })} placeholder="Mobile Number (WhatsApp)" className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
                </>
              )}
              <input type="email" required value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} placeholder="Email Address" className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
              <input type="password" required value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} placeholder="Password" className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white" />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm cursor-pointer">{authMode === 'login' ? 'Login' : 'Sign Up Free'}</button>
            </form>
            <p className="text-center text-xs text-zinc-400">
              {authMode === 'login' ? "Don't have an account? " : 'Already registered? '}
              <button onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} className="text-red-400 font-semibold hover:underline cursor-pointer">{authMode === 'login' ? 'Sign Up' : 'Login'}</button>
            </p>
          </div>
        </div>
      )}

      {/* UPI PAYMENT + UNLOCK CODE MODAL */}
      {paymentModalCourse && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111116] border border-red-500/40 rounded-3xl max-w-lg w-full p-6 space-y-5 relative my-8">
            <button onClick={() => setPaymentModalCourse(null)} className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            <div>
              <span className="text-xs font-mono text-red-400 uppercase">UPI Payment Checkout</span>
              <h3 className="text-xl font-bold text-white mt-0.5">{paymentModalCourse[lang]?.title || paymentModalCourse.en.title}</h3>
              <p className="text-2xl font-black text-emerald-400 font-mono mt-1">₹{paymentModalCourse.price}</p>
            </div>

            {/* ALREADY RECEIVED UNLOCK CODE BOX */}
            <form onSubmit={handleRedeemUnlockCode} className="p-4 rounded-2xl bg-zinc-950 border border-red-500/40 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase">
                <Key className="w-4 h-4" /> Already Paid? Enter Unlock Code
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="email"
                  required
                  value={unlockEmailInput}
                  onChange={(e) => { setUnlockEmailInput(e.target.value); setUnlockCodeError(''); }}
                  placeholder="Your Email (e.g. rahul@gmail.com)"
                  className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:outline-none text-xs text-white"
                />
                <input
                  type="text"
                  required
                  value={unlockCodeInput}
                  onChange={(e) => { setUnlockCodeInput(e.target.value.toUpperCase()); setUnlockCodeError(''); }}
                  placeholder="Code (SHAN-XXXX-XXXX)"
                  className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-red-500 focus:outline-none text-xs text-red-400 font-mono uppercase"
                />
              </div>
              {unlockCodeError && <p className="text-[11px] text-red-400">{unlockCodeError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5" /> Unlock Course Now
              </button>
            </form>

            {/* UPI QR & WHATSAPP PAYMENT VERIFICATION */}
            <div className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(`upi://pay?pa=${UPI_ID}&pn=ShanHacks&am=${paymentModalCourse.price}&cu=INR&tn=${paymentModalCourse.en.title}`)}`}
                alt="ShanHacks UPI QR"
                className="w-40 h-40"
              />
              <p className="text-xs font-mono text-zinc-800 font-bold">Scan with GPay / PhonePe / Paytm</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-xs font-mono text-white">{UPI_ID}</span>
                <button onClick={handleCopyUpi} className="text-red-400 text-xs font-bold flex items-center gap-1 cursor-pointer">
                  {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} {copiedUpi ? 'Copied' : 'Copy'}
                </button>
              </div>
              <a href={`upi://pay?pa=${UPI_ID}&pn=ShanHacks&am=${paymentModalCourse.price}&cu=INR&tn=${encodeURIComponent(paymentModalCourse.en.title)}`} className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5" /> Pay Using UPI App
              </a>
            </div>
            <form onSubmit={handleSubmitPayment} className="space-y-3 border-t border-zinc-800 pt-4">
              <p className="text-xs text-zinc-400">After paying, send your screenshot & Email on WhatsApp to receive your Unique Unlock Code.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input type="text" required value={paymentForm.name} onChange={(e) => setPaymentForm({ ...paymentForm, name: e.target.value })} placeholder="Student Name" className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white" />
                <input type="tel" required value={paymentForm.phone} onChange={(e) => setPaymentForm({ ...paymentForm, phone: e.target.value })} placeholder="Registered Mobile" className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white" />
              </div>
              <input type="text" required value={paymentForm.utr} onChange={(e) => setPaymentForm({ ...paymentForm, utr: e.target.value })} placeholder="Transaction Reference Number (UTR)" className="w-full px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white font-mono" />
              <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-dashed border-zinc-700 hover:border-red-500 text-xs text-zinc-300 cursor-pointer">
                <Upload className="w-4 h-4 text-red-400" /> {paymentForm.screenshot ? 'Screenshot Attached ✓' : 'Upload Payment Screenshot'}
                <input type="file" accept="image/*" onChange={handleScreenshotUpload} className="hidden" />
              </label>
              {paymentForm.screenshot && <img src={paymentForm.screenshot} alt="Preview" className="max-h-32 mx-auto rounded-lg border border-zinc-700" />}
              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <button type="submit" className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs cursor-pointer">Submit UTR</button>
                <a href={getWhatsAppVerifyUrl(paymentModalCourse)} target="_blank" rel="noreferrer" className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5">
                  <MessageCircle className="w-4 h-4" /> Send Screenshot on WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CERTIFICATE MODAL */}
      {certificateModalCourse && currentStudent && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0b0c10] border-2 border-red-500/70 rounded-3xl max-w-2xl w-full p-8 text-center space-y-5 relative shadow-[0_0_50px_rgba(255,30,56,0.2)]">
            <button onClick={() => setCertificateModalCourse(null)} className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            <div className="flex justify-center"><ShanHacksLogo className="w-14 h-14" /></div>
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-red-400">Certificate of Completion</p>
              <h2 className="text-3xl font-extrabold text-white mt-2">{currentStudent.name}</h2>
              <p className="text-sm text-zinc-400 mt-2">has successfully completed</p>
              <h3 className="text-xl font-bold text-red-400 mt-1">{certificateModalCourse.en.title}</h3>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs font-mono text-zinc-400">
              <span>Date: {new Date().toISOString().slice(0, 10)}</span>
              <span>ID: SH-{certificateModalCourse.id.slice(0, 6).toUpperCase()}-2026</span>
            </div>
            <div className="flex justify-center">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=${encodeURIComponent(`ShanHacks-Cert-SH-${certificateModalCourse.id.slice(0, 6).toUpperCase()}-2026`)}`}
                alt="Verify QR"
                className="w-20 h-20 rounded-lg bg-white p-1"
              />
            </div>
            <p className="text-[11px] text-zinc-500 border-t border-zinc-800 pt-3">{t.disclaimerCert}</p>
            <button onClick={() => window.print()} className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" /> Print / Save as PDF
            </button>
          </div>
        </div>
      )}

      {/* SCREENSHOT PREVIEW MODAL */}
      {previewScreenshot && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setPreviewScreenshot(null)}>
          <img src={previewScreenshot} alt="Payment Proof" className="max-h-[85vh] max-w-full rounded-2xl border border-zinc-700" />
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 mt-20 py-8 text-center text-xs text-zinc-500 px-4">
        <p className="font-semibold text-zinc-300">ShanHacks — {t.tagline}</p>
        <p className="mt-1">Educational platform for ethical hacking & defensive cybersecurity. Practice strictly in authorized labs.</p>
      </footer>
    </div>
  );
}
