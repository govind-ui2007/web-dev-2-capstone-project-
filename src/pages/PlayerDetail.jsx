import React, { useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Chart, RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js'
import { playersData } from '../data/players'
import { addToCompare, removeFromCompare } from '../store/compareSlice'

Chart.register(RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip)

const avatarColors = ['#3b82f6','#8b5cf6','#ec4899','#10b981','#f59e0b','#ef4444']

function PlayerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const compareList = useSelector((s) => s.compare.players)
  const canvasRef = useRef(null)
  const chartRef = useRef(null)

  const player = playersData.find((p) => p.id === Number(id))
  const isInCompare = compareList.some((p) => p.id === player?.id)

  useEffect(() => {
    if (!player || !canvasRef.current) return
    if (chartRef.current) {
      chartRef.current.destroy()
      chartRef.current = null
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: 'radar',
      data: {
        labels: ['Matches', 'Batting Avg', 'Strike Rate', 'Centuries', 'Wickets'],
        datasets: [{
          label: player.name,
          data: [
            Math.min(player.matches / 2, 100),
            Math.min(player.avg, 100),
            Math.min(player.sr, 100),
            Math.min(player.hundreds * 3, 100),
            Math.min(player.wickets / 2, 100),
          ],
          backgroundColor: 'rgba(56,189,248,0.12)',
          borderColor: '#38bdf8',
          borderWidth: 2,
          pointBackgroundColor: '#38bdf8',
          pointRadius: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            ticks: { display: false },
            grid: { color: 'rgba(255,255,255,0.07)' },
            pointLabels: { color: '#94a3b8', font: { size: 11 } },
            suggestedMin: 0,
            suggestedMax: 100,
          },
        },
      },
    })

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
        chartRef.current = null
      }
    }
  }, [player])

  if (!player) {
    return (
      <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>
        <p>Player not found.</p>
        <button onClick={() => navigate('/players')} style={{ marginTop: 12, color: 'var(--accent)', background: 'none', fontSize: 14 }}>
          ← Back to Players
        </button>
      </div>
    )
  }

  const color = avatarColors[player.id % avatarColors.length]
  const initials = player.name.split(' ').map((n) => n[0]).join('').slice(0, 2)
  const roleBadgeClass = { Batsman: 'badge-batsman', Bowler: 'badge-bowler', 'All-Rounder': 'badge-allrounder' }[player.role]

  const stats = [
    { label: 'Matches', value: player.matches, color: 'var(--text-primary)' },
    { label: 'Runs', value: player.runs.toLocaleString(), color: '#38bdf8' },
    { label: 'Batting Avg', value: player.avg.toFixed(2), color: '#a78bfa' },
    { label: 'Strike Rate', value: player.sr.toFixed(1), color: '#fbbf24' },
    { label: 'Centuries', value: player.hundreds, color: '#34d399' },
    { label: 'Fifties', value: player.fifties, color: '#f472b6' },
    { label: 'High Score', value: player.highScore, color: '#fb923c' },
    { label: 'Wickets', value: player.wickets, color: '#f472b6' },
  ]

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        style={{ fontSize: 14, color: 'var(--text-secondary)', background: 'none', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 6 }}
      >
        ← Back
      </button>

      <div className="grid-2" style={{ alignItems: 'start', gap: 20 }}>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
              <div style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 700,
                color: '#fff',
              }}>
                {initials}
              </div>
              <div>
                <h1 style={{ fontSize: 22, fontWeight: 700 }}>{player.name}</h1>
                <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
                  <span className={`badge ${roleBadgeClass}`}>{player.role}</span>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{player.country}</span>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>b. {player.dob}</span>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{player.bio}</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 10,
          }}>
            {stats.map(({ label, value, color: c }) => (
              <div key={label} style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '12px 10px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: c }}>{value}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            <button
              onClick={() => isInCompare ? dispatch(removeFromCompare(player.id)) : dispatch(addToCompare(player))}
              style={{
                flex: 1,
                padding: '10px 0',
                background: isInCompare ? 'rgba(56,189,248,0.15)' : 'var(--accent)',
                color: isInCompare ? 'var(--accent)' : '#0f1117',
                border: isInCompare ? '1px solid var(--accent)' : 'none',
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              {isInCompare ? '✓ In Compare List' : '+ Add to Compare'}
            </button>
            <button
              onClick={() => navigate('/compare')}
              style={{
                padding: '10px 20px',
                background: 'none',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                borderRadius: 10,
                fontSize: 14,
              }}
            >
              Compare →
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Performance Radar</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Normalised across 5 key metrics</p>
          <div style={{ position: 'relative', height: 280 }}>
            <canvas ref={canvasRef} role="img" aria-label={`Radar chart of ${player.name}'s stats`} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayerDetail
