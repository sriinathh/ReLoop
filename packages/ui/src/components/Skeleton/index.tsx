// @reloop/ui — Skeleton component (stub, MUI-backed implementation pending)

export interface SkeletonProps {
  variant?: 'text' | 'rectangular' | 'rounded' | 'circular';
  width?: number | string;
  height?: number | string;
  animation?: 'pulse' | 'wave' | false;
  count?: number;
  className?: string;
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  animation = 'pulse',
  count = 1,
  className,
}: SkeletonProps) {
  // TODO: implement with MUI Skeleton; render `count` placeholder lines.
  return null as unknown as JSX.Element;
}
