import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { CheckIcon, ExclamationMarkIcon, PlusIcon } from '@phosphor-icons/react';
import './Chip.css';

export type ChipType = 'neutral' | 'active' | 'warning' | 'error';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'children'> {
  /**
   * Neutral = available (+ to add), Active = selected (✓),
   * Warning = collision (!), Error = error (!).
   */
  type?: ChipType;
  /** The namespace name shown in the chip. */
  label: string;
  /** Optional namespace logo shown before the label (28 × 16px slot). */
  logo?: ReactNode;
  /** Show the round action icon on the right (+, ✓ or !). */
  showAction?: boolean;
}

const actionIcons: Record<ChipType, typeof PlusIcon> = {
  neutral: PlusIcon,
  active: CheckIcon,
  warning: ExclamationMarkIcon,
  error: ExclamationMarkIcon,
};

/**
 * Noto Network namespace chip. It is a button: in Figma, clicking a Neutral chip
 * selects it (Active) and clicking an Active chip deselects it. The parent owns
 * that state and switches `type` in `onClick`; Neutral and Active chips expose it
 * to assistive tech with `aria-pressed`. Hover and disabled come from the browser.
 */
export function Chip({
  type = 'neutral',
  label,
  logo,
  showAction = true,
  className,
  ...rest
}: ChipProps) {
  const Icon = actionIcons[type];
  const isToggle = type === 'neutral' || type === 'active';
  const classes = ['nn-chip', `nn-chip--${type}`, className].filter(Boolean).join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={isToggle ? type === 'active' : undefined}
      {...rest}
    >
      {logo && <span className="nn-chip__logo" aria-hidden="true">{logo}</span>}
      <span className="nn-chip__label">{label}</span>
      {showAction && (
        <span className="nn-chip__action" aria-hidden="true">
          <Icon weight="bold" size={14} />
        </span>
      )}
    </button>
  );
}
