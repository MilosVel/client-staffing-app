import { Info } from 'lucide-react';

import { cn } from '@/utils/theme';

type LocationInstructionsProps = {
  onLocationInstructionClick: (instruction: string) => void;
  instructions: string[];
};

export function LocationInstructions({
  onLocationInstructionClick,
  instructions,
}: LocationInstructionsProps) {
  return (
    <div className="flex max-h-[400px] flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col">
          {instructions.map((instruction, index) => (
            <button
              key={instruction}
              type="button"
              onClick={() => onLocationInstructionClick(instruction)}
              className={cn(
                'group w-full py-3 text-left text-sm text-foreground hover:bg-secondary focus:bg-secondary focus:outline-hidden cursor-pointer',
                {
                  'border-b border-border': index < instructions.length - 1,
                },
              )}
            >
              <div className="flex items-start">
                <div className="shrink-0">
                  <Info
                    className="h-5 w-5 text-muted-foreground group-hover:text-foreground"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium group-hover:text-foreground">
                    {instruction}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
