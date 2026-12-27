function Button({
    children,
    type = 'button',
    bgColor = 'bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]',
    textColor = 'text-[var(--text-primary)]',
    classname = '',
    className = '',
    ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-canvas)] disabled:cursor-not-allowed disabled:opacity-60 ${bgColor} ${textColor} ${classname} ${className}`}
      {...props}
    >
        {children}
    </button>
  )
}

export default Button
