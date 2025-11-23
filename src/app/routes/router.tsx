import { BrowserRouter, Outlet, Route, Routes } from 'react-router';

import { AuthRoutes } from '@/app/routes/auth/auth-routes';
import { DashboardRoute } from '@/app/routes/main/dashboard';
import { OutletsRoute } from '@/app/routes/main/outlets';
import { StaffingRequestRoutes } from '@/app/routes/main/shift/staffing-request/staffing-request-routes';
import { TimesheetRoutes } from '@/app/routes/main/shift/timesheet/timesheet-routes';
import { WeeklyScheduleRoute } from '@/app/routes/main/shift/weekly-schedule';
import { NotFoundRoute } from '@/app/routes/not-found';
import { ProtectedRoute } from '@/app/routes/protected';
import { UnauthorisedRoute } from '@/app/routes/unauthorised';
import { WithRoutePolicyGuard } from '@/components/hoc/with-route-policy-guard';
import { DashboardLayout } from '@/components/layouts';
import { usePermissionsData } from '@/store/permissions/permissions-store';

export function AppRouter() {
  const { sidebar_policies } = usePermissionsData();
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Outlet />
              </DashboardLayout>
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<DashboardRoute />} />

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies?.companyPolicy}
              />
            }
          >
            <Route path="/outlets-list" element={<OutletsRoute />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies?.staffingRequestPolicy}
              />
            }
          >
            <Route path="/add-staffing/*" element={<StaffingRequestRoutes />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies?.timeSheetPolicy}
              />
            }
          >
            <Route path="/timesheet/*" element={<TimesheetRoutes />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies?.weeklySchedulePolicy}
              />
            }
          >
            <Route
              index
              path={'/weekly-schedule'}
              element={<WeeklyScheduleRoute />}
            />
          </Route>
        </Route>

        <Route path="/auth/*" element={<AuthRoutes />} />
        <Route path="/unauthorised" element={<UnauthorisedRoute />} />

        <Route path="*" element={<NotFoundRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
