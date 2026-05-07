import { configureStore } from '@reduxjs/toolkit'
import playersReducer from './playersSlice'
import themeReducer from './themeSlice'
import compareReducer from './compareSlice'

export const store = configureStore({
  reducer: {
    players: playersReducer,
    theme: themeReducer,
    compare: compareReducer,
  },
})
