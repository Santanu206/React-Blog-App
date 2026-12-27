import React from 'react'
import { useId } from 'react'

const Input = React.forwardRef(function Input({
    label, 
    type = "text",
    className = "",
    ...props

}, ref) {
    const id = useId();
    return (
        <div className='w-full'>
            {label && <label
            className='mb-2 block text-sm font-medium text-[var(--text-secondary)]'
            htmlFor={id}
            >
                {label}
            </label>}
            <input
            type={type}
            className={`w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/30 ${className}`}
            ref={ref}
            {...props}
            id={id}
            />
        </div>
    )
})

export default Input
