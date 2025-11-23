import type { IOutletManager } from '@/api/outlets/dto/outlets-dto';
import { SelectedSingleShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/selected-staffing-schedule';
import type { SingleShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { SelectedEventSite } from '@/shared/components/staffing-request/selected-event-site';
import { SelectedShiftType } from '@/shared/components/staffing-request/selected-shift-type';
import { TemplateCreate } from '@/shared/components/staffing-request/template-create';
import { useWeeklyScheduleData } from '@/store';

type ConfirmationStepProps = {
  locationDetails: google.maps.places.Place | null;
  onSiteContacts: string[];
  outletManagersList: IOutletManager[];
  schedules: SingleShiftSchedule[];
  shiftType: string;
};

export function ConfirmationStep({
  locationDetails,
  onSiteContacts,
  outletManagersList,
  schedules,
  shiftType,
}: ConfirmationStepProps) {
  const { addShiftData } = useWeeklyScheduleData();

  return (
    <>
      <SelectedEventSite
        selectedAddress={locationDetails?.formattedAddress || ''}
        selectedManagersId={onSiteContacts}
        managersList={outletManagersList}
      />

      <SelectedShiftType shiftType={shiftType} />

      <SelectedSingleShiftSchedule
        schedule={schedules}
        shiftDate={addShiftData?.date}
      />
      <TemplateCreate />
    </>
  );
}
