import React from 'react';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    padding?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', padding = '24px' }) => {
    return (
        <div className={`glass-effect ${className}`} style={{ padding }}>
            {children}
        </div>
    );
};
