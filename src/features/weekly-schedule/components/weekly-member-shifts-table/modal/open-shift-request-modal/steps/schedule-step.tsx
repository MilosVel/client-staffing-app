import { type FieldArrayWithId } from 'react-hook-form';

import { OpenShiftItem } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-item';
import type { OpenShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';

type OpenShiftScheduleStepProps = {
  scheduleFields: FieldArrayWithId<
    { schedules: OpenShiftSchedule[] },
    'schedules',
    'id'
  >[];
  schedules: OpenShiftSchedule[];
};

export function OpenShiftScheduleStep({
  scheduleFields,
  schedules,
}: OpenShiftScheduleStepProps) {
  const renderedSchedules = scheduleFields.map((field, index) => (
    <OpenShiftItem
      key={field.id}
      schedule={schedules[index]}
      scheduleIndex={index}
    />
  ));

  return <div className="space-y-6">{renderedSchedules}</div>;
}
