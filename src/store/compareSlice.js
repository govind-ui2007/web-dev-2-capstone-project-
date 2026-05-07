import { createSlice } from '@reduxjs/toolkit'

const compareSlice = createSlice({
  name: 'compare',
  initialState: {
    players: [],
  },
  reducers: {
    addToCompare(state, action) {
      if (state.players.length < 3 && !state.players.find((p) => p.id === action.payload.id)) {
        state.players.push(action.payload)
      }
    },
    removeFromCompare(state, action) {
      state.players = state.players.filter((p) => p.id !== action.payload)
    },
    clearCompare(state) {
      state.players = []
    },
  },
})

export const { addToCompare, removeFromCompare, clearCompare } = compareSlice.actions
export default compareSlice.reducer
