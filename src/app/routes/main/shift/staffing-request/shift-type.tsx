import { WithGoogleProvider } from '@/components/hoc/with-google-provider';
import { ContentLayout } from '@/components/layouts';
import { ShiftTypeSelector } from '@/shared/components/staffing-request/shift-type/shift-type-selector';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

export function StaffingRequestShiftTypeRoute() {
  return (
    <WithGoogleProvider>
      <ContentLayout>
        <h2 className="my-3">Shift type</h2>
        <StaffingRequestCard>
          <ShiftTypeSelector />
        </StaffingRequestCard>
      </ContentLayout>
    </WithGoogleProvider>
  );
}
