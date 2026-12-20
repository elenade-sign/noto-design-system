import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowLeftIcon } from '@phosphor-icons/react';
import './BackLink.css';

export interface BackLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where "back" goes: the parent page. */
  href: string;
  /** Usually "Back to <parent page name>". */
  children: ReactNode;
}

/**
 * Noto Network back link. Goes back to the parent page; place it above the page title.
 * Hover comes from the browser (:hover), matching the Figma prototype.
 */
export function BackLink({ className, children, ...rest }: BackLinkProps) {
  const classes = ['nn-back-link', className].filter(Boolean).join(' ');
  return (
    <a className={classes} {...rest}>
      <span className="nn-back-link__icon" aria-hidden="true">
        <ArrowLeftIcon size={16} />
      </span>
      <span className="nn-back-link__label">{children}</span>
    </a>
  );
}
