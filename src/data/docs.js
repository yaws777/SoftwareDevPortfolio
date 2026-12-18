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

export const beanRoles = [
  {
    id: 'owner',
    label: 'Admin / Owner',
    summary: 'Runs the shop and can open every other module.',
    features: ['Dashboard: sales, estimated profit, orders, low stock', 'Sales by day, cash and GCash split, top drinks', 'Menu, photos, variants and recipes', 'Categories and add-ons', 'Staff accounts and roles', 'Transaction log with void and refund', 'Store settings, VAT rules and GCash QR', 'PDF export of dashboard and records'],
  },
  {
    id: 'cashier',
    label: 'Cashier',
    summary: 'Takes orders and payments at the counter.',
    features: ['Menu search and filters', 'Size, temperature, sugar level and add-ons', 'VAT toggle and Senior or PWD discount with ID', 'Cash with automatic change', 'GCash QR with reference number', 'Printable receipt and recent orders'],
  },
  {
    id: 'barista',
    label: 'Barista',
    summary: 'Sees paid orders the moment they are sent.',
    features: ['Live queue without refreshing', 'Drink options listed on each ticket', 'Mark ready for pickup or completed', 'Waiting-time alerts so late orders go first'],
  },
  {
    id: 'inventory',
    label: 'Inventory Manager',
    summary: 'Keeps ingredient and packaging stock accurate.',
    features: ['Ingredients, units, low-stock and par levels, cost and supplier', 'Restock, physical count and wastage', 'Reorder list by supplier with estimated cost', 'Movement history with date, type, quantity and staff'],
  },
]

export const beanArchitecture = [
  { id: 'web', label: 'React app', text: 'One interface for all four roles, built with Vite and Tailwind CSS in a café green and gold theme with light and dark modes. It works on desktop, tablet and phone.' },
  { id: 'rpc', label: 'Database functions', text: 'Critical work, such as completing a sale, runs inside PostgreSQL functions. They reprice the order, validate payment and deduct stock in one transaction.' },
  { id: 'db', label: 'PostgreSQL', text: 'Orders, products, recipes, ingredients and stock movements share one database. Row Level Security rules decide what each role can read or change.' },
  { id: 'live', label: 'Realtime', text: 'Supabase Realtime pushes new orders to the barista screen and stock changes to badges, so nobody refreshes the page.' },
  { id: 'auth', label: 'Auth & Storage', text: 'Supabase Auth handles email and password sign-in, and an admin-only function creates staff accounts. Storage holds product photos and the GCash merchant QR.' },
]

export const beanChecks = [
  ['Security rules', 'Non-admins cannot read the dashboard, save products or upload files.'],
  ['Sales transaction', 'Database pricing, recipe deduction, rollback and idempotent retry.'],
  ['Payments and discounts', 'GCash reference rules, VAT and Senior or PWD totals.'],
  ['Void and inventory', 'Ingredient return and stock adjustments.'],
  ['Reports and storage', 'Dashboard figures and bucket access limits.'],
]
