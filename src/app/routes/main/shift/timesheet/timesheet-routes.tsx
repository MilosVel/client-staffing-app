import { Navigate, Route, Routes } from 'react-router';

import { DailyShiftTimelineRoute } from '@/app/routes/main/shift/timesheet/daily-shift-timeline/daily-shift-timeline';
import { WeeklyReportRoute } from '@/app/routes/main/shift/timesheet/weekly-report/weekly-report';
import { WeeklyReportDetailsRoute } from '@/app/routes/main/shift/timesheet/weekly-report/weekly-report-details';
import { WithRoutePolicyGuard } from '@/components/hoc/with-route-policy-guard';
import { TimesheetTabs } from '@/features/timesheet/components/timesheet-tabs';
import { useTimeSheetNavigationTabs } from '@/features/timesheet/hooks/';
import { usePermissionsData } from '@/store';

export function TimesheetRoutes() {
  const { permissions } = usePermissionsData();

  const { timeSheetNavigationTabs } = useTimeSheetNavigationTabs();
  const availableRoute = timeSheetNavigationTabs?.[0].name ?? '';

  return (
    <>
      <TimesheetTabs />

      <Routes>
        <Route
          element={
            <WithRoutePolicyGuard
              isPolicyValid={permissions?.timesheet?.daily_timeline?.read}
            />
          }
        >
          <Route path="daily-timeline" element={<DailyShiftTimelineRoute />} />
        </Route>

        <Route
          element={
            <WithRoutePolicyGuard
              isPolicyValid={permissions?.timesheet?.weekly_report?.read}
            />
          }
        >
          <Route path="weekly-report">
            <Route index element={<WeeklyReportRoute />} />
            <Route path="details" element={<WeeklyReportDetailsRoute />} />
          </Route>
        </Route>

        <Route
          path="/*"
          element={<Navigate replace to={`../timesheet/${availableRoute}`} />}
        />
      </Routes>
    </>
  );
}
