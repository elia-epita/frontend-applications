import React from 'react'
import { useAppStateContext } from '../hooks/useAppStateContext.tsx'
import { Outlet, Navigate } from 'react-router-dom'

const PublicRoute = () => {
  const {appState} = useAppStateContext()
  
  return !appState.isAuthenticated && !appState.user ? (
    <Outlet />
  ) : (
    <Navigate to='/home' />
  )
}

export default PublicRoute
