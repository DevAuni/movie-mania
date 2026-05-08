import React, { useEffect, useState } from 'react'
import Search from './components/AllMovies/Search'
import MovieList from './components/AllMovies/MovieList'
import { fetchTrendingMovies } from './services/searchHistory'
import TrendingMovies from './components/AllMovies/TrendingMovies'
import { FavouriteProvider } from './context/FavouriteContext'
import { Header } from './components/Header/Header'

const App = () => {
  const [searchItem, setSearchItem] = useState('');
  const [trendingMovies, setTrendingMovies] = useState([]);

  useEffect(() => {
    const getTrendingMovies = async () => {
      try {
        const trendingMovies = await fetchTrendingMovies();
        if (trendingMovies && trendingMovies.length > 0) {
          setTrendingMovies(trendingMovies);
        }
      }
      catch (error) {
        console.error("Error in getting trending movies:", error)
      }
    }
    getTrendingMovies();
  }, [])

  return (
    <FavouriteProvider>
      <main>
        <div className='pattern' />
        <div className='wrapper'>
          <Header/>
          <Search searchItem={searchItem} setSearchItem={setSearchItem} />
          <TrendingMovies trendingMovies={trendingMovies} />
          <MovieList searchItem={searchItem} />
        </div>
      </main>
    </FavouriteProvider>
  )
}

export default App