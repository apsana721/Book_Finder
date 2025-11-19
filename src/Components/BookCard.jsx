import React from 'react'
import { getCoverUrl } from '../api'


export default function BookCard({ book, onOpen, onToggleFav, isFav }) {
    const img = getCoverUrl(book.cover_i, 'M', book.isbn)
    const authors = book.author_name ? book.author_name.join(', ') : 'Unknown author'
    const year = book.first_publish_year || '—'


    return (
        <div className="card">
            <img className="cover" src={img} alt={book.title} onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150x220?text=No+Cover' }} />
            <div className="card-body">
                <div className="book-title">{book.title}</div>
                <div className="book-sub">{authors}</div>
                <div className="book-sub">First published: {year}</div>
                <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                    <button className="btn-ghost" onClick={() => onOpen(book)}>Details</button>
                    <button className="btn" onClick={() => onToggleFav(book)}>{isFav ? '★ Saved' : 'Save'}</button>
                </div>
            </div>
        </div>
    )
}