import React from 'react';

const Badge = React.forwardRef(({ 
  children, 
  className = '',
  variant = 'default',
  style = {},
  ...props 
}, ref) => {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  
  const variants = {
    default: 'bg-white/10 text-slate-300',
    secondary: 'bg-indigo-500/20 text-indigo-300',
    success: 'bg-green-500/20 text-green-300',
    warning: 'bg-yellow-500/20 text-yellow-300',
    danger: 'bg-red-500/20 text-red-300',
  };

  return (
    <span
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';

export { Badge };
