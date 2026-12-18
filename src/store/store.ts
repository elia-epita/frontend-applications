import { configureStore } from "@reduxjs/toolkit";
import { movieSlice } from "../features/movieSlice.ts";

export const store = configureStore({
  reducer: {
    movies: movieSlice.reducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
