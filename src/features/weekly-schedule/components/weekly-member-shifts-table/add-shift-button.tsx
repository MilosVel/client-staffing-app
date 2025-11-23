import { CalendarPlus2 } from 'lucide-react';
import { memo } from 'react';

type AddShiftButtonProps = {
  onClick: VoidFunction;
  title?: string;
};

function AddShiftButtonComponent({
  onClick,
  title = 'Add shift',
}: AddShiftButtonProps) {
  return (
    <button
      className="flex w-full items-center justify-center gap-x-2 py-4 cursor-pointer"
      onClick={onClick}
    >
      <CalendarPlus2 strokeWidth={1.2} className="size-5" />
      <span className="font-lexend">{title}</span>
    </button>
  );
}

export const AddShiftButton = memo(AddShiftButtonComponent);
