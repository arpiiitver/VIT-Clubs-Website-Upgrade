import React from 'react';

const Input = React.forwardRef(({ 
  className = '', 
  type = 'text',
  error = false,
  ...props 
}, ref) => {
  const baseStyles = 'w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder:text-slate-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900';
  
  const errorStyles = error 
    ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/50' 
    : 'border-white/10 focus:border-indigo-500 focus:ring-indigo-500/50 hover:border-white/20';

  return (
    <input
      ref={ref}
      type={type}
      className={`${baseStyles} ${errorStyles} ${className}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export { Input };
