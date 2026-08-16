import React from 'react';
import { clsx } from 'clsx';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  showCount?: boolean;
  maxLength?: number;
  fullWidth?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  hint,
  showCount = false,
  maxLength,
  fullWidth = true,
  className,
  id,
  value,
  ...rest
}) => {
  const inputId = id ?? `textarea-${Math.random().toString(36).slice(2, 9)}`;
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className={clsx('flex flex-col gap-1', fullWidth && 'w-full')}>
      <div className="flex items-center justify-between">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        {showCount && (
          <span
            className={clsx(
              'text-xs',
              maxLength && currentLength > maxLength * 0.9
                ? 'text-amber-500'
                : 'text-gray-400'
            )}
          >
            {currentLength}
            {maxLength && `/${maxLength}`}
          </span>
        )}
      </div>
      <textarea
        id={inputId}
        value={value}
        maxLength={maxLength}
        className={clsx(
          'w-full rounded-lg border bg-white text-gray-900 placeholder-gray-400 text-sm',
          'px-3 py-2.5 transition-all duration-150 resize-none',
          'focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent',
          'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
          error
            ? 'border-red-400 focus:ring-red-400'
            : 'border-gray-300 hover:border-gray-400',
          className
        )}
        {...rest}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  );
};

export default Textarea;
