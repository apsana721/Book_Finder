import React from 'react'


export default function SearchBar({ value, onChange, onSubmit, placeholder = 'Search by title, author or ISBN...' }) {
    return (
        <form onSubmit={(e) => { e.preventDefault(); onSubmit() }} style={{ display: 'flex', gap: 8, width: '100%' }}>
            <input className="input" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
            <button className="btn" type="submit">Search</button>
        </form>
    )
}