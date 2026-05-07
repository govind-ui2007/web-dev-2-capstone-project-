import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { playersData } from '../data/players'

function StatCard({ label, value, color, icon }) {
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '18px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
    }}>
      <div style={{
        width: 48,
        height: 48,
        borderRadius: 12,
        background: color + '22',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 700, color }}>{value}</div>
      </div>
    </div>
  )
}

function TopPlayerRow({ player, rank }) {
  const navigate = useNavigate()
  const avatarColors = ['#3b82f6','#8b5cf6','#ec4899','#10b981','#f59e0b','#ef4444']
  const color = avatarColors[player.id % avatarColors.length]
  const initials = player.name.split(' ').map((n) => n[0]).join('').slice(0, 2)

  return (
    <div
      onClick={() => navigate(`/players/${player.id}`)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 0',
        borderBottom: '1px solid var(--border)',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.75'}
      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
    >
      <span style={{ fontSize: 13, color: 'var(--text-muted)', width: 20, textAlign: 'center' }}>
        {rank}
      </span>
      <div style={{
        width: 34,
        height: 34,
        borderRadius: '50%',
        background: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        fontWeight: 700,
        color: '#fff',
        flexShrink: 0,
      }}>
        {initials}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{player.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{player.country}</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#38bdf8' }}>
          {player.runs.toLocaleString()}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>runs</div>
      </div>
    </div>
  )
}

function Home() {
  const navigate = useNavigate()
  const topRunScorers = useMemo(
    () => [...playersData].sort((a, b) => b.runs - a.runs).slice(0, 5),
    []
  )
  const topWicketTakers = useMemo(
    () => [...playersData].sort((a, b) => b.wickets - a.wickets).slice(0, 5),
    []
  )

  const totalRuns = useMemo(() => playersData.reduce((s, p) => s + p.runs, 0), [])
  const totalWickets = useMemo(() => playersData.reduce((s, p) => s + p.wickets, 0), [])
  const avgBattingAvg = useMemo(
    () => (playersData.filter(p => p.avg > 0).reduce((s, p) => s + p.avg, 0) / playersData.length).toFixed(1),
    []
  )

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">🏏 Cricket Stats Explorer</h1>
        <p className="page-subtitle">Explore ODI player statistics, charts and head-to-head comparisons</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total Players" value={playersData.length} color="#38bdf8" icon="👤" />
        <StatCard label="Combined Runs" value={totalRuns.toLocaleString()} color="#a78bfa" icon="🏏" />
        <StatCard label="Combined Wickets" value={totalWickets} color="#f472b6" icon="🎯" />
        <StatCard label="Avg Batting Avg" value={avgBattingAvg} color="#34d399" icon="📊" />
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Top Run Scorers</h3>
          {topRunScorers.map((p, i) => (
            <TopPlayerRow key={p.id} player={p} rank={i + 1} />
          ))}
          <button
            onClick={() => navigate('/players')}
            style={{
              marginTop: 14,
              fontSize: 13,
              color: 'var(--accent)',
              background: 'none',
              padding: 0,
            }}
          >
            View all players →
          </button>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Top Wicket Takers</h3>
          {topWicketTakers.map((p, i) => (
            <div
              key={p.id}
              onClick={() => navigate(`/players/${p.id}`)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 0',
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.75'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              <span style={{ fontSize: 13, color: 'var(--text-muted)', width: 20, textAlign: 'center' }}>
                {i + 1}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.country}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#f472b6' }}>{p.wickets}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>wickets</div>
              </div>
            </div>
          ))}
          <button
            onClick={() => navigate('/charts')}
            style={{ marginTop: 14, fontSize: 13, color: 'var(--accent)', background: 'none', padding: 0 }}
          >
            View charts →
          </button>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Compare Players</h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Select up to 3 players from the Players page and compare them side by side.
          </p>
        </div>
        <button
          onClick={() => navigate('/compare')}
          style={{
            background: 'var(--accent)',
            color: '#0f1117',
            padding: '10px 22px',
            borderRadius: 10,
            fontWeight: 600,
            fontSize: 14,
            flexShrink: 0,
          }}
        >
          Go to Compare →
        </button>
      </div>
    </div>
  )
}

export default Home
