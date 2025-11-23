export function TimezoneMismatch() {
  return (
    <div className="space-y-2">
      <p>
        The selected address time zone does not match the outlet&apos;s time
        zone
      </p>
      <p>
        Please adjust your selection so both time zones align before proceeding.
      </p>
    </div>
  );
}
