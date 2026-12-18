// All personal content lives here. Edit this file to update the site.
// Files referenced with a leading "/" live in the public/ folder.

export const profile = {
  firstName: 'Yahweh',
  restOfName: 'D. Bernardo',
  role: 'Junior Software Developer',
  location: 'Baliuag City, Bulacan, Philippines',
  email: 'yahwehbernardo.555@gmail.com',
  valueProposition:
    'I build software that helps organizations and businesses improve their workflow, making daily tasks faster and easier to manage.',
  photo: { src: '/images/profile.png', alt: 'Portrait of Yahweh D. Bernardo in a dark suit and tie', width: 308, height: 257 },
  resume: { href: '/Yahweh-Bernardo-Resume.pdf', filename: 'Yahweh-Bernardo-Resume.pdf' },
  github: 'https://github.com/yaws777',
  linkedin: '', // Add your LinkedIn URL to show the icon.
}

// Finishes the sentence "I build …" in the hero.
export const heroPhrases = ['web apps with React and Node.js.', 'games with Unity.']

export const heroBadges = ['React', 'Node.js', 'MySQL', 'Unity']

export const techStrip = [
  'JavaScript', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL', 'Supabase', 'REST APIs', 'Unity', 'C#', 'Git',
]

export const projects = [
  {
    id: 'clinic',
    episode: 'Episode I',
    type: 'Web app',
    title: 'STI Baliuag Clinic Management System',
    period: 'Jan – Oct 2026',
    image: {
      src: '/images/clinic.webp',
      alt: 'Landing page of the clinic system: a heading reading Student Health Management and Monitoring System over a photo of the STI College Baliuag building',
    },
    problem:
      'The school clinic ran on paper: records were slow to find, excuse slips meant queues, and medicine stock was checked by looking in the cabinet.',
    role: 'Developer on a four-person capstone team.',
    challenge:
      'Keeping stock accurate: dispensing medicine logs the slip and deducts inventory in one step, and that history feeds a demand forecast.',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    links: {
      demo: 'https://ecms.dpdns.org',
      github: 'https://github.com/yaws777/localhost-cms',
    },
    downloads: [],
  },
  {
    id: 'axis',
    episode: 'Episode II',
    type: 'Game',
    title: 'Axis: Flags, Countries & Capitals',
    period: 'Oct – Dec 2026',
    image: {
      src: '/images/axis.webp',
      alt: 'Axis title screen: a globe in space with New Game, Load Game, Tutorial and Credits menu options',
    },
    problem:
      'Memorizing flags and capitals from a textbook feels like cramming. Axis turns that review into a timed quiz with levels to unlock.',
    role: 'Developer of the Unity game, in a Game Development course team.',
    challenge:
      'Challenge Mode: a globe drawn in code from real country borders spins, stops, zooms in and lights up one of the countries to name.',
    stack: ['Unity', 'C#', 'WebGL', 'Android', 'iOS'],
    links: {
      demo: 'https://axis-webgl.vercel.app/',
      github: 'https://github.com/yaws777/Axis',
    },
    downloads: [
      { platform: 'android', label: 'Android APK', size: '45 MB', href: '/downloads/Axis.apk' },
      {
        platform: 'ios',
        label: 'iOS IPA',
        size: '57 MB',
        href: 'https://github.com/yaws777/Axis/releases/download/ios-1.0/Axis-unsigned.ipa',
      },
    ],
    downloadNote: 'The iOS file is unsigned: install it with a sideloading tool such as AltStore or Sideloadly.',
  },
  {
    id: 'beanbrew',
    episode: 'Episode III',
    type: 'Web app',
    title: 'Bean & Brew: Coffee Shop POS & Inventory',
    period: 'Aug – Dec 2026',
    image: {
      src: '/images/beanbrew.webp',
      alt: 'Bean & Brew cashier terminal: a menu of coffee and pastries beside the current order and a Charge button',
    },
    problem:
      'A coffee shop ran on order slips, a calculator and shelf checks. Orders got lost, stock ran out without warning, and the owner added up receipts by hand.',
    role: 'Developer on a four-person capstone team, built for a client who requested it.',
    challenge:
      'One sale, one transaction: the database prices the order, checks payment, saves it and deducts every recipe ingredient together, or saves nothing.',
    stack: ['React', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    links: {
      demo: 'https://project-ni-albert.vercel.app',
      github: 'https://github.com/yaws777/ProjectNiAlbert',
    },
    downloads: [],
  },
]

export const services = [
  {
    id: 'capstone',
    title: 'Capstone Projects',
    summary: 'Web systems for student capstone projects, from the first idea to a working demo.',
    includes: ['Planning and database design', 'Web development and deployment', 'Walkthrough so your team can explain it'],
  },
  {
    id: 'pos',
    title: 'Small Business POS',
    summary: 'A point-of-sale system shaped around how your shop sells and tracks stock.',
    includes: ['Sales and receipts', 'Inventory and low-stock alerts', 'Daily sales reports'],
  },
  {
    id: 'website',
    title: 'Personal Website',
    summary: 'A portfolio or personal site that looks sharp on phones and computers.',
    includes: ['Responsive design', 'Projects and contact sections', 'Help getting it online'],
  },
]

export const skills = [
  {
    category: 'Frontend',
    items: ['JavaScript', 'HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    category: 'Backend & Databases',
    items: ['Node.js', 'Express.js', 'RESTful API design', 'Routing & middleware', 'MySQL', 'Supabase', 'Schema design', 'Query optimization'],
  },
  {
    category: 'Tools & Deployment',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Chrome DevTools', 'Render', 'Netlify', 'Vercel', 'Aiven', 'Unity (C#)', 'AI tools'],
  },
]

export const certificates = [
  {
    title: 'Intro to SAP S/4HANA using Global Bike, Part II',
    issuer: 'SAP University Alliances · STI College',
    date: 'December 2025',
    kind: 'enterprise',
    href: '/certs/sap-s4hana.pdf',
  },
  {
    title: 'Java Fundamentals',
    issuer: 'Oracle Academy',
    date: 'June 2024',
    kind: 'course',
    href: '/certs/java-fundamentals.pdf',
  },
  {
    title: 'Work Immersion Completion (80 hours)',
    issuer: 'Xaviery Computers, Baliuag',
    date: 'March 2023',
    kind: 'training',
    href: '/certs/work-immersion.webp',
  },
]

export const about = {
  bio: [
    'I am a BS Information Technology student at STI College Baliuag who builds web and software applications with React, Node.js and MySQL.',
    'I enjoy tracing a bug to its root cause, connecting the database queries behind a screen, and shipping something clean and reliable.',
    'I am looking for a junior software developer role where I can keep learning new frameworks, APIs and workflows with a team.',
  ],
  education: [
    {
      degree: 'BS in Information Technology',
      school: 'STI College Baliuag',
      period: '2023 – Present',
      place: 'Baliuag City, Bulacan',
    },
  ],
  experience: [
    {
      title: 'Work Immersion Trainee',
      org: 'Xaviery Computer, Baliuag',
      period: 'Jan – Feb 2023',
      summary: 'Helped staff with computer troubleshooting, software configuration and routine hardware checks.',
    },
  ],
}
