import React from 'react';

const Card = ({ children, className = '', hover = true, padding = true }) => {
    const hoverClass = hover ? 'hover:shadow-soft-lg hover:-translate-y-1' : '';
    const paddingClass = padding ? 'p-6' : '';

    return (
        <div className={`bg-white rounded-xl shadow-soft transition-all duration-400 ${hoverClass} ${paddingClass} ${className}`}>
            {children}
        </div>
    );
};

export default Card;
