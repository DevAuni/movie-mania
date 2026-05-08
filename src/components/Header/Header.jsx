import { NavLink } from "react-router-dom"
import AllMovies from "../AllMovies/AllMovies"
import React, { useState, useEffect } from 'react'
import { fetchTrendingMovies } from '../../services/searchHistory'
import Search from '../AllMovies/Search'
import TrendingMovies from '../AllMovies/TrendingMovies'
import { useSearchContext } from "../../context/SearchContext"

export const Header = () => {
    const [trendingMovies, setTrendingMovies] = useState([]);
    const { searchItem } = useSearchContext();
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
    }, [searchItem])
    return (
        <header>
            <img src="/hero.png" alt="Hero Banner" />
            <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without Any Hassle</h1>
            <Search />
            <TrendingMovies trendingMovies={trendingMovies} />
        </header>
    )
}
