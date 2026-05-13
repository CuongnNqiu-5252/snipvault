import React, { useState } from 'react'

export default function CodeBlock({ code, language, className = '' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy', err)
    }
  }

  const containerStyle = {
    position: 'relative',
    background: '#0d0d16',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-glass)',
    overflow: 'hidden',
  }

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 16px',
    background: 'rgba(255,255,255,0.02)',
    borderBottom: '1px solid var(--border-glass)',
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-outfit)',
  }

  const preStyle = {
    margin: 0,
    padding: '16px',
    overflowX: 'auto',
    maxHeight: '400px',
    overflowY: 'auto',
    fontFamily: "'Fira Code', monospace",
    fontSize: '14px',
    lineHeight: 1.5,
    color: 'var(--text-primary)',
  }

  const buttonStyle = {
    background: 'transparent',
    border: 'none',
    color: copied ? 'var(--accent-cyan)' : 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'color 0.2s ease',
  }

  // Simple line numbering logic
  const lines = code ? code.split('\n') : []

  return (
    <div style={containerStyle} className={className}>
      <div style={headerStyle}>
        <span>{language || 'text'}</span>
        <button style={buttonStyle} onClick={handleCopy}>
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <pre style={preStyle}>
        <code style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '16px' }}>
          <div style={{ userSelect: 'none', color: 'var(--text-muted)', textAlign: 'right' }}>
            {lines.map((_, i) => <div key={i}>{i + 1}</div>)}
          </div>
          <div>
            {lines.map((line, i) => <div key={i}>{line || ' '}</div>)}
          </div>
        </code>
      </pre>
    </div>
  )
}
