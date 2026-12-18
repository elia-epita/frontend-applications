import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage.tsx'
import HomePage from './pages/HomePage.tsx'
import MovieDetailsPage from './pages/MovieDetailsPage.tsx'
import NotFound from './pages/NotFound.tsx'
import PublicRoute from './routes/PublicRoute.tsx'
import PrivateRoute from './routes/PrivateRoute.tsx'

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path='/login' element={<LoginPage />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path='/home' element={<HomePage />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path='/movie/:movie_id' element={<MovieDetailsPage />} />
        </Route>
        <Route path='/*' element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
