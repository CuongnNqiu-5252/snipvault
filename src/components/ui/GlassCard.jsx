import React from 'react'
import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover = false, onClick, ...props }) {
  const baseStyle = {
    background: 'var(--bg-glass)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid var(--border-glass)',
    borderRadius: 'var(--radius-lg)',
    transition: 'all 0.3s ease',
  }
  
  const Component = hover || onClick ? motion.div : 'div'
  
  const motionProps = hover ? {
    whileHover: { 
      y: -4, 
      borderColor: 'var(--border-glass-active)',
      background: 'var(--bg-glass-hover)'
    }
  } : {}

  return (
    <Component 
      style={baseStyle} 
      className={className} 
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  )
}
