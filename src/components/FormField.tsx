import React, { useState, useEffect, useRef } from 'react';

type FormFieldProps = {
  label: string;
  error?: string;
  textarea?: boolean;
  rows?: number;
  className?: string;
  required?: boolean;
} & (React.InputHTMLAttributes<HTMLInputElement> | React.TextareaHTMLAttributes<HTMLTextAreaElement>);

const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  textarea = false,
  rows = 4,
  className = '',
  required = false,
  value,
  defaultValue,
  placeholder,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const id = props.id || `formfield-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    const currentValue = value !== undefined ? value : defaultValue;
    setHasValue(!!(currentValue || (inputRef.current && (inputRef.current as HTMLInputElement).value)));
  }, [value, defaultValue]);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (inputRef.current) {
      const inputValue = (inputRef.current as HTMLInputElement).value;
      setHasValue(!!inputValue);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setHasValue(!!e.target.value);
    if (props.onChange) {
      props.onChange(e as any);
    }
  };

  const isLabelFloating = isFocused || hasValue || !!placeholder;

  const inputClasses = `
    peer w-full px-4 pt-6 pb-3 bg-white dark:bg-gray-900/50 
    border border-gray-200 dark:border-gray-700 rounded-xl
    outline-none transition-all duration-300 ease-out
    text-gray-900 dark:text-white text-base
    placeholder:text-transparent
    shadow-sm hover:shadow-md focus:shadow-lg
    focus:ring-4 focus:ring-opacity-10
    disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 dark:disabled:bg-gray-800/30
    ${error 
      ? 'border-red-400 dark:border-red-500 focus:border-red-500 focus:ring-red-500/20' 
      : 'hover:border-gray-300 dark:hover:border-gray-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-indigo-500/20'
    }
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const labelClasses = `
    absolute left-4 pointer-events-none font-medium
    transition-all duration-300 ease-out origin-left
    ${isLabelFloating
      ? '-top-2.5 left-3 scale-75 bg-white dark:bg-gray-900 px-2 text-indigo-600 dark:text-indigo-400 font-semibold'
      : 'top-4 text-gray-400 dark:text-gray-500'
    }
    ${error && isLabelFloating ? 'text-red-500 dark:text-red-400' : ''}
    peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400
    ${!isLabelFloating && error ? 'text-red-500 dark:text-red-400' : ''}
  `.trim().replace(/\s+/g, ' ');

  const commonProps = {
    id,
    ref: inputRef as any,
    className: inputClasses,
    onFocus: handleFocus,
    onBlur: handleBlur,
    onChange: handleChange,
    value: value !== undefined ? value : undefined,
    defaultValue: value === undefined ? defaultValue : undefined,
    placeholder: placeholder || ' ',
    ...props,
  };

  return (
    <div className="relative mb-5 group">
      {textarea ? (
        <textarea
          {...(commonProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          rows={rows}
          className={`${inputClasses} resize-none min-h-[120px] pt-6`}
        />
      ) : (
        <input
          {...(commonProps as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      <label htmlFor={id} className={labelClasses}>
        {label}
        {required && <span className="text-red-500 dark:text-red-400 ml-0.5 font-bold">*</span>}
      </label>

      {error && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export default FormField;