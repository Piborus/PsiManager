import React, { ButtonHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react';
import { Loader2, AlertCircle, Check } from 'lucide-react';

// --- Button ---
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading, leftIcon, children, ...props }, ref) => {
    
    const base = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";
    
    const sizes = {
      sm: "px-3 py-1.5 text-xs",
      md: "px-4 py-2.5 text-sm",
      lg: "px-6 py-3 text-base",
    };

    const variants = {
      primary: "border-transparent text-white bg-primary-600 hover:bg-primary-700 shadow-sm shadow-primary-500/30 focus:ring-primary-500",
      secondary: "border-transparent text-primary-700 bg-primary-50 hover:bg-primary-100 focus:ring-primary-500",
      outline: "border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 shadow-sm focus:ring-slate-200",
      danger: "border-transparent text-white bg-red-600 hover:bg-red-700 shadow-sm shadow-red-500/30 focus:ring-red-500",
      ghost: "border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900",
    };

    return (
      <button 
        ref={ref} 
        className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} 
        disabled={isLoading || props.disabled} 
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

// --- Input ---
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full group">
        {label && <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-0.5">{label}</label>}
        <div className="relative">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`
              block w-full rounded-lg border-slate-200 bg-white shadow-sm transition-colors duration-200
              placeholder:text-slate-400 
              focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:outline-none
              disabled:bg-slate-50 disabled:text-slate-500
              sm:text-sm py-2.5
              ${icon ? 'pl-10' : 'px-3'}
              ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'hover:border-slate-300'}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <div className="flex items-center mt-1.5 text-sm text-red-600 animate-fadeIn">
            <AlertCircle className="w-4 h-4 mr-1" />
            {error}
          </div>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

// --- TextArea ---
interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-0.5">{label}</label>}
        <textarea
          ref={ref}
          className={`
            block w-full rounded-lg border-slate-200 bg-white shadow-sm transition-colors duration-200
            placeholder:text-slate-400 
            focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:outline-none
            sm:text-sm p-3
            ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'hover:border-slate-300'}
            ${className}
          `}
          {...props}
        />
        {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
TextArea.displayName = 'TextArea';

// --- Checkbox ---
interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            ref={ref}
            type="checkbox"
            className={`
              h-4 w-4 rounded text-primary-600 border-slate-300 
              focus:ring-primary-500 focus:ring-offset-0 cursor-pointer
              transition duration-150 ease-in-out
              ${className}
            `}
            {...props}
          />
        </div>
        <div className="ml-2 text-sm">
          <label className="font-medium text-slate-700 cursor-pointer">{label}</label>
        </div>
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';

// --- Select ---
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string | number }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-0.5">{label}</label>}
        <div className="relative">
            <select
              ref={ref}
              className={`
                block w-full rounded-lg border-slate-200 bg-white shadow-sm transition-colors duration-200
                focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:outline-none
                sm:text-sm py-2.5 px-3
                ${error ? 'border-red-300' : 'hover:border-slate-300'}
                ${className}
              `}
              {...props}
            >
              {placeholder && <option value="">{placeholder}</option>}
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
        </div>
        {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';

// --- Badge ---
export const Badge: React.FC<{ children: React.ReactNode; color?: 'green' | 'blue' | 'red' | 'yellow' | 'gray' | 'teal' }> = ({ children, color = 'gray' }) => {
  const colors = {
    green: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    red: 'bg-rose-50 text-rose-700 border-rose-100',
    yellow: 'bg-amber-50 text-amber-700 border-amber-100',
    gray: 'bg-slate-100 text-slate-600 border-slate-200',
    teal: 'bg-primary-50 text-primary-700 border-primary-100',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- Card ---
export const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; subtitle?: string; actions?: React.ReactNode }> = ({ children, className = '', title, subtitle, actions }) => (
  <div className={`bg-white rounded-xl shadow-card border border-slate-100 overflow-hidden ${className}`}>
    {(title || actions) && (
      <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-start">
        <div>
           {title && <h3 className="text-base font-semibold text-slate-900">{title}</h3>}
           {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="ml-4">{actions}</div>}
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);

// --- Spinner ---
export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'h-4 w-4', md: 'h-8 w-8', lg: 'h-12 w-12' };
  return <Loader2 className={`animate-spin text-primary-600 ${sizes[size]} ${className}`} />;
};

// --- Modal ---
export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; size?: 'md' | 'lg' | 'xl' }> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  const sizes = { md: 'sm:max-w-lg', lg: 'sm:max-w-3xl', xl: 'sm:max-w-5xl' };
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={onClose}>
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        <div className={`inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:w-full ${sizes[size]}`}>
          <div className="px-6 py-5 border-b border-slate-100 bg-white">
            <h3 className="text-lg leading-6 font-semibold text-slate-900">{title}</h3>
          </div>
          <div className="px-6 py-6 max-h-[70vh] overflow-y-auto">
            {children}
          </div>
          <div className="bg-slate-50 px-6 py-4 sm:flex sm:flex-row-reverse gap-3">
             <Button variant="outline" onClick={onClose}>Fechar</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Avatar ---
export const Avatar: React.FC<{ name: string; size?: 'sm' | 'md' | 'lg' }> = ({ name, size = 'md' }) => {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
    
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-base'
  };

  return (
    <div className={`${sizes[size]} rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border border-primary-200`}>
      {initials}
    </div>
  );
};