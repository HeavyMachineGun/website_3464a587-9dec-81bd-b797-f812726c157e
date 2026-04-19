import type { ButtonHTMLAttributes } from 'react';

/* ── Variant & Size Types ─────────────────────────────── */
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'glow';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
}

/* ── Style Maps ───────────────────────────────────────── */
const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-accent-primary text-background-base',
    'hover:shadow-glow hover:scale-[1.02]',
    'active:scale-[0.98]',
    'font-semibold',
  ].join(' '),
  secondary: [
    'bg-transparent text-accent-primary',
    'border border-accent-primary',
    'hover:bg-accent-primary/10 hover:shadow-glow',
    'active:scale-[0.98]',
    'font-medium',
  ].join(' '),
  ghost: [
    'bg-transparent text-text-secondary',
    'hover:text-text-primary hover:bg-background-surface',
    'active:scale-[0.98]',
    'font-medium',
  ].join(' '),
  glow: [
    'bg-accent-primary text-background-base',
    'shadow-glow hover:shadow-glow-intense hover:scale-105',
    'active:scale-[0.98]',
    'font-black',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
  xl: 'px-10 py-5 text-lg',
};

/* ── Component ────────────────────────────────────────── */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = [
    'inline-flex items-center justify-center',
    'rounded-lg',
    'tracking-widest uppercase font-black',
    'transition-all duration-250 ease-out',
    'cursor-pointer select-none',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-base',
  ].join(' ');

  const classes = [baseStyles, variantStyles[variant], sizeStyles[size], className]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
