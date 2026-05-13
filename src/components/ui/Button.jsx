import React from 'react'
import LoadingDots from './LoadingDots'

export default function Button({ variant = 'primary', size = 'md', loading = false, children, className = '', ...props }) {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-outfit)',
    fontWeight: 500,
    cursor: loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
    whiteSpace: 'nowrap',
    opacity: loading || props.disabled ? 0.7 : 1,
  }

  const sizes = {
    sm: { padding: '6px 12px', fontSize: '14px', borderRadius: 'var(--radius-sm)' },
    md: { padding: '10px 16px', fontSize: '15px', borderRadius: 'var(--radius-md)' },
    lg: { padding: '14px 24px', fontSize: '16px', borderRadius: 'var(--radius-md)' },
  }

  const variants = {
    primary: {
      background: 'var(--accent-cyan)',
      color: 'var(--bg-void)',
      border: 'none',
      boxShadow: 'var(--accent-cyan-glow)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-glass)',
    },
    danger: {
      background: 'transparent',
      color: '#ef4444',
      border: '1px solid rgba(239, 68, 68, 0.5)',
    }
  }

  const hoverStyles = {
    primary: { filter: 'brightness(1.1)' },
    ghost: { background: 'var(--bg-glass-hover)', borderColor: 'var(--text-secondary)' },
    danger: { background: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444' }
  }

  const style = {
    ...baseStyles,
    ...sizes[size],
    ...variants[variant],
  }

  return (
    <button 
      style={style} 
      className={className} 
      disabled={loading || props.disabled}
      onMouseEnter={(e) => {
        if (!loading && !props.disabled) {
          Object.assign(e.currentTarget.style, hoverStyles[variant])
        }
      }}
      onMouseLeave={(e) => {
        if (!loading && !props.disabled) {
          e.currentTarget.style.background = variants[variant].background
          e.currentTarget.style.borderColor = variants[variant].border.split(' ')[2] || 'transparent'
          e.currentTarget.style.filter = 'none'
        }
      }}
      {...props}
    >
      {loading ? <LoadingDots /> : children}
    </button>
  )
}
