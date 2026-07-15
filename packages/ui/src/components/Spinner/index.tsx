// @reloop/ui — Spinner component (stub, MUI-backed implementation pending)

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'neutral' | 'inherit';
  label?: string;
  className?: string;
}

export function Spinner({
  size = 'md',
  color = 'primary',
  label,
  className,
}: SpinnerProps) {
  // TODO: implement with MUI CircularProgress + ReLoop color tokens.
  return null as unknown as JSX.Element;
}
