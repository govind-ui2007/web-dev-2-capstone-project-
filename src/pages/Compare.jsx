import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { removeFromCompare, clearCompare } from '../store/compareSlice'

const avatarColors = ['#3b82f6','#8b5cf6','#ec4899','#10b981','#f59e0b','#ef4444']

const statRows = [
  { label: 'Country', key: 'country', format: v => v, higher: null },
  { label: 'Role', key: 'role', format: v => v, higher: null },
  { label: 'Matches', key: 'matches', format: v => v, higher: true },
  { label: 'Runs', key: 'runs', format: v => v.toLocaleString(), higher: true },
  { label: 'Batting Avg', key: 'avg', format: v => v.toFixed(2), higher: true },
  { label: 'Strike Rate', key: 'sr', format: v => v.toFixed(1), higher: true },
  { label: 'Centuries', key: 'hundreds', format: v => v, higher: true },
  { label: 'Fifties', key: 'fifties', format: v => v, higher: true },
  { label: 'High Score', key: 'highScore', format: v => v, higher: true },
  { label: 'Wickets', key: 'wickets', format: v => v, higher: true },
]

function Compare() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const players = useSelector((s) => s.compare.players)

  if (players.length === 0) {
    return (
      <div>
        <h1 className="page-title">Compare Players</h1>
        <p className="page-subtitle">Add players from the Players page to compare them here</p>
        <div style={{
          textAlign: 'center',
          padding: 80,
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          color: 'var(--text-muted)',
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
          <p style={{ marginBottom: 20, fontSize: 15 }}>No players selected for comparison</p>
          <button
            onClick={() => navigate('/players')}
            style={{
              background: 'var(--accent)',
              color: '#0f1117',
              padding: '10px 24px',
              borderRadius: 10,
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Browse Players
          </button>
        </div>
      </div>
    )
  }

  function getBestIndex(key) {
    const values = players.map(p => Number(p[key]))
    const max = Math.max(...values)
    return values.map(v => v === max && max > 0)
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Compare Players</h1>
          <p className="page-subtitle">{players.length} player{players.length > 1 ? 's' : ''} selected — max 3</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => navigate('/players')}
            style={{
              padding: '8px 16px',
              background: 'none',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              borderRadius: 8,
              fontSize: 14,
            }}
          >
            + Add More
          </button>
          <button
            onClick={() => dispatch(clearCompare())}
            style={{
              padding: '8px 16px',
              background: 'rgba(244,114,182,0.1)',
              border: '1px solid rgba(244,114,182,0.3)',
              color: '#f472b6',
              borderRadius: 8,
              fontSize: 14,
            }}
          >
            Clear All
          </button>
        </div>
      </div>

      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: `180px repeat(${players.length}, 1fr)`,
          borderBottom: '1px solid var(--border)',
        }}>
          <div style={{ padding: '16px 20px' }} />
          {players.map((player) => {
            const color = avatarColors[player.id % avatarColors.length]
            const initials = player.name.split(' ').map(n => n[0]).join('').slice(0, 2)
            return (
              <div key={player.id} style={{ padding: '16px 20px', borderLeft: '1px solid var(--border)', textAlign: 'center' }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#fff',
                  margin: '0 auto 8px',
                }}>
                  {initials}
                </div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{player.name}</div>
                <button
                  onClick={() => dispatch(removeFromCompare(player.id))}
                  style={{
                    marginTop: 8,
                    fontSize: 11,
                    color: '#f472b6',
                    background: 'rgba(244,114,182,0.1)',
                    border: 'none',
                    borderRadius: 20,
                    padding: '2px 10px',
                  }}
                >
                  Remove
                </button>
              </div>
            )
          })}
        </div>

        {statRows.map(({ label, key, format, higher }) => {
          const bestFlags = higher !== null ? getBestIndex(key) : players.map(() => false)
          return (
            <div
              key={key}
              style={{
                display: 'grid',
                gridTemplateColumns: `180px repeat(${players.length}, 1fr)`,
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div style={{ padding: '12px 20px', fontSize: 13, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                {label}
              </div>
              {players.map((player, i) => (
                <div
                  key={player.id}
                  style={{
                    padding: '12px 20px',
                    borderLeft: '1px solid var(--border)',
                    textAlign: 'center',
                    fontSize: 14,
                    fontWeight: bestFlags[i] ? 700 : 400,
                    color: bestFlags[i] ? 'var(--accent)' : 'var(--text-primary)',
                    background: bestFlags[i] ? 'rgba(56,189,248,0.05)' : 'transparent',
                  }}
                >
                  {format(player[key] ?? 0)}
                  {bestFlags[i] && higher && (
                    <span style={{ marginLeft: 4, fontSize: 11 }}>↑</span>
                  )}
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Compare
