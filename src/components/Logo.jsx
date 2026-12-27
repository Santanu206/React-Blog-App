function Logo({width = '100px'}) {
  return (
    <div
      className='flex items-center gap-2 font-display font-semibold tracking-tight text-(--text-primary)'
      style={{width, maxWidth: '100%'}}
      aria-label='Inkline home'
    >
      <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--accent-primary) text-sm font-bold text-(--text-primary) shadow-lg shadow-orange-950/20'>
        i
      </span>
      <span className='truncate text-base'>Inkline</span>
    </div>
  )
}

export default Logo
