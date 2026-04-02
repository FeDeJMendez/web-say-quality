import Link from 'next/link';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    children: React.ReactNode;
    className?: string;
}

interface ButtonAsButtonProps extends ButtonBaseProps {
    as?: 'button';
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    onClick?: () => void;
    href?: never;
}

interface ButtonAsLinkProps extends ButtonBaseProps {
    as: 'link';
    href: string;
    type?: never;
    disabled?: never;
    onClick?: never;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export default function Button({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    children,
    className = '',
    ...props
}: ButtonProps) {
    const classes = [
        styles.button,
        styles[`button--${variant}`],
        styles[`button--${size}`],
        fullWidth ? styles['button--full'] : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    if (props.as === 'link') {
        return (
            <Link href={props.href} className={classes}>
                {children}
            </Link>
        );
    }

    const { as: _as, ...buttonProps } = props;

    return (
        <button className={classes} type={buttonProps.type ?? 'button'} {...buttonProps}>
            {children}
        </button>
    );
}
