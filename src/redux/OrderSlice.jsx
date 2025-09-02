// src/redux/OrdersSlice.js
import { createSlice } from "@reduxjs/toolkit";

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    allOrders: [], // list of all orders
  },
  reducers: {
    addOrder: (state, action) => {
      state.allOrders.push({
        id: Date.now(),
        ...action.payload,
        status: "Pending"
      });
    },
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const order = state.allOrders.find(o => o.id === id);
      if (order) order.status = status;
    },
    clearAllOrders: (state) => {
      state.allOrders = [];
    }
  }
});

export const { addOrder, updateOrderStatus, clearAllOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
