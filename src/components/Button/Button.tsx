import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'large' | 'medium' | 'small';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Primary = main action, Secondary = outline, Tertiary = text button. */
  variant?: ButtonVariant;
  /** Large 48px, Medium 40px, Small 30px. */
  size?: ButtonSize;
  /** Optional icon shown before the label (18px; 16px in Small). */
  icon?: ReactNode;
  children: ReactNode;
}

/**
 * Noto Network button. Hover, pressed and disabled states come from the
 * browser (:hover, :active, disabled), matching the Figma prototype interactions.
 */
export function Button({
  variant = 'primary',
  size = 'large',
  icon,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = ['nn-button', `nn-button--${variant}`, `nn-button--${size}`, className]
    .filter(Boolean)
    .join(' ');
  return (
    <button type={type} className={classes} {...rest}>
      {icon && <span className="nn-button__icon" aria-hidden="true">{icon}</span>}
      <span className="nn-button__label">{children}</span>
    </button>
  );
}
