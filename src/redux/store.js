import { configureStore } from "@reduxjs/toolkit";
import bookingSlice from "./feature/bookingSlice";

const store = configureStore({
  reducer: {
    booking: bookingSlice,
  },
});

export default store;
