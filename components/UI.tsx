import React, { ButtonHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react';
import { Loader2, AlertCircle, Check } from 'lucide-react';
import { motion } from 'motion/react';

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
      secondary: "border-transparent text-primary-700 bg-primary-50 hover:bg-primary-100 hover:ring-2 hover:ring-primary-200 focus:ring-primary-500 dark:bg-primary-500/10 dark:text-primary-400 dark:hover:bg-primary-500/20 dark:hover:ring-primary-500/30",
      outline: "border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 bg-white dark:bg-brand-night hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700 shadow-sm focus:ring-slate-200 dark:focus:ring-slate-700",
      danger: "border-transparent text-white bg-red-600 hover:bg-red-700 shadow-sm shadow-red-500/30 focus:ring-red-500",
      ghost: "border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700",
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
        {label && <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 ml-0.5">{label}</label>}
        <div className="relative">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`
              block w-full rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 shadow-sm transition-colors duration-200
              placeholder:text-slate-400 dark:placeholder:text-slate-600
              text-slate-900 dark:text-slate-100
              focus:border-primary-500 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:outline-none
              disabled:bg-slate-50 dark:disabled:bg-slate-800 disabled:text-slate-500 dark:disabled:text-slate-500
              sm:text-sm py-2.5
              ${icon ? 'pl-10' : 'px-3'}
              ${error ? 'border-red-300 dark:border-red-500 focus:border-red-500 focus:ring-red-200 dark:focus:ring-red-900' : 'hover:border-slate-300 dark:hover:border-slate-600'}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <div className="flex items-center mt-1.5 text-sm text-red-600 dark:text-red-400 animate-fadeIn">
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
        {label && <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 ml-0.5">{label}</label>}
        <textarea
          ref={ref}
          className={`
            block w-full rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 shadow-sm transition-colors duration-200
            placeholder:text-slate-400 dark:placeholder:text-slate-600
            text-slate-900 dark:text-slate-100
            focus:border-primary-500 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:outline-none
            sm:text-sm p-3
            ${error ? 'border-red-300 dark:border-red-500 focus:border-red-500 focus:ring-red-200 dark:focus:ring-red-900' : 'hover:border-slate-300 dark:hover:border-slate-600'}
            ${className}
          `}
          {...props}
        />
        {error && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{error}</p>}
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
              h-4 w-4 rounded text-primary-600 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700
              focus:ring-primary-500 focus:ring-offset-0 dark:focus:ring-offset-slate-900 cursor-pointer
              transition duration-150 ease-in-out
              ${className}
            `}
            {...props}
          />
        </div>
        <div className="ml-2 text-sm">
          <label className="font-medium text-slate-700 dark:text-slate-300 cursor-pointer">{label}</label>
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
        {label && <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 ml-0.5">{label}</label>}
        <div className="relative">
            <select
              ref={ref}
              className={`
                block w-full rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 shadow-sm transition-colors duration-200
                text-slate-900 dark:text-slate-100
                focus:border-primary-500 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:outline-none
                sm:text-sm py-2.5 px-3
                ${error ? 'border-red-300 dark:border-red-500' : 'hover:border-slate-300 dark:hover:border-slate-600'}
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
        {error && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';

// --- Badge ---
export const Badge: React.FC<{ children: React.ReactNode; color?: 'green' | 'blue' | 'red' | 'yellow' | 'gray' | 'teal' }> = ({ children, color = 'gray' }) => {
  const colors = {
    green: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20',
    blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-500/20',
    red: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-500/20',
    yellow: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-500/20',
    gray: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700',
    teal: 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border-primary-100 dark:border-primary-500/20',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- Card ---
export const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; subtitle?: string; actions?: React.ReactNode }> = ({ children, className = '', title, subtitle, actions }) => (
  <div className={`bg-white dark:bg-brand-night rounded-xl shadow-card dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden ${className}`}>
    {(title || actions) && (
      <div className="px-6 py-5 border-b border-slate-50 dark:border-slate-800/50 flex justify-between items-start">
        <div>
           {title && <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>}
           {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="ml-4">{actions}</div>}
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);

// --- Spinner ---
export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }> = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'h-4 w-4 border-2', md: 'h-8 w-8 border-2', lg: 'h-12 w-12 border-3', xl: 'h-16 w-16 border-4' };
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className={`${sizes[size]} rounded-full border-slate-200 dark:border-slate-800`}
      />
      <motion.div
        className={`${sizes[size]} rounded-full border-t-primary-600 dark:border-t-brand-purple border-r-transparent border-b-transparent border-l-transparent absolute inset-0`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export const LoadingScreen: React.FC = () => {
    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-surface dark:bg-brand-night backdrop-blur-sm"
        >
            <div className="relative flex items-center justify-center">
                <Spinner size="xl" className="absolute" />
                <Logo size={28} className="text-primary-600 dark:text-brand-purple z-10" />
            </div>
            <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400 tracking-wider uppercase"
            >
                Carregando...
            </motion.p>
        </motion.div>
    );
};

// --- Modal ---
export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; size?: 'md' | 'lg' | 'xl' }> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  const sizes = { md: 'sm:max-w-lg', lg: 'sm:max-w-3xl', xl: 'sm:max-w-5xl' };
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={onClose}>
          <div className="absolute inset-0 bg-slate-900/40 dark:bg-slate-900/60 backdrop-blur-sm"></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        <div className={`inline-block align-bottom bg-white dark:bg-brand-night rounded-2xl text-left overflow-hidden shadow-2xl dark:border dark:border-slate-800 transform transition-all sm:my-8 sm:align-middle sm:w-full ${sizes[size]}`}>
          <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-brand-night">
            <h3 className="text-lg leading-6 font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
          </div>
          <div className="px-6 py-6 max-h-[70vh] overflow-y-auto">
            {children}
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/50 px-6 py-4 sm:flex sm:flex-row-reverse gap-3 border-t border-slate-100 dark:border-slate-800">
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
    <div className={`${sizes[size]} rounded-full bg-primary-100 dark:bg-brand-deep flex items-center justify-center text-primary-700 dark:text-brand-blue font-bold border border-primary-200 dark:border-brand-purple/30`}>
      {initials}
    </div>
  );
};

// --- Logo ---
export const Logo: React.FC<{ size?: number; className?: string }> = ({ size = 32, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="logoGradient" x1="50" y1="5" x2="50" y2="95" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#06B6D4" />
      </linearGradient>
    </defs>
    
    {/* Left Hemisphere */}
    <path 
      d="M 46,34 C 46,22 36,16 30,20 C 18,18 14,28 17,35 C 8,36 8,48 15,52 C 8,60 14,74 26,74 C 26,88 47,88 47,74 L 47,38 M 33,38 L 33,52 C 33,60 39,66 47,66"
      stroke="url(#logoGradient)" 
      strokeWidth="4.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      fill="none"
    />
    
    {/* Right Hemisphere */}
    <path 
      d="M 54,34 C 54,22 64,16 70,20 C 82,18 86,28 83,35 C 92,36 92,48 85,52 C 92,60 86,74 74,74 C 74,88 53,88 53,74 L 53,38 M 67,38 L 67,52 C 67,60 61,66 53,66"
      stroke="url(#logoGradient)" 
      strokeWidth="4.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      fill="none"
    />
  </svg>
);