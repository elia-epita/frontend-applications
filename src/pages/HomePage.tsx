import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.tsx'
import { movieApi } from '../constants/axios.ts'
import { movieApiRequests } from '../constants/requests.ts'

const HomePage = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await movieApi.get(movieApiRequests.fetchAllMovies)
        setMovies(response.data.movies)
        console.log(response.data.movies)
        console.log(Object.keys(response.data.movies))
        console.log(Object.entries(response.data.movies))
      } catch(error) {
        console.log(error)
      }
    }
    fetchData();
  }, [])

  return (
    <div className='page' style={{ backgroundColor: '#111', overflow: 'hidden' }}>
      <Navbar />
    </div>
  )
}

export default HomePage
