import React from 'react'
import { NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../store/themeSlice'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/players', label: 'Players' },
  { to: '/charts', label: 'Charts' },
  { to: '/compare', label: 'Compare' },
]

function Navbar() {
  const dispatch = useDispatch()
  const dark = useSelector((state) => state.theme.dark)
  const compareCount = useSelector((state) => state.compare.players.length)

  return (
    <nav style={{
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 60,
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 22 }}>🏏</span>
        <span style={{ fontWeight: 700, fontSize: 16 }}>Cricket Stats</span>
      </div>

      <div style={{ display: 'flex', gap: 4 }}>
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              padding: '6px 14px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              background: isActive ? 'rgba(56,189,248,0.1)' : 'transparent',
              transition: 'all 0.15s',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            })}
          >
            {label}
            {label === 'Compare' && compareCount > 0 && (
              <span style={{
                background: 'var(--accent)',
                color: '#0f1117',
                fontSize: 11,
                fontWeight: 700,
                borderRadius: 10,
                padding: '1px 6px',
              }}>
                {compareCount}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      <button
        onClick={() => dispatch(toggleTheme())}
        style={{
          background: dark ? '#38bdf8' : '#cbd5e0',
          width: 44,
          height: 24,
          borderRadius: 20,
          position: 'relative',
          transition: 'background 0.2s',
        }}
        aria-label="Toggle dark mode"
      >
        <span style={{
          position: 'absolute',
          top: 3,
          left: dark ? 23 : 3,
          width: 18,
          height: 18,
          borderRadius: '50%',
          background: '#fff',
          transition: 'left 0.2s',
          display: 'block',
        }} />
      </button>
    </nav>
  )
}

export default Navbar
