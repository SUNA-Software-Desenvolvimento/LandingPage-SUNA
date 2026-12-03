import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from '../components/Icon';
import type { IconName } from '../data/types';

export type ButtonVariant = 'primary' | 'secondary' | 'light' | 'ghost' | 'ghost-inverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Ícone antes do texto. */
  icon?: IconName;
  /** Ícone em círculo próprio no fim do botão ("botão dentro do botão"). */
  trailing?: IconName;
  block?: boolean;
  children: ReactNode;
  className?: string;
};

type AsLink = Common & { href: string; external?: boolean } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'>;
type AsButton = Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size = 'md', icon, trailing, block, children, className = '', ...rest } = props;
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, trailing ? 'btn--has-trail' : '', block ? 'btn--block' : '', className]
    .filter(Boolean)
    .join(' ');
  const inner = (
    <>
      {icon && <Icon name={icon} size={size === 'sm' ? 18 : 20} className="btn__icon" />}
      <span className="btn__label">{children}</span>
      {trailing && (
        <span className="btn__trail" aria-hidden="true">
          <Icon name={trailing} size={size === 'sm' ? 15 : 17} />
        </span>
      )}
    </>
  );
  if ('href' in rest && rest.href !== undefined) {
    const { external, ...anchor } = rest as AsLink;
    return (
      <a className={classes} {...anchor} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
        {external && <span className="visually-hidden"> (abre em nova aba)</span>}
      </a>
    );
  }
  const { type = 'button', ...button } = rest as AsButton;
  return (
    <button className={classes} type={type} {...button}>
      {inner}
    </button>
  );
}

/** Link de texto com seta que desliza no hover. */
export function TextLink({
  href,
  children,
  inverse,
  external,
}: {
  href: string;
  children: ReactNode;
  inverse?: boolean;
  external?: boolean;
}) {
  return (
    <a
      className={`text-link${inverse ? ' text-link--inverse' : ''}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      <Icon name={external ? 'arrow-up-right' : 'arrow'} size={18} />
    </a>
  );
}

/** Botão circular só com ícone (setas, fechar, redes). `label` é obrigatório para leitores de tela. */
export function IconButton({
  icon,
  label,
  href,
  inverse,
  onClick,
  size = 'md',
}: {
  icon: IconName;
  label: string;
  href?: string;
  inverse?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}) {
  const cls = `icon-btn icon-btn--${size}${inverse ? ' icon-btn--inverse' : ''}`;
  if (href)
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (abre em nova aba)`}>
        <Icon name={icon} size={size === 'sm' ? 18 : 20} />
      </a>
    );
  return (
    <button className={cls} type="button" onClick={onClick} aria-label={label}>
      <Icon name={icon} size={size === 'sm' ? 18 : 20} />
    </button>
  );
}
