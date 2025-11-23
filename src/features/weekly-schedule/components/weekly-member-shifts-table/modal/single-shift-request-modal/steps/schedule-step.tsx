import { SingleShiftItem } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-item';
import type { SingleShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

type ScheduleStepProps = {
  scheduleFields: { id: string }[];
  schedules: SingleShiftSchedule[];
};

export function ScheduleStep({ scheduleFields, schedules }: ScheduleStepProps) {
  return (
    <StaffingRequestCard>
      {scheduleFields.map((schedule, scheduleIndex) => (
        <SingleShiftItem
          key={schedule.id}
          scheduleIndex={scheduleIndex}
          schedule={schedules[scheduleIndex]}
        />
      ))}
    </StaffingRequestCard>
  );
}
