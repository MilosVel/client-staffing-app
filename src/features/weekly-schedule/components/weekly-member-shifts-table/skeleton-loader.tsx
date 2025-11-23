import { Skeleton } from '@/components/ui/skeleton';

export function SkeletonLoader() {
  return Array.from({ length: 20 }).map((_, index) => (
    <tr key={`row-${index}`}>
      {Array.from({ length: 8 }).map((_, colIndex) => (
        <td
          key={`column-${index}-${colIndex}`}
          className="border border-border px-4"
        >
          <div className="animate-pulse">
            <Skeleton className="my-4 h-4 w-full" />
          </div>
        </td>
      ))}
    </tr>
  ));
}
