import React from 'react'
import Button from '../ui/Button'
import { useLocation } from 'react-router-dom'

export default function TopBar({ onNewSnippet }) {
  const location = useLocation()
  
  const getTitle = () => {
    if (location.pathname === '/dashboard') return 'All Snippets'
    if (location.pathname === '/dashboard/bookmarks') return 'Bookmarks'
    if (location.pathname === '/dashboard/search') return 'Search'
    if (location.pathname === '/dashboard/recommendations') return 'For You'
    return 'Dashboard'
  }

  const headerStyle = {
    height: '72px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    background: 'rgba(8, 8, 16, 0.8)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border-glass)',
    position: 'sticky',
    top: 0,
    zIndex: 5,
  }

  return (
    <header style={headerStyle}>
      <h1 style={{ fontFamily: 'var(--font-syne)', fontSize: '20px', margin: 0 }}>
        {getTitle()}
      </h1>
      <Button variant="primary" onClick={onNewSnippet}>
        + New Snippet
      </Button>
    </header>
  )
}
