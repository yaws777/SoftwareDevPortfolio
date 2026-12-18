// Origin story for each project, keyed by project id.
// `extra` adds an interactive block under a chapter: 'compare', 'phases', 'reports', 'sale' or 'levels'.

export const stories = {
  clinic: {
    opening: 'A long time ago, in a school clinic not so far away…',
    highlight: {
      title: 'Why we built it',
      text: 'We built the clinic management system to reduce clinic congestion caused by students lining up just for the issuance of documents, such as excuse and referral slips.',
      detail: 'Students now request them online, and the nurse reviews and issues them.',
    },
    crawl: [
      'The STI College Baliuag clinic runs on paper. Folders fill the cabinets, students queue for excuse slips, and medicine stock is counted by eye.',
      'A team of four IT students sets out to study the clinic, listen to its nurse, and replace the logbooks with one web platform…',
    ],
    chapters: [
      {
        title: 'The age of paper',
        body: [
          'Before giving out over-the-counter medicine, the nurse had to pull the student’s folder from a cabinet and check it for drug allergies.',
          'Stock was reconciled monthly from a dispensing logbook, and reports were compiled by hand from logbooks and spreadsheets.',
        ],
        extra: 'compare',
      },
      {
        title: 'The spark',
        body: [
          'We started by brainstorming problems in the school’s healthcare administration. Slow record retrieval and crowding at the clinic stood out.',
          'That became our proposal: a digital clinic management system that would also help with clearance and document issuance.',
        ],
      },
      {
        title: 'Listening to the nurse',
        body: [
          'After observing the clinic, we interviewed the school nurse. We learned that enrollment lists could take up to a month to arrive, and that clearance signing was fully manual.',
          'Those interviews became the foundation of the design, so the system follows how the clinic really works.',
        ],
      },
      {
        title: 'From blueprint to build',
        body: [
          'We prototyped the screens to get early feedback, designed the database schema, then built the database, the backend and the responsive frontend.',
        ],
        extra: 'phases',
      },
      {
        title: 'Documents and PDF reports',
        body: [
          'Excuse and referral slips are issued from the system instead of being written while students wait in line.',
          'The nurse can also export PDF reports, such as the 30-day medicine forecast and the monthly health trends.',
        ],
        extra: 'reports',
      },
      {
        title: 'The verdict',
        body: [
          '100 student respondents evaluated the system against ISO 25010 quality criteria. It earned an overall weighted mean of 4.38, rated “Above Excellent” in our study.',
        ],
      },
    ],
    compare: [
      ['Health records', 'Hard-copy folders in filing cabinets', 'Searchable digital health profiles'],
      ['Excuse slips', 'Queue at the clinic in person', 'Request online, nurse reviews and issues'],
      ['Medicine stock', 'Monthly logbook reconciliation', 'Deducted on dispense, with low-stock and expiry alerts'],
      ['Telling parents', 'Manual calls and texts', 'Automatic SMS on clinic visits'],
      ['Reports', 'Compiled by hand, backward-looking', 'Weekly illness reports and demand forecast'],
    ],
    phases: [
      ['Planning', 'Brainstormed problems, chose STI Baliuag as client, interviewed the school nurse.'],
      ['Design', 'User interface prototypes and the database schema.'],
      ['Development', 'Database first, then backend features, then the nurse and student interfaces.'],
      ['Testing', 'Internal testing first, then user testing with the clinic nurse.'],
      ['Deployment', 'Plan: finalize, get consent, hand the nurse an account, open student submissions.'],
      ['Maintenance', 'Plan: monitor performance and data security, and fix bugs as they appear.'],
    ],
  },
  axis: {
    opening: 'A long time ago, on a planet not so far away…',
    crawl: [
      'Flags and capitals are being forgotten, one textbook page at a time.',
      'For a Game Development final, a course team answers with AXIS: a quiz that sends players across the world, continent by continent…',
    ],
    chapters: [
      {
        title: 'The problem',
        body: [
          'For our Game Development finals we wanted geography review to feel less like a textbook.',
          'We designed for students, teachers and casual players who want a quick round whenever they have a few spare minutes.',
        ],
      },
      {
        title: 'A journey across the world',
        body: [
          'Seven levels run from Asia to World Mix. Clearing one unlocks the next, and the answer timer drops from 20 seconds to 8.',
        ],
        extra: 'levels',
      },
      {
        title: 'Challenge Mode',
        body: [
          'Alongside Guess the Country, Flag and Capital, I added Challenge Mode: a globe spins, stops, zooms in and lights up a country.',
          'The globe is drawn in code from real country borders. Wrong answers are picked from nearby countries, so you have to know the map.',
        ],
      },
      {
        title: 'Making it feel alive',
        body: [
          'A tutorial with a coach box, three save slots, stars, streaks, and sound effects and music generated in code.',
          'The look borrows from space opera: yellow small capitals, black panels and a saber line under each button.',
        ],
      },
      {
        title: 'Beyond Android',
        body: [
          'The design document targeted Android phones. The game now also plays in the browser and has an iOS build.',
        ],
      },
    ],
  },
  beanbrew: {
    opening: 'A long time ago, behind a coffee counter not so far away…',
    highlight: {
      title: 'Why we built it',
      text: 'A client asked us for one system where a sale is written down once, then reused for the barista, the stock room and the owner’s reports.',
      detail: 'Bean & Brew replaces order slips, calculator totals and shelf checks with a single shared database.',
    },
    crawl: [
      'In a busy coffee shop, orders travel on paper slips. Totals come from a calculator, stock is judged by eye, and the owner adds up receipts at closing time.',
      'A client asks a four-person capstone team for something better: one screen for every role, from the counter to the stock room…',
    ],
    compareLabel: 'Show the shop with Bean & Brew',
    chapters: [
      {
        title: 'The age of slips',
        body: [
          'The cashier wrote each order on a slip, computed the total by hand and passed the slip to the barista. Senior Citizen and PWD discounts were also computed by hand.',
          'The barista worked from a stack of slips with no shared view of what was waiting. The owner learned what sold only after adding up the day’s receipts.',
        ],
        extra: 'compare',
      },
      {
        title: 'The request',
        body: [
          'The client wanted speed and accuracy at the counter, and stock the owner could trust. Staff already did four jobs that depend on each other: take the order, prepare the drink, watch the ingredients and read the numbers.',
          'That shaped the whole design. A cashier’s sale creates work for the barista, uses stock the inventory manager watches, and feeds the figures the owner reads, so everything had to share one database.',
        ],
      },
      {
        title: 'One sale, one transaction',
        body: [
          'The hardest rule was also the simplest to say: a sale either happens completely or not at all. Step through it below.',
        ],
        extra: 'sale',
      },
      {
        title: 'Four roles, one database',
        body: [
          'Staff sign in with an email and password and see only their own module: Owner Console, cashier terminal, barista queue or inventory. There is no public sign-up, because the owner creates every account.',
          'Menu and recipes are set up by the owner, so “Latte, 16oz, iced” already knows how much milk, espresso and ice it uses.',
        ],
      },
      {
        title: 'From blueprint to build',
        body: [
          'We followed the Waterfall method, because the needs of a coffee shop could be defined early. The database came first, then the screens, one role at a time.',
        ],
        extra: 'phases',
      },
      {
        title: 'Trusting the database, not the browser',
        body: [
          'The browser never sends prices. The database reprices every line, checks the payment and locks the stock rows it needs, so two sales at the same moment can neither oversell nor deadlock. A retry after a dropped connection returns the same order instead of charging twice.',
          'Security rules sit beside each table, so a barista or cashier cannot reach the owner’s dashboard even by calling the database directly.',
        ],
      },
      {
        title: 'The verdict so far',
        body: [
          'The database test suite passed 100 of 100 checks on December 17, 2026. It covers security rules, sale and rollback, payments and discounts, voids and stock returns, and reports.',
          'It does not cover a live Supabase deployment or payment gateway confirmation, and the ISO/IEC 25010 survey with the shop’s staff is the next step.',
        ],
      },
    ],
    compare: [
      ['Taking orders', 'Handwritten slips passed to the barista', 'Built on a touch terminal, sent to the barista screen live'],
      ['Payment', 'Calculator totals, GCash checked on the customer’s phone', 'VAT and Senior/PWD rules computed, GCash reference recorded'],
      ['Preparation', 'A stack of slips, no shared view', 'Queue from Preparing to Ready to Completed, with waiting alerts'],
      ['Ingredients', 'Visual checks of shelves and the fridge', 'Recipe ingredients deducted on every sale, low-stock badges'],
      ['Stock changes', 'Deliveries and spoilage not always recorded', 'Every restock, count and wastage logged with who and why'],
      ['Reports', 'Owner totals slips and cash at closing', 'Live dashboard with sales, estimated profit and top drinks, exported to PDF'],
    ],
    sale: [
      ['Build', 'The cashier picks a drink, then chooses size, temperature, sugar level and add-ons such as an extra shot or oat milk.'],
      ['Charge', 'Apply VAT or a Senior Citizen or PWD discount with a required ID number, then take cash with automatic change or a GCash QR with its reference number.'],
      ['Commit', 'One database call reprices the lines, validates payment, saves the order and deducts every recipe ingredient. If anything fails, such as not enough milk, nothing is saved.'],
      ['Brew', 'The paid order appears on the barista screen without a refresh and moves from Preparing to Ready for pickup to Completed.'],
      ['Review', 'The receipt prints, stock levels and movement history update, and the owner’s dashboard counts the sale.'],
    ],
    phases: [
      ['Requirements', 'Documented the manual process and listed the features each role needs.'],
      ['System design', 'Designed the database, security policies, transaction flow and screens in a café green and gold theme with light and dark modes.'],
      ['Implementation', 'Wrote the schema, security rules and server functions in PostgreSQL on Supabase first, then built the React screens module by module.'],
      ['Testing', 'Database tests and browser tests per module. Plan: user acceptance testing with the client’s staff.'],
      ['Maintenance', 'Plan: fix bugs, update dependencies and adjust the menu, recipes and settings as the shop changes.'],
    ],
  },
}
