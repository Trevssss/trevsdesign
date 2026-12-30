import Link from 'next/link';
import { COLOR_BAR } from '@/lib/images';

export const BUTTON = Button;
export const FIELD = Field;
export const SECTION_HEADING = SectionHeading;
export const FOOTER = Footer;

export interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}

export function NavLink({ href, children, active, className }: NavLinkProps) {
  return (
    <Link href={href} className={`nav-link${active ? ' active' : ''}${className ? ' ' + className : ''}`} aria-current={active ? 'page' : undefined}>
      {children}
    </Link>
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'secondary';
  asAnchor?: boolean;
  href?: string;
  loading?: boolean;
  target?: string;
  rel?: string;
}

export function Button({
  variant = 'primary',
  asAnchor = false,
  href,
  children,
  className,
  loading = false,
  disabled = loading,
  target,
  rel,
  ...props
}: ButtonProps) {
  const baseClasses = `button button--${variant}${className ? ' ' + className : ''}`;
  if (asAnchor || href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={baseClasses}
        aria-busy={loading || undefined}
        {...(props as Record<string, unknown>)}
      >
        {loading ? (
          <span className="button-loading" aria-label="Loading">
            <span className="registration-spinner" aria-hidden="true" />
            Sending…
          </span>
        ) : (
          children
        )}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={baseClasses}
      disabled={disabled}
      aria-busy={loading || undefined}
      {...(props as Record<string, unknown>)}
    >
      {loading ? (
        <span className="button-loading" aria-label="Loading">
          <span className="registration-spinner" aria-hidden="true" />
          Sending…
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export interface FieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  value?: string | number;
  onChange?: (v: string) => void;
  error?: string;
  hint?: string;
  multiline?: boolean;
  accept?: string;
}

export function Field({ label, name, type = 'text', required, placeholder, value, onChange, error, hint, multiline, accept }: FieldProps) {
  const id = `field-${name}`;
  const CommonInputProps: Record<string, unknown> = {
    id,
    name,
    type,
    required,
    placeholder,
    value,
    disabled: !!error,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': [id + '-hint', error ? id + '-error' : undefined].filter(Boolean).join(' ') || undefined,
    className: `input${error ? ' input--error' : ''}`,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange?.(e.target.value),
  };
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">{label}{required ? <span className="required" aria-hidden="true"> &nbsp;*</span> : null}</label>
      {multiline ? (
        <textarea {...CommonInputProps} />
      ) : accept ? (
        <input {...CommonInputProps} accept={accept} />
      ) : (
        <input {...CommonInputProps} />
      )}
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="display">{title}</h1>
      {description && <p className="lede">{description}</p>}
    </div>
  );
}

export function Footer({ brandSub }: { brandSub?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a href="/" className="brand" aria-label="Trevs Design home">
            <span className="brand-mark">TD</span>
            <span className="brand-text">TREVS DESIGN</span>
            <span className="brand-sub">{brandSub ?? 'Web / Brand / Campaign'}</span>
          </a>
          <p className="small">Senior-led design for ambitious Nigerian and international businesses.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/process">Process</Link></li>
            <li><Link href="/notes">Notes</Link></li>
          </ul>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li><Link href="/services/web">Web design</Link></li>
            <li><Link href="/services/brand">Brand identity</Link></li>
            <li><Link href="/services/campaign">Campaign graphics</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li><Link href="/contact">Get a quote</Link></li>
            <li><a href="mailto:orjiuchechitrevor@gmail.com">Email us</a></li>
            <li><a href={`https://wa.me/2348144438584`} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} Trevs Design</span>
        <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
      </div>
    </footer>
  );
}
