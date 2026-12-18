import axios from "axios";
import { MoviesByCategory } from "../types/index.ts";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { movieApiRequests } from "../constants/requests.ts";
import { movieApi } from "../constants/axios.ts";
import { RootState } from "../store/store.ts";

interface MoviesResponse {
  movies: MoviesByCategory;
}

interface MovieState {
  movies: MoviesByCategory;
  status: "idle" | "loading" | "success" | "failed";
  error: string | null | undefined;
}

const initialState: MovieState = {
  movies: {
    "Top Rated": [],
    Trending: [],
    Horror: [],
    Romance: [],
    Comedy: [],
    "Netflix Originals": [],
    Documentaries: [],
  },
  status: "idle",
  error: null,
};

export const getMovies = createAsyncThunk("movies/fetchMovies", async () => {
  try {
    const response = await movieApi.get<MoviesResponse>(
      movieApiRequests.fetchAllMovies,
      {
        headers: {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem("user") as string).token}`,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
});

export const movieSlice = createSlice({
  // the name of the slice will also be also be used as the action type string
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMovies.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(getMovies.fulfilled, (state, action) => {
        state.movies = (action.payload as MoviesResponse).movies;
        state.status = "success";
      })
      .addCase(getMovies.rejected, (state, action) => {
        state.error = action.error.message;
        state.status = "failed";
      });
  },
});

export const selectAllMovies = (state: RootState) => state.movies.movies;
export const getMoviesStatus = (state: RootState) => state.movies.status;
export const getMoviesError = (state: RootState) => state.movies.error;
