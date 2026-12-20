import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import './Link.css';

export type LinkVariant = 'accent' | 'inline';

interface LinkBaseProps {
  /** Accent = secondary action in a card (e.g. "Change"), Inline = link inside a sentence (white, green on hover). */
  variant?: LinkVariant;
  children: ReactNode;
}

type LinkAsAnchor = LinkBaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type LinkAsButton = LinkBaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export type LinkProps = LinkAsAnchor | LinkAsButton;

/**
 * Noto Network text link. With `href` it renders an `<a>` (navigation);
 * without it, a `<button>` styled as a link (an action such as "Change").
 * Hover comes from the browser (:hover), matching the Figma prototype.
 */
export function Link({ variant = 'accent', className, children, ...rest }: LinkProps) {
  const classes = ['nn-link', `nn-link--${variant}`, className].filter(Boolean).join(' ');

  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
