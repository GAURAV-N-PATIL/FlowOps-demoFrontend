import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, NavLink, type LinkProps, type NavLinkProps } from 'react-router-dom';
import { cn } from '../../utils/cn';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  label: string;
  active?: boolean;
  children: ReactNode;
}

export function IconButton({ label, active, className, children, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      data-active={active ? 'true' : undefined}
      className={cn('icon-btn', className)}
      {...rest}
    >
      {children}
    </button>
  );
}

interface IconLinkProps extends Omit<LinkProps, 'aria-label'> {
  label: string;
}

export function IconLink({ label, className, children, ...rest }: IconLinkProps) {
  return (
    <Link aria-label={label} className={cn('icon-btn', className)} {...rest}>
      {children}
    </Link>
  );
}

/** Same look as IconLink, but React Router sets aria-current="page" on the active route. */
interface IconNavLinkProps extends Omit<NavLinkProps, 'aria-label' | 'className' | 'children'> {
  label: string;
  className?: string;
  children: ReactNode;
}

export function IconNavLink({ label, className, children, ...rest }: IconNavLinkProps) {
  return (
    <NavLink aria-label={label} className={cn('icon-btn', className)} {...rest}>
      {children}
    </NavLink>
  );
}
