import type { IOutlet } from '@/api/company/dto/auth-dto';
import { Avatar } from '@/components/ui/avatar';
import { OutletBusinessType } from '@/features/dashboard/components/outlet-options/outlet-business-type';
import { OutletStatusBadge } from '@/features/dashboard/components/outlet-options/outlet-status-badge';
import { cn } from '@/utils/theme';

type OutletSectionProps = {
  outlet: IOutlet;
  isSidebar?: boolean;
};

export function OutletSection({
  outlet,
  isSidebar = false,
}: OutletSectionProps) {
  return (
    <div
      className={cn('mt-6 flex flex-wrap items-center justify-start gap-2', {
        'flex-col': isSidebar,
      })}
    >
      <div className="shadow-md">
        <Avatar
          photo={outlet.company.logo_url || ''}
          placeholderFallback="company"
          className="mx-auto h-12 w-auto rounded-md"
        />
      </div>
      <p className="text-center font-semibold text-muted-foreground">
        {outlet.name}
      </p>
      <OutletBusinessType
        className="font-semibold text-primary"
        outletBusinessType={outlet.type || ''}
        prefix="@"
      />
      <OutletStatusBadge outletStatus={outlet.status || ''} />
    </div>
  );
}
