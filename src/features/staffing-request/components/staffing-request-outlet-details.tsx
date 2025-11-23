import { Skeleton } from '@/components/ui/skeleton';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';

export function StaffingRequestOutletDetails() {
  const { data: outlet, isLoading } = useGetCurrentOutletDetails();

  if (isLoading) {
    return <Skeleton className="w-full h-6" />;
  }

  return (
    <p className="mt-4 font-lexend text-base md:mt-0">
      Staffing request for {outlet?.name}
    </p>
  );
}
