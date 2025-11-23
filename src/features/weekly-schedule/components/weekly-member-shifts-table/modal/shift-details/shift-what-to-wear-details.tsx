import { Footprints, Package, Shirt } from 'lucide-react';

import { InstructionDetailsCard } from '@/features/weekly-schedule/components/weekly-member-shifts-table/instruction-details-card';
import type { ShiftDetails } from '@/store/weekly-schedule/initial-state';

export function ShiftWhatToWearDetails({
  data,
}: {
  data: ShiftDetails | null;
}) {
  return (
    <div>
      <p className="font-lexend">What to wear</p>
      {data?.schedule?.shift?.position?.apparel_description ? (
        <InstructionDetailsCard
          text={data.schedule.shift.position.apparel_description}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {data?.schedule?.shift?.position?.apparel_upper_name && (
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
              <div className="shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Shirt className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Top</p>
                <p className="text-sm font-medium text-foreground">
                  {data.schedule.shift.position.apparel_upper_name}
                </p>
              </div>
            </div>
          )}

          {data?.schedule?.shift?.position?.apparel_lower_name && (
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
              <div className="shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <Package className="w-4 h-4 text-green-600 dark:text-green-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Bottom</p>
                <p className="text-sm font-medium text-foreground">
                  {data.schedule.shift.position.apparel_lower_name}
                </p>
              </div>
            </div>
          )}

          {data?.schedule?.shift?.position?.apparel_footwear_name && (
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
              <div className="shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                <Footprints className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Footwear</p>
                <p className="text-sm font-medium text-foreground">
                  {data.schedule.shift.position.apparel_footwear_name}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
