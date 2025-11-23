import type { IOutletManager } from '@/api/outlets/dto/outlets-dto';
import type { OpenShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { SelectedOpenShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/selected-open-shift-schedule';
import { SelectedEventSite } from '@/shared/components/staffing-request/selected-event-site';
import { SelectedShiftType } from '@/shared/components/staffing-request/selected-shift-type';
import { useWeeklyScheduleData } from '@/store';

type OpenShiftConfirmationStepProps = {
  locationDetails: google.maps.places.Place | null;
  onSiteContacts: string[];
  outletManagersList: IOutletManager[];
  schedules: OpenShiftSchedule[];
  shiftType: string;
  numberOfOpenShifts: string;
};

export function OpenShiftConfirmationStep({
  locationDetails,
  onSiteContacts,
  outletManagersList,
  schedules,
  shiftType,
  numberOfOpenShifts,
}: OpenShiftConfirmationStepProps) {
  const { addOpenShiftData } = useWeeklyScheduleData();
  const shiftDate = addOpenShiftData?.date;

  return (
    <>
      <SelectedEventSite
        selectedAddress={locationDetails?.formattedAddress || ''}
        selectedManagersId={onSiteContacts}
        managersList={outletManagersList}
      />

      <SelectedShiftType shiftType={shiftType} />

      <SelectedOpenShiftSchedule
        schedule={schedules}
        shiftDate={shiftDate}
        numberOfOpenShifts={numberOfOpenShifts}
      />
    </>
  );
}
