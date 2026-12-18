// Origin story for each project, keyed by project id.
// `extra` adds an interactive block under a chapter: 'compare', 'phases' or 'levels'.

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
}
