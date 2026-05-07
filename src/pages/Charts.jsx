import React, { useEffect, useRef } from 'react'
import {
  Chart, BarController, DoughnutController, ScatterController,
  CategoryScale, LinearScale, ArcElement, BarElement, PointElement,
  Tooltip, Legend,
} from 'chart.js'
import { playersData } from '../data/players'

Chart.register(
  BarController, DoughnutController, ScatterController,
  CategoryScale, LinearScale, ArcElement, BarElement, PointElement,
  Tooltip, Legend
)

function useChart(ref, config) {
  useEffect(() => {
    if (!ref.current) return
    const instance = new Chart(ref.current, config)
    return () => instance.destroy()
  }, [])
}

function Charts() {
  const barRef = useRef(null)
  const donutRef = useRef(null)
  const scatterRef = useRef(null)
  const avgRef = useRef(null)

  const topRunScorers = [...playersData].sort((a, b) => b.runs - a.runs).slice(0, 8)
  const topWicketTakers = [...playersData].filter(p => p.wickets > 0).sort((a, b) => b.wickets - a.wickets).slice(0, 6)
  const batters = playersData.filter(p => p.role !== 'Bowler' && p.avg > 10)

  const barColors = ['#38bdf8','#a78bfa','#f472b6','#34d399','#fbbf24','#fb923c','#60a5fa','#e879f9']

  useChart(barRef, {
    type: 'bar',
    data: {
      labels: topRunScorers.map(p => p.name.split(' ').pop()),
      datasets: [{
        label: 'ODI Runs',
        data: topRunScorers.map(p => p.runs),
        backgroundColor: topRunScorers.map((_, i) => barColors[i % barColors.length]),
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#94a3b8', font: { size: 11 } }, grid: { display: false } },
        y: { ticks: { color: '#94a3b8', font: { size: 11 }, callback: v => v.toLocaleString() }, grid: { color: 'rgba(255,255,255,0.05)' } },
      },
    },
  })

  useChart(donutRef, {
    type: 'doughnut',
    data: {
      labels: ['Batsman', 'Bowler', 'All-Rounder'],
      datasets: [{
        data: [
          playersData.filter(p => p.role === 'Batsman').length,
          playersData.filter(p => p.role === 'Bowler').length,
          playersData.filter(p => p.role === 'All-Rounder').length,
        ],
        backgroundColor: ['rgba(56,189,248,0.8)', 'rgba(244,114,182,0.8)', 'rgba(167,139,250,0.8)'],
        borderWidth: 0,
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: '#94a3b8', padding: 16, font: { size: 12 } },
        },
      },
    },
  })

  useChart(scatterRef, {
    type: 'scatter',
    data: {
      datasets: [{
        label: 'Players',
        data: batters.map(p => ({ x: p.avg, y: p.sr })),
        backgroundColor: 'rgba(56,189,248,0.7)',
        pointRadius: 6,
        pointHoverRadius: 9,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const p = batters[ctx.dataIndex]
              return `${p.name}: avg ${ctx.parsed.x.toFixed(1)}, sr ${ctx.parsed.y.toFixed(1)}`
            },
          },
        },
      },
      scales: {
        x: { title: { display: true, text: 'Batting Average', color: '#94a3b8', font: { size: 11 } }, ticks: { color: '#94a3b8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { title: { display: true, text: 'Strike Rate', color: '#94a3b8', font: { size: 11 } }, ticks: { color: '#94a3b8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
      },
    },
  })

  useChart(avgRef, {
    type: 'bar',
    data: {
      labels: topWicketTakers.map(p => p.name.split(' ').pop()),
      datasets: [{
        label: 'Wickets',
        data: topWicketTakers.map(p => p.wickets),
        backgroundColor: topWicketTakers.map((_, i) => barColors[i % barColors.length]),
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#94a3b8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { ticks: { color: '#94a3b8', font: { size: 11 } }, grid: { display: false } },
      },
    },
  })

  return (
    <div>
      <h1 className="page-title">Charts</h1>
      <p className="page-subtitle">Visual breakdown of player statistics</p>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Top Run Scorers</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>ODI career runs (top 8)</p>
          <div style={{ position: 'relative', height: 220 }}>
            <canvas ref={barRef} role="img" aria-label="Bar chart of top ODI run scorers" />
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Players by Role</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Distribution of {playersData.length} players</p>
          <div style={{ position: 'relative', height: 220 }}>
            <canvas ref={donutRef} role="img" aria-label="Doughnut chart of players by role" />
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Batting Avg vs Strike Rate</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Batsmen and All-Rounders scatter</p>
          <div style={{ position: 'relative', height: 240 }}>
            <canvas ref={scatterRef} role="img" aria-label="Scatter chart of batting average vs strike rate" />
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Top Wicket Takers</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>ODI career wickets (top 6)</p>
          <div style={{ position: 'relative', height: 240 }}>
            <canvas ref={avgRef} role="img" aria-label="Horizontal bar chart of top wicket takers" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Charts
