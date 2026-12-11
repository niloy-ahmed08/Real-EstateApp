import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type LinkButtonProps = BaseProps & {
  to: string;
  onClick?: () => void;
};

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#174C3C] text-white hover:bg-[#113A2D] border border-transparent',
  secondary:
    'bg-[#DCEBE3] text-[#17211D] hover:bg-[#CBE0D5] border border-transparent',
  outline:
    'bg-white text-[#17211D] hover:bg-[#F5F7F6] border border-[#E2E8E5]',
  ghost:
    'bg-transparent text-[#17211D] hover:bg-[#DCEBE3]/60 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-sm',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;

  const sharedClasses =
    `inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap shrink-0 ` +
    `transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C3C] ` +
    `${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in props && typeof props.to === 'string') {
    return (
      <Link to={props.to} onClick={props.onClick} className={sharedClasses}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...buttonRest } = props;
  return (
    <button type={buttonRest.type ?? 'button'} className={sharedClasses} {...buttonRest}>
      {children}
    </button>
  );
}
