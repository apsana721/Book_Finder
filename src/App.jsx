import React, { useEffect, useState } from 'react'
import SearchBar from './Components/SearchBar.jsx'
import BookList from './Components/BookList.jsx'
import BookDetailsModal from './Components/BookDetailsModal.jsx'
import Pagination from './Components/Pagination.jsx'
import useDebounce from './utils/useDebounce'
import { searchBooks } from './api'
import '../src/style.css'

const PAGE_LIMIT = 20


export default function App() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 500)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selected, setSelected] = useState(null)
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bf:favs') || '[]') } catch (e) { return [] }
  })


  useEffect(() => {
    setPage(1)
    if (debounced && debounced.trim().length > 0) fetchResults(1, debounced)
    else { setResults([]); setTotalPages(0); setError(null) }
  }, [debounced])


  useEffect(() => { // fetch when page changes (but only if query present)
    if (debounced && debounced.trim().length > 0) fetchResults(page, debounced)
  }, [page])


  async function fetchResults(p = 1, q = debounced) {
    setLoading(true); setError(null)
    try {
      const data = await searchBooks({ q, page: p, limit: PAGE_LIMIT })
      setResults(data.docs || [])
      setTotalPages(Math.ceil((data.numFound || 0) / PAGE_LIMIT))
    } catch (e) { setError(e.message) }
    setLoading(false)
  }


  function handleSearchSubmit() {
    if (!query || query.trim().length === 0) return
    setPage(1)
    // debounce effect will fetch
  }


  function toggleFav(book) {
    setFavorites(prev => {
      const exists = prev.find(p => p.key === book.key)
      let next
      if (exists) next = prev.filter(p => p.key !== book.key)
      else next = [book, ...prev]
      localStorage.setItem('bf:favs', JSON.stringify(next))
      return next
    })
  }
  return (
    <div className="app">
      <div className="header">
        <div>
          <div className="title">Book Finder</div>
          <div className="results-info">Search books quickly using the Open Library API</div>
        </div>
        <div style={{ marginLeft: 'auto' }} className="controls">
          <div style={{ color: 'var(--muted)' }}>Saved: <span className="favorite">{favorites.length}</span></div>
        </div>
      </div>


      <div className="search-row">
        <SearchBar value={query} onChange={setQuery} onSubmit={handleSearchSubmit} />
      </div>


      <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="results-info">{loading ? 'Searching...' : error ? `Error: ${error}` : results.length ? `Showing ${results.length} results — page ${page}` : 'No results yet'}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-ghost" onClick={() => { setQuery(''); setResults([]); setTotalPages(0); setPage(1) }}>Clear</button>
          <button className="btn" onClick={() => { setResults(favorites); setTotalPages(1); setPage(1) }}>Show Favorites</button>
        </div>
      </div>


      <div style={{ marginTop: 12 }}>
        <BookList books={results} onOpen={(b) => setSelected(b)} onToggleFav={toggleFav} favorites={favorites} />
      </div>


      <div className="footer">
        <div style={{ color: 'var(--muted)' }}>Open Library results are subject to availability & licensing.</div>
        <Pagination page={page} totalPages={totalPages} onChange={(p) => setPage(p)} />
      </div>


      {selected && <BookDetailsModal book={selected} onClose={() => setSelected(null)} onToggleFav={toggleFav} isFav={favorites.some(f => f.key === selected.key)} />}


    </div>
  )
}