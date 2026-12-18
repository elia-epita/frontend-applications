import { createContext, Dispatch, ReactNode, useReducer } from "react";
import { AppState, AppStateAction, AppStateReducer } from "./AppStateReducer.tsx";

export interface AppStateContextValue {
  appState: AppState;
  dispatch: Dispatch<AppStateAction>;
}

const INITIAL_STATE: AppState = {
  isAuthenticated: localStorage.getItem('user') ? true : false,
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string) : null
}

export const AppStateContext = createContext<AppStateContextValue>(
  INITIAL_STATE as unknown as AppStateContextValue
)

export const AppStateProvider = ({children}: {children: ReactNode}) => {
  const [state, dispatch] = useReducer(AppStateReducer, INITIAL_STATE)

  console.log("AppStateProvider children ", children)
  console.log("AppStateProvider state ", state)
  console.log("AppStateProvider dispatch ", dispatch)
  return (
    <AppStateContext.Provider value={{appState: state, dispatch}}>
      {children}
    </AppStateContext.Provider>
  )
}