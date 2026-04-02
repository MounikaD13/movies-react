import React, { useState, useEffect } from 'react'
import SearchBar from './SearchBar'
import CategoryFilter from './CategoryFilter'
import moviesData from '../data.json'

export default function MovieList() {
  const [movies, setMovies] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [filteredMovies, setFilteredMovies] = useState([])

  useEffect(() => {
    setMovies(moviesData)
    setFilteredMovies(moviesData)
  }, [])

  useEffect(() => {
    const newFiltered = movies.filter((i) => {
      const matchMovieName = i.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchSelectedCategory = selectedCategory ? i.category === selectedCategory : true
      return matchMovieName && matchSelectedCategory
    })
    setFilteredMovies(newFiltered)
  }, [selectedCategory, searchTerm, movies])

  const categories = [...new Set(movies.map((m) => m.category))]

  return (
    <div>
      <h1 className="app-title">Movies Search App</h1>
      <div className="controls-container">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>
      <div className="movies-grid">
        {filteredMovies.length === 0 ? (
          <div className="no-results">No movies found</div>
        ) : (
          filteredMovies.map((i) => (
            <div key={i.id} className="movie-card">
              <h3 className="movie-title">{i.name}</h3>
              <div className="movie-meta">
                <span className="movie-category">{i.category}</span>
                <span className="movie-year">{i.year}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
