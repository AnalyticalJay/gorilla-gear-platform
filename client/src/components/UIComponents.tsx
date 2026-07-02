import React from 'react';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle, Loader } from 'lucide-react';

/**
 * Gorilla Gear Nutrition - Shared UI Components
 * Premium SaaS component library with consistent design patterns
 */

// ============================================================================
// MODAL COMPONENTS
// ============================================================================

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  footer?: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children, size = 'md', footer }: ModalProps) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fadeInScale">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`relative bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl shadow-2xl ${sizeClasses[size]}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-gray-300">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="border-t border-white/10 p-6 flex gap-3 justify-end">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// BUTTON COMPONENTS
// ============================================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  children,
  ...props
}: ButtonProps) {
  const baseClasses = 'font-semibold rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary: 'bg-[#7CFF00] text-[#111111] hover:bg-[#9FFF33] hover:shadow-lg hover:shadow-[#7CFF00]/40 hover:-translate-y-0.5',
    secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-white/40 hover:-translate-y-0.5',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 hover:-translate-y-0.5',
    ghost: 'text-gray-400 hover:text-white hover:bg-white/5 hover:-translate-y-0.5',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader className="w-4 h-4 animate-spin" />
          Loading...
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
}

// ============================================================================
// ALERT COMPONENTS
// ============================================================================

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  onClose?: () => void;
}

export function Alert({ type, title, message, onClose }: AlertProps) {
  const typeConfig = {
    success: {
      icon: <CheckCircle className="w-5 h-5" />,
      bgColor: 'bg-[#7CFF00]/10',
      borderColor: 'border-[#7CFF00]/30',
      textColor: 'text-[#7CFF00]',
      titleColor: 'text-[#7CFF00]',
    },
    error: {
      icon: <AlertCircle className="w-5 h-5" />,
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30',
      textColor: 'text-red-400',
      titleColor: 'text-red-400',
    },
    warning: {
      icon: <AlertTriangle className="w-5 h-5" />,
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/30',
      textColor: 'text-yellow-400',
      titleColor: 'text-yellow-400',
    },
    info: {
      icon: <Info className="w-5 h-5" />,
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-400',
      titleColor: 'text-blue-400',
    },
  };

  const config = typeConfig[type];

  return (
    <div className={`${config.bgColor} border ${config.borderColor} rounded-lg p-4 flex gap-4 animate-fadeInUp`}>
      <div className={config.textColor}>{config.icon}</div>
      <div className="flex-1">
        <p className={`font-semibold ${config.titleColor}`}>{title}</p>
        {message && <p className="text-sm text-gray-300 mt-1">{message}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

// ============================================================================
// CARD COMPONENTS
// ============================================================================

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl p-6 ${
        hover ? 'hover:border-[#7CFF00]/30 transition-all hover:shadow-lg hover:shadow-[#7CFF00]/10' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// FORM COMPONENTS
// ============================================================================

interface FormFieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}

export function FormField({ label, error, children, required = false }: FormFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-white mb-2">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ error = false, ...props }: InputProps) {
  return (
    <input
      className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-600 focus:outline-none transition-all ${
        error
          ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5'
          : 'border-white/10 focus:border-[#7CFF00] focus:bg-white/10'
      }`}
      {...props}
    />
  );
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export function TextArea({ error = false, ...props }: TextAreaProps) {
  return (
    <textarea
      className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-600 focus:outline-none transition-all resize-none ${
        error
          ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5'
          : 'border-white/10 focus:border-[#7CFF00] focus:bg-white/10'
      }`}
      {...props}
    />
  );
}

// ============================================================================
// LOADING STATES
// ============================================================================

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`${sizeClasses[size]} border-2 border-[#7CFF00]/30 border-t-[#7CFF00] rounded-full animate-spin`} />
  );
}

export function SkeletonLoader({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-4 h-16 animate-shimmer" />
      ))}
    </div>
  );
}

// ============================================================================
// EMPTY STATE COMPONENTS
// ============================================================================

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center animate-fadeInUp">
      <div className="text-[#7CFF00] mb-4 text-4xl">{icon}</div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm mb-6 max-w-sm">{description}</p>
      {action && (
        <Button onClick={action.onClick} variant="primary" size="sm">
          {action.label}
        </Button>
      )}
    </div>
  );
}

// ============================================================================
// BADGE COMPONENTS
// ============================================================================

interface BadgeProps {
  label: string;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  icon?: React.ReactNode;
}

export function Badge({ label, variant = 'default', icon }: BadgeProps) {
  const variantClasses = {
    success: 'bg-[#7CFF00]/10 text-[#7CFF00]',
    warning: 'bg-yellow-500/10 text-yellow-400',
    error: 'bg-red-500/10 text-red-400',
    info: 'bg-blue-500/10 text-blue-400',
    default: 'bg-white/10 text-white',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${variantClasses[variant]}`}>
      {icon}
      {label}
    </span>
  );
}

// ============================================================================
// TOOLTIP COMPONENTS
// ============================================================================

interface TooltipProps {
  text: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export function Tooltip({ text, children, position = 'top' }: TooltipProps) {
  const positionClasses = {
    top: 'bottom-full mb-2',
    bottom: 'top-full mt-2',
    left: 'right-full mr-2',
    right: 'left-full ml-2',
  };

  return (
    <div className="relative group">
      {children}
      <div
        className={`absolute ${positionClasses[position]} left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
      >
        {text}
      </div>
    </div>
  );
}

// ============================================================================
// TABLE COMPONENTS
// ============================================================================

interface TableProps {
  headers: string[];
  rows: React.ReactNode[][];
  loading?: boolean;
  empty?: boolean;
}

export function Table({ headers, rows, loading = false, empty = false }: TableProps) {
  if (loading) {
    return <SkeletonLoader count={5} />;
  }

  if (empty) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No data available</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10">
            {headers.map((header, i) => (
              <th
                key={i}
                className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="px-6 py-4 text-sm text-gray-300">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ============================================================================
// PAGINATION COMPONENTS
// ============================================================================

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </Button>

      {Array.from({ length: totalPages }).map((_, i) => {
        const page = i + 1;
        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-10 h-10 rounded-lg font-semibold transition-all ${
              currentPage === page
                ? 'bg-[#7CFF00] text-[#111111]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {page}
          </button>
        );
      })}

      <Button
        variant="secondary"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </Button>
    </div>
  );
}

// ============================================================================
// STAT CARD COMPONENTS
// ============================================================================

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
  color?: 'green' | 'blue' | 'purple' | 'orange' | 'red';
}

export function StatCard({ label, value, change, icon, color = 'green' }: StatCardProps) {
  const colorClasses = {
    green: 'text-[#7CFF00]',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    orange: 'text-orange-400',
    red: 'text-red-400',
  };

  return (
    <Card className="animate-fadeInUp">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-2">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {change && <p className="text-xs text-gray-500 mt-2">{change}</p>}
        </div>
        <div className={`${colorClasses[color]} text-2xl`}>{icon}</div>
      </div>
    </Card>
  );
}

// ============================================================================
// SECTION HEADER COMPONENTS
// ============================================================================

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-6 animate-fadeInDown">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
        {description && <p className="text-gray-400 text-sm">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
