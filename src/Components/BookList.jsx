import React from 'react'
import BookCard from './BookCard'


export default function BookList({ books, onOpen, onToggleFav, favorites }) {
    if (!books || books.length === 0) return <div style={{ color: '#94a3b8' }}>No results found — try a different search.</div>
    return (
        <div className="grid">
            {books.map(b => (
                <BookCard key={`${b.key}`} book={b} onOpen={onOpen} onToggleFav={onToggleFav} isFav={favorites.some(f => f.key === b.key)} />
            ))}
        </div>
    )
}