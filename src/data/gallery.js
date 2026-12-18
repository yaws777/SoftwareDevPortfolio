// Screenshots per project. Each entry has /gallery/<file>.webp and /gallery/<file>-thumb.webp.
// Check new clinic screenshots for names, IDs, contact numbers and health details before adding them.

const shot = (file, group, caption) => ({
  file,
  group,
  caption,
  src: `/gallery/${file}.webp`,
  thumb: `/gallery/${file}-thumb.webp`,
})

export const galleries = {
  clinic: {
    note: 'Sample data from our capstone paper. Screens that show personal details are left out or cropped.',
    shots: [
      shot('clinic-landing', 'Public', 'Landing page with the four portals'),
      shot('clinic-objectives', 'Public', 'System objectives, filterable by group'),
      shot('clinic-login', 'Public', 'Login portal'),
      shot('clinic-dashboard', 'Nurse', 'Nurse dashboard: requirements, requests, schedules and stock alerts'),
      shot('clinic-inventory', 'Nurse', 'Medicine inventory with low and critical stock status'),
      shot('clinic-requirements', 'Nurse', 'Medical requirements per course and strand'),
      shot('clinic-trends', 'Analytics', 'Daily health trends by medical condition'),
      shot('clinic-dispensed', 'Analytics', 'Medicine dispensed overview'),
      shot('clinic-forecast', 'Analytics', 'Predicted medicine demand for the next 30 days'),
      shot('clinic-report-forecast', 'Reports', 'PDF report: medicines to request, from the 30-day forecast'),
      shot('clinic-report-trends', 'Reports', 'PDF report: monthly health trends'),
      shot('clinic-health-form', 'Student', 'Student health history form'),
      shot('clinic-tips', 'Student', 'Health advisory and care directory'),
    ],
  },
  axis: {
    note: 'Captured from a Windows test build, so phone layout may differ. Answers were scripted, so scores and stars are not real progress.',
    shots: [
      shot('axis-01', 'Menus', 'Title screen'),
      shot('axis-18', 'Menus', 'Mode menu'),
      shot('axis-21', 'Menus', 'Stage select with all seven levels open'),
      shot('axis-05', 'Menus', 'Load game with save slots'),
      shot('axis-09', 'Menus', 'Sound settings'),
      shot('axis-12', 'Quiz', 'Tutorial: a correct flag pick'),
      shot('axis-14', 'Quiz', 'Tutorial: a wrong answer shows the right one'),
      shot('axis-26', 'Quiz', 'Guess the Country with a streak'),
      shot('axis-28', 'Quiz', 'Timer running low in Guess the Capital'),
      shot('axis-30', 'Quiz', 'World Mix, the final level'),
      shot('axis-31', 'Challenge', 'The globe spinning'),
      shot('axis-32', 'Challenge', 'Name the highlighted country'),
      shot('axis-33', 'Challenge', 'Correct answer in Challenge Mode'),
      shot('axis-34', 'Results', 'Stage complete with two stars'),
      shot('axis-35', 'Results', 'Stage failed'),
      shot('axis-36', 'Results', 'Challenge complete'),
    ],
  },
}
