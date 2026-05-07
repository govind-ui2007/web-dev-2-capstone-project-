import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPlayers, selectFilteredPlayers, selectPaginatedPlayers } from '../store/playersSlice'
import PlayerCard from '../components/PlayerCard'
import FilterBar from '../components/FilterBar'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'

function Players() {
  const dispatch = useDispatch()
  const { status, error } = useSelector((s) => s.players)
  const filtered = useSelector(selectFilteredPlayers)
  const paginated = useSelector(selectPaginatedPlayers)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPlayers())
    }
  }, [status, dispatch])

  if (status === 'loading') return <Loader />

  if (status === 'failed') {
    return (
      <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
        <p>Failed to load players: {error}</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="page-title">Players</h1>
      <p className="page-subtitle">
        Browse and filter {filtered.length} ODI cricket players
      </p>

      <FilterBar />

      {paginated.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: 60,
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          color: 'var(--text-muted)',
        }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
          <p>No players match your search</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: 14,
          marginBottom: 8,
        }}>
          {paginated.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      )}

      <Pagination />
    </div>
  )
}

export default Players
