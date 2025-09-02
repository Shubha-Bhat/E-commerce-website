// src/redux/CartSlice.jsx
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],           // each item: { id, name, price, image, qty }
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
      state.totalQuantity = state.items.reduce((s, it) => s + it.qty, 0);
      state.totalAmount = state.items.reduce((s, it) => s + it.price * it.qty, 0);
    },
    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
      state.totalQuantity = state.items.reduce((s, it) => s + it.qty, 0);
      state.totalAmount = state.items.reduce((s, it) => s + it.price * it.qty, 0);
    },
    changeQty(state, action) {
      const { id, qty } = action.payload;
      const it = state.items.find((i) => i.id === id);
      if (it) it.qty = Math.max(1, qty);
      state.totalQuantity = state.items.reduce((s, it) => s + it.qty, 0);
      state.totalAmount = state.items.reduce((s, it) => s + it.price * it.qty, 0);
    },
    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const { addToCart, removeFromCart, changeQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
