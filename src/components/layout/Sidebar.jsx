import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../lib/store'

export default function Sidebar() {
  const logout = useAuthStore(state => state.logout)
  const location = useLocation()

  const links = [
    { to: '/dashboard', label: '⊞ All Snippets', exact: true },
    { to: '/dashboard/bookmarks', label: '⭐ Bookmarks' },
    { to: '/dashboard/search', label: '🔍 Search' },
    { to: '/dashboard/recommendations', label: '✨ For You' }
  ]

  const containerStyle = {
    width: '240px',
    height: '100vh',
    background: 'var(--bg-void)',
    borderRight: '1px solid var(--border-glass)',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    left: 0,
    top: 0,
    padding: '24px 16px',
    zIndex: 10
  }

  const logoStyle = {
    fontFamily: 'var(--font-syne)',
    fontSize: '24px',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: '32px',
    paddingLeft: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  }

  const navListStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1
  }

  const getLinkStyle = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '10px 12px',
    borderRadius: 'var(--radius-sm)',
    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
    background: isActive ? 'var(--bg-glass)' : 'transparent',
    borderLeft: isActive ? '3px solid var(--accent-cyan)' : '3px solid transparent',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: isActive ? 500 : 400,
    transition: 'all 0.2s ease',
  })

  return (
    <aside style={containerStyle}>
      <div style={logoStyle}>
        <span style={{ color: 'var(--accent-cyan)' }}>✦</span> SnipVault
      </div>

      <nav style={navListStyle}>
        {links.map(link => {
          const isActive = link.exact 
            ? location.pathname === link.to 
            : location.pathname.startsWith(link.to)
          return (
            <NavLink 
              key={link.to} 
              to={link.to} 
              style={getLinkStyle(isActive)}
            >
              {link.label}
            </NavLink>
          )
        })}
      </nav>

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-glass)', paddingTop: '16px' }}>
        <button 
          onClick={logout}
          style={{
            width: '100%',
            padding: '10px',
            background: 'transparent',
            border: '1px solid var(--border-glass)',
            color: 'var(--text-secondary)',
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--text-primary)'
            e.currentTarget.style.background = 'var(--bg-glass)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'var(--text-secondary)'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <span>⎋</span> Logout
        </button>
      </div>
    </aside>
  )
}
