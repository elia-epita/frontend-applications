import { useContext } from "react"
import { AppStateContext } from "../context/AppStateProvider.tsx"

export const useAppStateContext = () => {
  return useContext(AppStateContext)
}