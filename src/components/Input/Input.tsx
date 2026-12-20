import { useId, useState, type InputHTMLAttributes } from 'react';
import { EyeSlash, Eye } from '@phosphor-icons/react';
import './Input.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Visible label above the field. */
  label?: string;
  /** Text field or password field (password adds the show/hide eye icon). */
  type?: 'text' | 'password';
  /** Helper text below the field. When `error` is true it is shown as the error message. */
  helperText?: string;
  /** Error state: red border, tinted background, helper text in red. */
  error?: boolean;
}

/**
 * Noto Network text input. Hover, focus and disabled come from the browser
 * (:hover, :focus, disabled), matching the Figma prototype interactions.
 */
export function Input({
  label,
  type = 'text',
  helperText,
  error = false,
  disabled,
  id,
  className,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';

  const classes = ['nn-input', error && 'nn-input--error', disabled && 'nn-input--disabled', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {label && (
        <label className="nn-input__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="nn-input__field">
        <input
          id={inputId}
          className="nn-input__control"
          type={isPassword && !visible ? 'password' : 'text'}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={helperId}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            className="nn-input__toggle"
            onClick={() => setVisible((v) => !v)}
            disabled={disabled}
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <Eye size={18} /> : <EyeSlash size={18} />}
          </button>
        )}
      </div>
      {helperText && (
        <p id={helperId} className="nn-input__helper">
          {helperText}
        </p>
      )}
    </div>
  );
}
