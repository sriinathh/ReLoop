// @reloop/ui — Input component (stub, MUI-backed implementation pending)

import type { ReactNode } from 'react';

export interface InputProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
  type?: 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  className?: string;
}

export function Input({
  value,
  defaultValue,
  placeholder,
  label,
  helperText,
  error = false,
  disabled = false,
  required = false,
  type = 'text',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  onChange,
  onBlur,
  className,
}: InputProps) {
  // TODO: implement with MUI TextField + ReLoop adornments.
  return null as unknown as JSX.Element;
}
