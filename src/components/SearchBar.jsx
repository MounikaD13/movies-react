import React from 'react'

export default function SearchBar({searchTerm, setSearchTerm}) {
  return (
    <input type="text" 
      placeholder='Search for a movie...' 
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)} 
      className="search-input"
    />
  )
}
