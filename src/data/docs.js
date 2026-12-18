// Content for the interactive documentation pages.

export const clinicRoles = [
  {
    id: 'nurse',
    label: 'Nurse',
    summary: 'Runs the clinic from one dashboard.',
    features: ['Health records and profiles', 'Visit log and consultation', 'Medicine inventory and dispensing', 'Excuse and referral slips', 'Requirements and insurance vault', 'Health screening', 'Incident reports', 'Doctor visit scheduling', 'Messages and weekly reports', 'Student, parent and doctor accounts'],
  },
  {
    id: 'doctor',
    label: 'Doctor',
    summary: 'Shares a consultation queue with the nurse.',
    features: ['Consultation schedule', 'Check-ups and assessments', 'Patient records', 'Chat with the nurse'],
  },
  {
    id: 'student',
    label: 'Student',
    summary: 'Handles clinic paperwork without queuing.',
    features: ['Health history form', 'Requirement uploads', 'Excuse and referral requests', 'Clinic logs and records', 'Health tips', 'Personal QR code'],
  },
  {
    id: 'parent',
    label: 'Parent',
    summary: 'Stays informed about a child’s clinic visits.',
    features: ['Child’s clinic records', 'Child’s profile', 'Notifications'],
  },
]

export const clinicArchitecture = [
  { id: 'web', label: 'React app', text: 'The interface for all four roles, styled with Tailwind CSS. Charts use Recharts, and it can produce PDF documents and QR codes.' },
  { id: 'api', label: 'Express API', text: 'Node.js server with REST routes for records, visits, inventory, documents and scheduling.' },
  { id: 'db', label: 'MySQL', text: 'Relational data for students, visits and medicine batches. Writes that must succeed together run inside a transaction.' },
  { id: 'notify', label: 'SMS & push', text: 'Guardians get a Semaphore SMS on clinic visits. Parents and students also get web push notifications.' },
]

export const clinicScores = [
  ['Functional suitability', 4.39],
  ['Usability', 4.39],
  ['Reliability', 4.31],
  ['Maintainability & efficiency', 4.36],
  ['User satisfaction & impact', 4.45],
]

export const axisLevels = [
  ['Asia', 20],
  ['Europe', 17],
  ['North America', 15],
  ['South America', 13],
  ['Africa', 11],
  ['Oceania', 10],
  ['World Mix', 8],
]

export const axisArchitecture = [
  { id: 'gm', label: 'GameManager', text: 'Holds game state: scoring, the timer, level unlocking and which panel is shown.' },
  { id: 'data', label: 'Quiz database', text: 'Loads 195 countries from JSON, filters by continent and builds wrong answers.' },
  { id: 'globe', label: 'Globe view', text: 'Draws a spinning globe in code from Natural Earth borders and highlights the target country.' },
  { id: 'save', label: 'Save system', text: 'Three save slots with stars and best scores, stored in PlayerPrefs.' },
  { id: 'sound', label: 'Synth sounds', text: 'Sound effects and the music loop are generated in code.' },
]
