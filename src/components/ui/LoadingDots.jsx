import React from 'react'
import { motion } from 'framer-motion'

export default function LoadingDots({ color = 'var(--bg-void)' }) {
  const containerStyle = {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
    justifyContent: 'center',
  }

  const dotStyle = {
    width: '6px',
    height: '6px',
    backgroundColor: color,
    borderRadius: '50%',
  }

  const variants = {
    initial: { y: 0 },
    animate: { y: [-2, 2, -2] }
  }

  return (
    <div style={containerStyle}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          style={dotStyle}
          variants={variants}
          initial="initial"
          animate="animate"
          transition={{
            duration: 0.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15
          }}
        />
      ))}
    </div>
  )
}
