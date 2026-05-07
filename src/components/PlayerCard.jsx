import React, { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCompare, removeFromCompare } from '../store/compareSlice'

const avatarColors = ['#3b82f6','#8b5cf6','#ec4899','#10b981','#f59e0b','#ef4444']

function PlayerCard({ player }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const compareList = useSelector((state) => state.compare.players)
  const isInCompare = compareList.some((p) => p.id === player.id)
  const canAdd = compareList.length < 3

  const color = avatarColors[player.id % avatarColors.length]
  const initials = player.name.split(' ').map((n) => n[0]).join('').slice(0, 2)

  const roleBadgeClass = {
    Batsman: 'badge-batsman',
    Bowler: 'badge-bowler',
    'All-Rounder': 'badge-allrounder',
  }[player.role]

  function handleCompare(e) {
    e.stopPropagation()
    if (isInCompare) {
      dispatch(removeFromCompare(player.id))
    } else if (canAdd) {
      dispatch(addToCompare(player))
    }
  }

  return (
    <div
      onClick={() => navigate(`/players/${player.id}`)}
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 16px',
        cursor: 'pointer',
        transition: 'border-color 0.15s, transform 0.15s',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 700,
            color: '#fff',
            flexShrink: 0,
          }}>
            {initials}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{player.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
              <span className={`badge ${roleBadgeClass}`}>{player.role}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{player.country}</span>
            </div>
          </div>
        </div>
        <button
          onClick={handleCompare}
          title={isInCompare ? 'Remove from compare' : canAdd ? 'Add to compare' : 'Compare list full'}
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: isInCompare ? 'rgba(56,189,248,0.2)' : 'var(--bg-card)',
            border: `1px solid ${isInCompare ? 'var(--accent)' : 'var(--border)'}`,
            color: isInCompare ? 'var(--accent)' : 'var(--text-muted)',
            fontSize: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: !isInCompare && !canAdd ? 0.3 : 1,
          }}
        >
          {isInCompare ? '✓' : '+'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between' }}>
        {[
          { label: 'Matches', value: player.matches, color: 'var(--text-primary)' },
          { label: 'Runs', value: player.runs.toLocaleString(), color: '#38bdf8' },
          { label: 'Avg', value: player.avg.toFixed(1), color: '#a78bfa' },
          player.wickets > 0
            ? { label: 'Wkts', value: player.wickets, color: '#f472b6' }
            : { label: 'SR', value: player.sr.toFixed(0), color: '#34d399' },
        ].map(({ label, value, color: c }) => (
          <div key={label} style={{
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 8,
            padding: '7px 10px',
            textAlign: 'center',
            flex: 1,
          }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{label}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: c }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default memo(PlayerCard)
