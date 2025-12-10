import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  cartItems: [],
  totalItems: 0,
  totalPrice: 0,
};

export const cartSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {

    addToCart: (state, action) => {
      const item = action.payload;
      const exists = state.cartItems.find(i => i._id === item._id);

      if (exists) {
        state.cartItems = state.cartItems.map(i => {
          if (i._id === item._id) {
            return {
              ...i,
              quantity: item.quantity,
              qltyprice: item.qltyprice,
            };
          }
          return i;
        });
      } else {
        state.cartItems.push(item);
      }

      updateTotals(state); 
    },

    increaseQuantity: (state, action) => {
      const id = action.payload
      state.cartItems = state.cartItems.map(i => {
        if (i._id === id) {
          return {
            ...i,
            quantity: i.quantity + 1,
            qltyprice: (i.quantity+1)*i.price,
          };
        }
        return i;
      });
      updateTotals(state);
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload
      state.cartItems = state.cartItems.map(i => {
        if (i._id === id) {
          if (i.quantity - 1 === 0) {
            return i
          }
          else {
            return {
              ...i,
              quantity: i.quantity - 1,
              qltyprice: (i.quantity-1)*i.price,
            };
          }
        }
        return i;
      });
      updateTotals(state);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(i => i._id !== action.payload);
      updateTotals(state);
    },

    clearCart: (state) => {
      state.cartItems = [];
      state.totalItems = 0;
      state.totalPrice = 0;
    },
  },
});

const updateTotals = (state) => {
  state.totalItems = state.cartItems.reduce((sum, i) => sum + i.quantity, 0);
  state.totalPrice = state.cartItems.reduce((sum, i) => sum + i.quantity * i.price, 0);
};

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer