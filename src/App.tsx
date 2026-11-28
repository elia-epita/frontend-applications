import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage.tsx'
import HomePage from './pages/HomePage.tsx'
import MovieDetailsPage from './pages/MovieDetailsPage.tsx'
import NotFound from './pages/NotFound.tsx'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/login' element={<LoginPage />} />
        <Route path='/home' element={<HomePage />} />
        <Route path='/movie/:movie_id' element={<MovieDetailsPage />} />
        <Route path='/*' element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
