import { ContentLayout } from '@/components/layouts';
import { AddScheduleForm } from '@/features/staffing-request/components/schedule/add-schedule-form';

export function StaffingRequestScheduleRoute() {
  return (
    <ContentLayout className="mb-8">
      <h2 className="my-3">Build your schedule</h2>
      <AddScheduleForm />
    </ContentLayout>
  );
}
