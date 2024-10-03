'use client';

import React from 'react';
import { ExtendedProps } from '../../utils/types/global-types';

export const getButtonStyles = (
  variant: 'primary' | 'transparent' | 'normal',
  styleType: 'solid' | 'outline'
) => {
  const defaultStyles =
    'focus:outline-none outline-none duration-150 rounded-lg select-none px-5 py-2 disabled:opacity-50 ';

  switch (variant) {
    case 'primary':
      if (styleType === 'solid') {
        return (
          defaultStyles +
          'text-slate-50 bg-green-500 hover:text-slate-100 hover:bg-primaryHover disabled:hover:bg-primary disabled:hover:text-zinc-50'
        );
      } else {
        return (
          defaultStyles +
          'text-primary inner-border-2 inner-border-primary hover:text-slate-100 hover:inner-border-primaryHover hover:bg-primaryHover disabled:hover:inner-border-primary disabled:hover:text-primary'
        );
      }
    case 'transparent':
      return defaultStyles;
    default:
      return defaultStyles + 'bg-slate-100 hover:bg-slate-200';
  }
};

// Props interface
interface Props extends ExtendedProps {
  variant?: 'primary' | 'transparent' | 'normal';
  type?: 'button' | 'submit' | 'reset';
  styleType?: 'solid' | 'outline';
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

/**
 * Component representing a button
 */
export default function Button({
  variant = 'primary',
  type = 'button',
  styleType = 'solid',
  disabled = false,
  fullWidth = false,
  onClick,
  className,
  children,
  style,
}: Props) {
  return (
    <button
      type={type}
      className={`${fullWidth ? 'w-full' : 'w-fit'} ${getButtonStyles(
        variant,
        styleType
      )} ${className}`}
      style={style}
      disabled={disabled}
      onClick={onClick}>
      {children}
    </button>
  );
}
