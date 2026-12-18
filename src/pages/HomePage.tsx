import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.tsx'
import { movieApi } from '../constants/axios.ts'
import { movieApiRequests } from '../constants/requests.ts'
import Row from '../components/Row.tsx'
import Banner from '../components/Banner.tsx'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch } from '../store/store.ts'
import { getMovies, getMoviesError, getMoviesStatus, selectAllMovies } from '../features/movieSlice.ts'

const HomePage = () => {
  const dispatch = useDispatch<AppDispatch>()

  const movies = useSelector(selectAllMovies)
  const status = useSelector(getMoviesStatus)
  const error = useSelector(getMoviesError)

  useEffect(() => {
    if (status === "idle") {
      dispatch(getMovies())
    }
    console.log(status)
    console.log(movies)
  }, [status, dispatch])

  return (
    <div className='page' style={{ backgroundColor: '#111', overflow: 'hidden' }}>
      <Navbar />
      <Banner />
      {Object.entries(movies).map((movieInfo, index) => (
        <Row key={index} title={movieInfo[0]} movies={movieInfo[1]} isLarge={index === 0} />
      ))}
    </div>
  )
}

export default HomePage
