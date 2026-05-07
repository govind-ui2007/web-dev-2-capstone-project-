import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setPage, selectTotalPages } from '../store/playersSlice'

function Pagination() {
  const dispatch = useDispatch()
  const currentPage = useSelector((s) => s.players.currentPage)
  const totalPages = useSelector(selectTotalPages)

  if (totalPages <= 1) return null

  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
      <button
        onClick={() => dispatch(setPage(currentPage - 1))}
        disabled={currentPage === 1}
        style={{
          padding: '6px 14px',
          background: 'none',
          border: '1px solid var(--border)',
          color: currentPage === 1 ? 'var(--text-muted)' : 'var(--text-primary)',
          borderRadius: 8,
          fontSize: 13,
          opacity: currentPage === 1 ? 0.4 : 1,
        }}
      >
        ← Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => dispatch(setPage(n))}
          style={{
            width: 34,
            height: 34,
            background: currentPage === n ? 'var(--accent)' : 'none',
            color: currentPage === n ? '#0f1117' : 'var(--text-primary)',
            border: `1px solid ${currentPage === n ? 'var(--accent)' : 'var(--border)'}`,
            borderRadius: 8,
            fontSize: 13,
            fontWeight: currentPage === n ? 700 : 400,
            transition: 'all 0.15s',
          }}
        >
          {n}
        </button>
      ))}

      <button
        onClick={() => dispatch(setPage(currentPage + 1))}
        disabled={currentPage === totalPages}
        style={{
          padding: '6px 14px',
          background: 'none',
          border: '1px solid var(--border)',
          color: currentPage === totalPages ? 'var(--text-muted)' : 'var(--text-primary)',
          borderRadius: 8,
          fontSize: 13,
          opacity: currentPage === totalPages ? 0.4 : 1,
        }}
      >
        Next →
      </button>
    </div>
  )
}

export default Pagination
