// @reloop/ui — Avatar component (stub, MUI-backed implementation pending)

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'rounded';
  status?: 'online' | 'offline' | 'busy' | 'away';
  className?: string;
}

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  status,
  className,
}: AvatarProps) {
  // TODO: implement with MUI Avatar; derive initials from `name` fallback.
  return null as unknown as JSX.Element;
}
