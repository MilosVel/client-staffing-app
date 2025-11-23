import { Plus } from 'lucide-react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { ScheduleItem } from '@/features/staffing-request/components/schedule/schedule-item';
import { DEFAULT_SCHEDULE } from '@/features/staffing-request/config';
import { StaffingRequestNavigationButtons } from '@/features/staffing-request/navigation/navigation-buttons';
import type { Schedules } from '@/features/staffing-request/schema';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

export function AddScheduleForm() {
  const methods = useFormContext<Schedules>();

  const {
    fields: scheduleFields,
    append: appendSchedule,
    remove: removeSchedule,
  } = useFieldArray({
    control: methods.control,
    name: 'schedules',
  });

  const handleAddSchedule = () => {
    appendSchedule(DEFAULT_SCHEDULE);
  };

  const watchSchedules = methods.watch('schedules');

  return (
    <>
      {scheduleFields.map((schedule, scheduleIndex) => {
        return (
          <ScheduleItem
            key={schedule.id}
            isMultipleSchedulesAdded={scheduleFields.length > 1}
            schedule={watchSchedules[scheduleIndex]}
            scheduleIndex={scheduleIndex}
            handleRemoveSchedule={removeSchedule}
          />
        );
      })}

      <StaffingRequestCard className="mt-4">
        <Button
          className="mx-auto w-fit font-lexend text-primary hover:text-primary"
          variant="ghost"
          icon={<Plus strokeWidth={1.5} className="size-5" />}
          type="button"
          onClick={handleAddSchedule}
        >
          Add schedule
        </Button>
      </StaffingRequestCard>

      <StaffingRequestNavigationButtons />
    </>
  );
}
