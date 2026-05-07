import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  setSearch,
  setRoleFilter,
  setCountryFilter,
  setSortBy,
  clearFilters,
} from '../store/playersSlice'
import { useDebounce } from '../hooks/useDebounce'
import { countries, roles } from '../data/players'

function FilterBar() {
  const dispatch = useDispatch()
  const { search, roleFilter, countryFilter, sortBy } = useSelector((s) => s.players)

  const hasFilters = search || roleFilter !== 'All' || countryFilter !== 'All'

  function handleSearch(e) {
    dispatch(setSearch(e.target.value))
  }

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto auto auto',
        gap: 10,
        marginBottom: 10,
      }}>
        <input
          value={search}
          onChange={handleSearch}
          placeholder="🔍  Search by name or country..."
          style={{ width: '100%' }}
        />
        <select value={roleFilter} onChange={(e) => dispatch(setRoleFilter(e.target.value))}>
          <option value="All">All Roles</option>
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={countryFilter} onChange={(e) => dispatch(setCountryFilter(e.target.value))}>
          <option value="All">All Countries</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
          <option value="runs">Sort: Runs</option>
          <option value="avg">Sort: Average</option>
          <option value="sr">Sort: Strike Rate</option>
          <option value="wickets">Sort: Wickets</option>
          <option value="matches">Sort: Matches</option>
          <option value="hundreds">Sort: Centuries</option>
        </select>
      </div>

      {hasFilters && (
        <button
          onClick={() => dispatch(clearFilters())}
          style={{
            fontSize: 12,
            color: 'var(--accent)',
            background: 'rgba(56,189,248,0.1)',
            border: '1px solid rgba(56,189,248,0.3)',
            borderRadius: 20,
            padding: '3px 12px',
          }}
        >
          Clear filters ×
        </button>
      )}
    </div>
  )
}

export default FilterBar
