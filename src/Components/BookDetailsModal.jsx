import React from 'react'
import { getCoverUrl } from '../api'


export default function BookDetailsModal({ book, onClose, onToggleFav, isFav }) {
    if (!book) return null
    const img = getCoverUrl(book.cover_i, 'L', book.isbn)


    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>{book.title}</h3>
                    <div>
                        <button className="btn-ghost" onClick={() => onToggleFav(book)}>{isFav ? '★ Saved' : 'Save'}</button>
                        <button className="btn" onClick={onClose} style={{ marginLeft: 8 }}>Close</button>
                    </div>
                </div>


                <div className="row" style={{ marginTop: 12 }}>
                    <img className="cover" src={img} alt={book.title} onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/200x300?text=No+Cover' }} />
                    <div style={{ flex: 1 }}>
                        <p style={{ color: 'var(--muted)' }}>{book.subtitle}</p>
                        <p><strong>Authors:</strong> {book.author_name ? book.author_name.join(', ') : 'Unknown'}</p>
                        <p><strong>First published:</strong> {book.first_publish_year || '—'}</p>
                        <p><strong>Publishers:</strong> {book.publisher ? book.publisher.slice(0, 5).join(', ') : '—'}</p>
                        <p><strong>ISBNs:</strong> {book.isbn ? book.isbn.slice(0, 6).join(', ') : '—'}</p>
                        {book.subject && <p><strong>Subjects:</strong> {book.subject.slice(0, 8).join(', ')}</p>}
                        <p style={{ color: 'var(--muted)' }}><em>Open Library key: {book.key}</em></p>
                    </div>
                </div>
            </div>
        </div>
    )
}