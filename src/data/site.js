// Single source of truth for the whole site.
// Used by React (the pages) AND by vite.config.js (HTML <head>, JSON-LD, sitemap).
// Keep this file free of imports so Node can read it at build time.

export const SITE = {
  url: 'https://amitjoy.vercel.app',
  name: 'Amit Paul Joy',
  shortName: 'Amit Joy',
  alternateNames: ['Amit Joy', 'APJ'],
  role: 'Information Systems Security Professional',
  location: 'Bangladesh',
  email: 'iamamitjoy@gmail.com',
  twitter: '@IamAmitJoy',
  themeColor: '#6552f3',
  summary:
    'Information Systems Security Professional and Web/SEO Specialist from Bangladesh with an M.Sc. in Information Systems Security from BUP.',
    about:
    "Hi, I'm Amit Paul Joy, an information systems security professional from Bangladesh. I hold an M.Sc. in Information Systems Security from Bangladesh University of Professionals (BUP), and from 2018 to 2026 I worked as Senior Executive – Web Development & SEO at Ddesk IT Limited.",
    aboutLong:
    "Hi, I'm Amit Paul Joy, an information systems security professional based in Bangladesh. My journey started with a B.Sc. in Electronics and Communication Engineering from ISTT in 2020, and I went on to complete my M.Sc. in Information Systems Security at Bangladesh University of Professionals (BUP) in 2025. Alongside my studies, I spent more than seven years at Ddesk IT Limited, from August 2018 to April 2026, as Senior Executive – Web Development & SEO, building websites and helping them get found on search engines.",

}

export const MAILTO = `mailto:${SITE.email}`
export const twoDigits = (n) => String(n).padStart(2, '0')

// ─── PAGES ──────────────────────────────────────────────────────────────
// Each page's <title>, meta description, og:title, og:description,
// heading, nav label and sitemap entry all come from here.
//   title       → browser tab + Google result headline (≈60 chars max)
//   description → Google result snippet + social share text (≈150 chars)
//   heading     → the visible <h1> on the page
const PAGE_LIST = [
  {
    id: 'home',
    label: 'Home',
    heading: SITE.name,
    title: 'Amit Paul Joy - Information Systems Security & Web SEO',
    description:
      'Portfolio of Amit Paul Joy, Information Systems Security Professional in Bangladesh with an M.Sc. from BUP and expertise in cybersecurity, web dev & SEO.',
  },
  {
    id: 'about',
    label: 'About',
    eyebrow: 'Introduction',
    heading: 'About Me',
    title: 'About Amit Paul Joy - Information Systems Security',
    description:
      'Learn about Amit Paul Joy, an information systems security professional from Bangladesh with a background in security and electronics engineering.',
  },
  {
    id: 'education',
    label: 'Education',
    eyebrow: 'My journey',
    heading: 'Education',
    title: 'Education - M.Sc. Information Systems Security | Amit Paul Joy',
    description:
      'Education of Amit Paul Joy: M.Sc. in Information Systems Security from BUP, B.Sc. in Electronics and Communication Engineering from ISTT, HSC and SSC.',
  },
  {
    id: 'experience',
    label: 'Work',
    eyebrow: 'Professional experience',
    heading: 'Work',
    title: 'Work Experience - Web Development & SEO | Amit Paul Joy',
    description:
      'Work experience of Amit Paul Joy: Senior Executive – Web Development & SEO at Ddesk IT Limited from August 2018 to April 2026 (over 7 years).',
  },
  {
    id: 'skills',
    label: 'Skills',
    eyebrow: 'What I know',
    heading: 'Skills',
    intro:
      'A combination of web development, information security, productivity, and digital media skills.',
    title: 'Skills - Pentest Tools, Web Development & SEO | Amit Paul Joy',
    description:
      'Skills of Amit Paul Joy: Kali Linux, Nmap, Metasploit, Burp Suite, Wireshark, cryptography, Python, web development with HTML, CSS, WordPress, and SEO.',

  },
  {
    id: 'hobbies',
    label: 'Hobbies',
    eyebrow: 'Beyond work',
    heading: 'Hobbies',
    intro:
      'Activities I enjoy during my free time, from travelling across Bangladesh and beyond to gaming, cricket, and chess.',
    title: 'Hobbies - Travel, Gaming, Cricket & Chess | Amit Paul Joy',
    description:
      'Hobbies of Amit Paul Joy: travelling across Bangladesh and the Maldives, video games like EA SPORTS FC and League of Legends, cricket, and chess.',
  },
  {
    id: 'contact',
    label: 'Contact',
    eyebrow: 'Get in touch',
    heading: 'Contact Amit Paul Joy',
    intro: 'Have a project or opportunity? I am always happy to learn, collaborate, and discuss new ideas.',
    title: 'Contact Amit Paul Joy - Security, Web & SEO Projects',
    description:
      'Contact Amit Paul Joy by email or social media about information security, web development and SEO projects, collaboration and professional opportunities.',
  },
]

export const PAGES = PAGE_LIST.map((page, index) => {
  const isHome = page.id === 'home'
  return {
    ...page,
    path: isHome ? '/' : `/${page.id}`,
    file: isHome ? 'index' : page.id,
    // Fallback only used if you add a page and forget to write a title.
    title: page.title ?? `${page.label} | ${SITE.name}`,
    eyebrow: page.eyebrow && `${twoDigits(index)} / ${page.eyebrow}`,
  }
})

export const PAGE_BY_ID = Object.fromEntries(PAGES.map((page) => [page.id, page]))
export const NAV_ITEMS = PAGES.filter((page) => page.id !== 'home')

// Icon is looked up by the lowercase label (see components/Icons.jsx).
export const social = [
  { label: 'Facebook', url: 'https://www.facebook.com/Its.Amit.Joy/' },
  { label: 'X', url: 'https://x.com/IamAmitJoy' },
  { label: 'GitHub', url: 'https://github.com/iamamitjoy' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/iamamitjoy' },
  { label: 'Threads', url: 'https://www.threads.com/@iamamitjoy' },
  { label: 'Instagram', url: 'https://www.instagram.com/iamamitjoy/' },
  { label: 'Reddit', url: 'https://www.reddit.com/user/itsamitjoy/' },
  { label: 'Pinterest', url: 'https://www.pinterest.com/iamamitjoy' },
  { label: 'Snapchat', url: 'https://www.snapchat.com/@iamamitjoy' },
]

// `logo` = file name in public/assets/institutions/ (without .png)
export const education = [
  {
    degree: 'M.Sc. in Information Systems Security',
    name: 'Bangladesh University of Professionals - BUP',
    period: '2025',
    details: 'Postgraduate education in information systems security.',
    logo: 'bup',
    website: 'https://bup.edu.bd/',
    schemaType: 'CollegeOrUniversity',
  },
  {
    degree: 'B.Sc.(Hons.) in Electronics and Communication Engineering',
    name: 'ISTT - Institute of Science Trade & Technology',
    period: '2020',
    details: 'Bachelor of Science Honours degree.',
    logo: 'istt',
    website: 'https://istt.edu.bd/',
    schemaType: 'CollegeOrUniversity',
  },
  {
    degree: 'Higher Secondary Certificate - HSC',
    name: 'Birshreshtha Noor Mohammad Public College',
    period: '2015',
    details: 'Higher Secondary Certificate - HSC completed in 2015.',
    logo: 'bnmpc',
    website: 'https://www.noormohammadcollege.ac.bd/',
    schemaType: 'EducationalOrganization',
  },
  {
    degree: 'Secondary School Certificate - SSC',
    name: 'Ideal School & College',
    period: '2013',
    details: 'Secondary School Certificate - SSC completed in 2013.',
    logo: 'ideal',
    website: 'https://iscm.edu.bd/',
    schemaType: 'EducationalOrganization',
  },
]

// Set `current: true` on a job to publish it as `worksFor` in search data.
export const work = [
  {
    name: 'Ddesk IT Limited',
    role: 'Senior Executive - Web Development & SEO',
    period: 'August 2018 - April 2026',
    details:
      'Specialized in web development and search engine optimization - SEO.',
    logo: 'ddesk',
    website: 'https://ddeskitlimited.com/',
  },
]

// `image` = file name in public/assets/skills/ (any format: .svg, .png, .webp, .jpg)
// `photo: true` = the image fills the whole tile (photos, Adobe app icons)
// `mono: true` = single-colour SVG icon, painted in the site accent colour
export const skills = [
  {
    category: 'Operating Systems',
    description: 'Everyday and security-focused operating systems I work with.',
    skills: [
      { name: 'Windows', use: 'Desktop OS', image: 'windows.png' },
      { name: 'Kali Linux', use: 'Pentest distro', image: 'kalilinux.svg' },
    ],
  },
  {
    category: 'Security',
    description:
      'Exploring methods for protecting information, systems, and digital communication.',
    skills: [
      { name: 'Cybersecurity', use: 'System defence', image: 'cybersecurity.webp', photo: true },
      { name: 'Cryptography', use: 'Data protection', image: 'cryptography.webp', photo: true },
      { name: 'Steganography', use: 'Hidden data', image: 'steganography.webp', photo: true },
    ],
  },
  {
    category: 'Creative & Productivity',
    description: 'Creating documents, visual assets, and polished video content.',
    skills: [
      { name: 'Microsoft Office', use: 'Documents', image: 'office.png' },
      { name: 'Adobe Photoshop', use: 'Image editing', image: 'photoshop.png' },
      { name: 'Adobe Premiere Pro', use: 'Video editing', image: 'premiere.png' },
    ],
  },
  {
    category: 'Programming & SEO',
    description: 'Writing programs and improving website visibility in search engines.',
    skills: [
      { name: 'Python', use: 'Scripting & automation', image: 'python.svg' },
      { name: 'C++', use: 'Programming', image: 'cplusplus.svg' },
      { name: 'Search Engine Optimization', use: 'Search visibility', image: 'seo.webp' },
    ],
  },
  {
    category: 'Web Development',
    description:
      'Building structured, responsive, and interactive web experiences, with the editors I use every day.',
    skills: [
      { name: 'HTML', use: 'Page structure', image: 'html.svg' },
      { name: 'CSS', use: 'Styling & layout', image: 'css.svg' },
      { name: 'JavaScript', use: 'Interactivity', image: 'javascript.svg' },
      { name: 'WordPress', use: 'CMS', image: 'wordpress.svg' },
      { name: 'Visual Studio Code', use: 'Code editor', image: 'vscode.png' },
      { name: 'Adobe Dreamweaver', use: 'Web design editor', image: 'dreamweaver.png' },
    ],
  },
  {
    category: 'Security Testing Tools',
    description:
      'Tools for network scanning, exploitation, web application testing, traffic analysis and password auditing.',
    skills: [
      { name: 'Nmap', use: 'Network scanning', image: 'nmap.png' },
      { name: 'Metasploit', use: 'Exploitation framework', image: 'metasploit.svg' },
      { name: 'Burp Suite', use: 'Web app testing', image: 'burpsuite.svg' },
      { name: 'Wireshark', use: 'Packet analysis', image: 'wireshark.svg' },
      { name: 'sqlmap', use: 'SQL injection testing', image: 'sqlmap.png' },
      { name: 'John the Ripper', use: 'Password auditing', image: 'john.webp', photo: true },
      { name: 'Hashcat', use: 'Password recovery', image: 'hashcat.svg' },
    ],
  },
]





export const hobbies = [
  {
    title: 'Travelling',
    type: 'Exploration',
    description:
      'I enjoy exploring new places, from hills and tea gardens to beaches and islands, and experiencing different cultures and landscapes.',
    icon: 'travel',
    places: [
      {
        region: 'Bangladesh',
        cities: ['Chattagram', "Cox's Bazar", 'Cumilla', 'Mymensingh', 'Sylhet', 'Rangamati', 'Khagrachhari', 'Bandarban', 'Jaflong', 'Sreemangal'],
      },
      {
        region: 'Overseas',
        cities: ['Maldives'],
      },
    ],
  },
  {
    title: 'Playing Video Games',
    type: 'Gaming',
    description: 'I enjoy competitive, sports, strategy, and open-world video games.',
    icon: 'gaming',
    games: [
      'EA SPORTS FC 27',
      'EA SPORTS FC Online',
      'eFootball',
      'League of Legends',
      'Grand Theft Auto V',
    ],
  },
  {
    title: 'Playing Cricket',
    type: 'Outdoor Activity',
    description:
      'I enjoy playing cricket as a recreational activity. It helps me stay active while developing teamwork, concentration, and strategic thinking.',
    icon: 'cricket',
  },
  {
    title: 'Playing Chess',
    type: 'Mind Sport',
    description:
      'I enjoy chess as a mind sport. It builds patience and focus, and trains me to think several moves ahead before making a decision.',
    icon: 'chess',
  },
]

