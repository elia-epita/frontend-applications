import { createContext, Dispatch, ReactNode, useReducer } from "react";
import { AppState, AppStateAction, AppStateReducer } from "./AppStateReducer.tsx";

export interface AppStateContextValue {
  appState: AppState;
  dispatch: Dispatch<AppStateAction>;
}

const INITIAL_STATE: AppState = {
  isAuthenticated: localStorage.getItem('user') ? true : false,
  user: JSON.parse(localStorage.getItem('user') as string)
}

export const AppStateContext = createContext<AppStateContextValue>(
  INITIAL_STATE as unknown as AppStateContextValue
)

export const AppStateProvider = ({children}: {children: ReactNode}) => {
  const [state, dispatch] = useReducer(AppStateReducer, INITIAL_STATE)

  return (
    <AppStateContext.Provider value={{appState: state, dispatch}}>
      {children}
    </AppStateContext.Provider>
  )
}