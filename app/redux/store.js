import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cart1/cartSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
})