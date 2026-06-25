import { configureStore } from '@reduxjs/toolkit'
import logReducer from './logSlice'
import alertReducer from './alertSlice'

export const store = configureStore({
  reducer: {
    logs: logReducer,
    alerts: alertReducer,
  },
})