'use client';

import Link from 'next/link';
import React from 'react';
import { ExtendedProps } from '../../utils/types/global-types';

export const getButtonStyles = (variant: 'primary' | 'secondary' | 'normal') => {
  const defaultStyles =
    'focus:outline-none outline-none duration-150 rounded-3xl select-none px-5 py-2 disabled:opacity-50 ';

  switch (variant) {
    case 'primary':
      return defaultStyles + 'text-white bg-cyan hover:text-slate-100 hover:bg-cyan-dark';
    case 'secondary':
      return defaultStyles + 'text-cyan bg-white hover:bg-white-dark';
    default:
      return defaultStyles + 'bg-slate-100 hover:bg-slate-200';
  }
};

// Props interface
interface Props extends ExtendedProps {
  variant?: 'primary' | 'secondary' | 'normal';
  href: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  fullWidth?: boolean;
  onClick?: () => void;
}

/**
 * Component representing a link button
 */
export default function LinkButton({
  variant = 'primary',
  fullWidth = false,
  href,
  target = '_self',
  onClick,
  className,
  children,
  style,
}: Props) {
  return (
    <Link
      href={href}
      target={target}
      className={`${fullWidth ? 'w-full' : 'w-fit'} ${getButtonStyles(variant)} ${className}`}
      style={style}
      onClick={onClick}>
      {children}
    </Link>
  );
}
