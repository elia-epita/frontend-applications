import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.tsx'
import { movieApi } from '../constants/axios.ts'
import { movieApiRequests } from '../constants/requests.ts'
import Row from '../components/Row.tsx'
import Banner from '../components/Banner.tsx'

const HomePage = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await movieApi.get(movieApiRequests.fetchAllMovies, {
          headers: {
            Authorization: `Bearer ${JSON.parse(localStorage.getItem("user") as string)?.token}`,
          }
        })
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
      <Banner />
      {Object.entries(movies).map((movieInfo, index) => (
        <Row key={index} title={movieInfo[0]} movies={movieInfo[1]} isLarge={index === 0}/>
      ))}
    </div>
  )
}

export default HomePage
