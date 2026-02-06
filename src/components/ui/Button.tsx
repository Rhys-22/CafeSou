import React from 'react';

interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
    type?: 'button' | 'submit' | 'reset';
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    href?: string;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    type = 'button',
    onClick,
    href,
    className = ''
}) => {
    const baseStyles = "inline-block px-8 py-3.5 font-medium rounded-full transition-all duration-300 text-center";

    const variantStyles = {
        primary: "bg-coffee-brown text-white shadow-[0_4px_15px_rgba(107,68,35,0.3)] hover:bg-dark-green hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(107,68,35,0.4)]",
        secondary: "bg-transparent text-white border-2 border-white hover:bg-white hover:text-coffee-brown hover:-translate-y-0.5",
        outline: "bg-transparent text-coffee-brown border-2 border-coffee-brown hover:bg-coffee-brown hover:text-white"
    };

    const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

    if (href) {
        return (
            <a
                href={href}
                className={classes}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={classes}
        >
            {children}
        </button>
    );
};

export default Button;
