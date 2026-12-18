import { User } from "../types/index.ts";

export interface AppState {
  isAuthenticated: boolean;
  user: User | null
}

export type AppStateAction =
  | { type: "Login"; payload: User }
  | { type: "Logout"; }

export const AppStateReducer = (state: AppState, action: AppStateAction): AppState => {
  console.log("AppStateReducer called")
  switch (action.type) {
    case "Login":
      console.log(action.payload)
      localStorage.setItem(
        'user',
        JSON.stringify({ ...action.payload, isAuthenticated: true })
      );

      return {
        ...state,
        isAuthenticated: true,
        user: action.payload
      }
    case "Logout":
      localStorage.removeItem('user');
      return {
        isAuthenticated: false,
        user: null
      }

    default:
      return state
  }
}