import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  booking: [],
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    addBooking: (state, action) => {
      state.booking = [...state.booking, action.payload];
    },
    deleteBooking: (state, action) => {
      state.booking = state.booking.filter((i) => i.id !== action.payload);
    },
  },
});

export const { addBooking, deleteBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
