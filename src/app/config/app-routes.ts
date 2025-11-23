export const appRoutes = {
  auth: {
    signin: `/auth/sign-in`,
  },

  main: {
    outletsList: '/outlets-list',
    welcome: '/',
    staffing: '/add-staffing',
    weeklySchedule: '/weekly-schedule',
    timesheet: {
      dailyShiftTimeline: {
        list: `/timesheet/daily-timeline`,
      },
      weeklyReportOverview: {
        list: `/timesheet/weekly-report`,
        details: `/timesheet/weekly-report/details`,
      },
    },
  },
  unauthorised: '/unauthorised',
  notFound: '*',
} as const;
