interface ButtonProps {
  variant?: 'primary' | 'social';
  type?: 'button' | 'submit';
  disabled?: boolean;
  isLoading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
}

export default function Button({
  variant = 'primary',
  type = 'button',
  disabled = false,
  isLoading = false,
  icon,
  children,
  onClick,
}: ButtonProps) {
  const baseClasses =
    'w-full h-11 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses =
    variant === 'primary'
      ? 'bg-indigo-600 hover:bg-indigo-700 text-white font-semibold'
      : 'bg-white hover:bg-gray-50 text-gray-700 font-medium border border-gray-300 flex items-center justify-center gap-3';

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      aria-busy={isLoading || undefined}
      className={`${baseClasses} ${variantClasses}`}
    >
      {isLoading ? (
        <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
}
