import React from 'react';
import { AlertCircle } from 'lucide-react';

const Input = React.forwardRef(({ label, error, className = '', helperText, ...props }, ref) => {
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      {label && (
        <label className="mb-2 text-sm font-semibold text-corp-blue-900 dark:text-gray-200 transition-colors">
          {label}
          {props.required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        className={`px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 dark:bg-dark-surface dark:text-gray-100 dark:border-dark-border ${
          error 
            ? 'border-error focus:ring-error/20 focus:border-error' 
            : 'border-corp-blue-200 dark:border-dark-border focus:ring-corp-accent-blue/20 focus:border-corp-accent-blue'
        }`}
        {...props}
      />
      {error && (
        <div className="flex items-center gap-1 mt-1 text-error text-xs font-medium">
          <AlertCircle size={14} />
          {error}
        </div>
      )}
      {helperText && !error && (
        <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">{helperText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;

