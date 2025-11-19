import React from 'react'


export default function Pagination({ page, totalPages, onChange }) {
    if (totalPages <= 1) return null
    return (
        <div className="pager">
            <button className="btn-ghost" onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1}>Prev</button>
            <div style={{ alignSelf: 'center', color: 'var(--muted)' }}>Page {page} / {totalPages}</div>
            <button className="btn-ghost" onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}>Next</button>
        </div>
    )
}