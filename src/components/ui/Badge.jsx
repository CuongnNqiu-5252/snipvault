import React from 'react'

const LANG = {
  python:     { bg: 'rgba(96,165,250,0.12)',  text: '#60A5FA', border: 'rgba(96,165,250,0.2)'  },
  javascript: { bg: 'rgba(251,191,36,0.12)',  text: '#FBD24C', border: 'rgba(251,191,36,0.2)'  },
  typescript: { bg: 'rgba(129,140,248,0.12)', text: '#818CF8', border: 'rgba(129,140,248,0.2)' },
  rust:       { bg: 'rgba(251,146,60,0.12)',  text: '#FB923C', border: 'rgba(251,146,60,0.2)'  },
  go:         { bg: 'rgba(52,211,153,0.12)',  text: '#34D399', border: 'rgba(52,211,153,0.2)'  },
  sql:        { bg: 'rgba(192,132,252,0.12)', text: '#C084FC', border: 'rgba(192,132,252,0.2)' },
  bash:       { bg: 'rgba(134,239,172,0.12)', text: '#86EFAC', border: 'rgba(134,239,172,0.2)' },
  default:    { bg: 'rgba(156,163,175,0.12)', text: '#9CA3AF', border: 'rgba(156,163,175,0.2)' },
}

export default function Badge({ children, type = 'tag', value, className = '' }) {
  let style = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '4px 10px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: 500,
    fontFamily: 'var(--font-outfit)',
    whiteSpace: 'nowrap',
  }

  if (type === 'language') {
    const langKey = value?.toLowerCase() || 'default'
    const colors = LANG[langKey] || LANG.default
    style = {
      ...style,
      backgroundColor: colors.bg,
      color: colors.text,
      border: `1px solid ${colors.border}`,
    }
  } else if (type === 'tag') {
    style = {
      ...style,
      backgroundColor: 'var(--bg-glass)',
      color: 'var(--text-secondary)',
      border: '1px solid var(--border-glass)',
    }
  } else if (type === 'status') {
    style = {
      ...style,
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      color: 'var(--accent-violet)',
      border: '1px solid rgba(139, 92, 246, 0.2)',
    }
  }

  return (
    <span style={style} className={className}>
      {children}
    </span>
  )
}
