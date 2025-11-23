import { InfoAlert } from '@/components/ui/alert/info-alert';
import type { ProcessedChargeData } from '@/shared/utils/process-charges-data';
import { cn } from '@/utils/theme';

type ChargeDetailsProps = {
  chargeData: ProcessedChargeData;
  className?: string;
  layoutType?: 'alert' | 'text';
};

export function ChargeDetails({
  layoutType = 'text',
  className,
  chargeData,
}: ChargeDetailsProps) {
  return (
    <div className={cn(className)}>
      {chargeData.descriptions.map((item, index) => (
        <div
          key={`${item.type}-${index}`}
          className={cn('mb-2 text-muted-foreground', className)}
        >
          {layoutType === 'alert' && (
            <InfoAlert
              content={<p className="text-[13px]">{item.sentence}</p>}
            />
          )}
          {layoutType === 'text' && (
            <p className="font-lexend text-primary whitespace-pre-line">
              {item.sentence}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
