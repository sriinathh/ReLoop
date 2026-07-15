// @reloop/ui — StatusChip component (stub, MUI-backed implementation pending)

export type StatusChipStatus =
  | 'pending'
  | 'scheduled'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'failed';

export interface StatusChipProps {
  status: StatusChipStatus;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function StatusChip({
  status,
  label,
  size = 'md',
  className,
}: StatusChipProps) {
  // TODO: map `status` to ReLoop color tokens and render MUI Chip.
  return null as unknown as JSX.Element;
}
