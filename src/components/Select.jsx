import React, {useId} from 'react'

function Select({
    options, // options are by default array
    label, 
    className="", 
    ...props
}, ref) {
    const id = useId();
  return (
    <div className='w-full'>
      {label && <label htmlFor={id} className='mb-2 block text-sm font-medium text-[var(--text-secondary)]'>
        {label}  
      </label>}
      <select
      {...props}
      id={id}
      ref={ref}
      className={`w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/30 ${className}`}
      >
        {options?.map((option) => 
        <option key={option} value={option}>
            {option}
        </option>)}
      </select>
    </div>
  )
}

export default React.forwardRef(Select)
