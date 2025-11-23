import { ErrorAlert } from '@/components/ui/alert/error-alert';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { formatMinutesInFullTime } from '@/utils/format-time';

type ShiftDurationInfoProps = {
  minLength: number;
  maxLength: number;
  selectedMinutes: number;
};

export function ShiftDurationInfo({
  minLength,
  maxLength,
  selectedMinutes,
}: ShiftDurationInfoProps) {
  const isTooShort = selectedMinutes < minLength;

  if (isTooShort) {
    const minimumShiftHours = formatMinutesInFullTime(minLength).fullTime;

    return (
      <WarningAlert
        content={
          <p className="font-lexend text-warning">
            You have selected Shift Length less than Minimal Time Required.
            Please Note that Charge shall be as for shift with Minimal time
            Required: {minimumShiftHours}
          </p>
        }
      />
    );
  }

  const maximumShiftHours = formatMinutesInFullTime(maxLength).fullTime;
  const selectedShiftHours = formatMinutesInFullTime(selectedMinutes).fullTime;

  return (
    <ErrorAlert
      content={
        <>
          <p>Shift cannot be longer than {maximumShiftHours}</p>
          {selectedMinutes > 0 && (
            <p className="text-sm mt-1">You selected: {selectedShiftHours}</p>
          )}
        </>
      }
    />
  );
}
