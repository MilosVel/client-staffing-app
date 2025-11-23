import { useLocation, useNavigate } from 'react-router';

import type { IWeeklyReportMemberOverview } from '@/api/clients/dto/timesheet-dto';
import { appRoutes } from '@/app/config/app-routes';
import { Button } from '@/components/ui/button';
import { WeeklyReportMemberDetails } from '@/features/timesheet/components/weekly-report-overview/details/weekly-report-member-details';
import { WeeklyReportMemberDetailsTable } from '@/features/timesheet/components/weekly-report-overview/details/weekly-report-member-details-table';

export function WeeklyReportDetailsRoute() {
  const location = useLocation();
  const navigate = useNavigate();

  const memberOnShift = location.state
    ?.memberOnShift as IWeeklyReportMemberOverview;

  const handleGoToCompanyList = () =>
    navigate(appRoutes.main.timesheet.weeklyReportOverview.list, {
      state: {
        from: location.pathname,
      },
    });

  return (
    <div className="m-5 flex flex-col gap-y-4">
      <Button
        className="w-fit"
        variant="outline"
        onClick={handleGoToCompanyList}
      >
        Go back
      </Button>

      <div className="flex flex-col gap-y-4 rounded-md bg-popover pb-5">
        <WeeklyReportMemberDetails memberDetails={memberOnShift} />

        <p className="pl-3 font-lexend">Weekly Statistic</p>
        <WeeklyReportMemberDetailsTable data={memberOnShift.shifts} />
      </div>
    </div>
  );
}
