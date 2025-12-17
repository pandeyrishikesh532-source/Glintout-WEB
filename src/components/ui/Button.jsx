import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = 'px-6 py-2 rounded-full font-medium transition-colors duration-200 flex items-center justify-center';
    const variants = {
        primary: 'bg-primary text-white hover:bg-primary-hover',
        secondary: 'bg-transparent border border-white text-white hover:bg-white/10',
        outline: 'bg-transparent border border-primary text-primary hover:bg-primary/10',
        white: 'bg-white text-primary hover:bg-gray-100', // For dark backgrounds
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
