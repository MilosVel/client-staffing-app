import companyPlaceholder from '@/assets/placeholder.png';
import profileSilhouette from '@/assets/profile-silhouette.png';
import { cn } from '@/utils/theme';

type AvatarProps = {
  photo: string;
  placeholderFallback?: 'user' | 'company';
  className?: string;
  alt?: string;
};

export function Avatar({
  photo,
  placeholderFallback = 'user',
  className,
  alt,
}: AvatarProps) {
  const fallbackPhoto =
    placeholderFallback === 'company' ? companyPlaceholder : profileSilhouette;

  return (
    <img
      alt={alt || 'avatar'}
      src={photo || fallbackPhoto}
      loading="lazy"
      className={cn(
        'relative flex size-10 shrink-0 overflow-hidden rounded-md bg-white object-cover shadow-sm backdrop-blur-md',
        className,
      )}
      onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallbackPhoto;
      }}
    />
  );
}
