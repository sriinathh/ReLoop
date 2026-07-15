// @reloop/company-dashboard â€” Loading spinner component
import React from 'react';

type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl';

interface LoadingSpinnerProps {
  readonly size?: SpinnerSize;
  readonly fullPage?: boolean;
  readonly label?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-4',
  xl: 'h-16 w-16 border-4',
};

export function LoadingSpinner({
  size = 'md',
  fullPage = false,
  label = 'Loading',
}: LoadingSpinnerProps) {
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div
        role="status"
        aria-label={label}
        className={`
          ${sizeClasses[size]}
          animate-spin rounded-full
          border-solid border-primary-500 border-t-transparent
        `}
      />
      {fullPage && (
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}...</p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
}

