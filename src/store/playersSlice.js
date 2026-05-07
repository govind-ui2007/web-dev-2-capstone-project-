import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { playersData } from '../data/players'

export const fetchPlayers = createAsyncThunk('players/fetchPlayers', async () => {
  await new Promise((res) => setTimeout(res, 600))
  return playersData
})

const playersSlice = createSlice({
  name: 'players',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
    search: '',
    roleFilter: 'All',
    countryFilter: 'All',
    sortBy: 'runs',
    currentPage: 1,
    itemsPerPage: 6,
  },
  reducers: {
    setSearch(state, action) {
      state.search = action.payload
      state.currentPage = 1
    },
    setRoleFilter(state, action) {
      state.roleFilter = action.payload
      state.currentPage = 1
    },
    setCountryFilter(state, action) {
      state.countryFilter = action.payload
      state.currentPage = 1
    },
    setSortBy(state, action) {
      state.sortBy = action.payload
      state.currentPage = 1
    },
    setPage(state, action) {
      state.currentPage = action.payload
    },
    clearFilters(state) {
      state.search = ''
      state.roleFilter = 'All'
      state.countryFilter = 'All'
      state.currentPage = 1
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlayers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPlayers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload
      })
      .addCase(fetchPlayers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const {
  setSearch,
  setRoleFilter,
  setCountryFilter,
  setSortBy,
  setPage,
  clearFilters,
} = playersSlice.actions

export const selectFilteredPlayers = (state) => {
  const { list, search, roleFilter, countryFilter, sortBy } = state.players
  return list
    .filter((p) => {
      const q = search.toLowerCase()
      return p.name.toLowerCase().includes(q) || p.country.toLowerCase().includes(q)
    })
    .filter((p) => roleFilter === 'All' || p.role === roleFilter)
    .filter((p) => countryFilter === 'All' || p.country === countryFilter)
    .sort((a, b) => b[sortBy] - a[sortBy])
}

export const selectPaginatedPlayers = (state) => {
  const filtered = selectFilteredPlayers(state)
  const { currentPage, itemsPerPage } = state.players
  const start = (currentPage - 1) * itemsPerPage
  return filtered.slice(start, start + itemsPerPage)
}

export const selectTotalPages = (state) => {
  const filtered = selectFilteredPlayers(state)
  return Math.ceil(filtered.length / state.players.itemsPerPage)
}

export default playersSlice.reducer
