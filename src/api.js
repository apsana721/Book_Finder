// Small wrapper for Open Library requests
export async function searchBooks({ q = '', page = 1, limit = 20, fields = '' } = {}) {
    const offset = (page - 1) * limit
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=${limit}&offset=${offset}${fields ? `&fields=${fields}` : ''}`
    const res = await fetch(url)
    if (!res.ok) throw new Error('Failed to fetch')
    const data = await res.json()
    return data
}


export function getCoverUrl(cover_i, size = 'M', isbn) {
    // prefer cover_i when available, otherwise try ISBN
    if (cover_i) return `https://covers.openlibrary.org/b/id/${cover_i}-${size}.jpg`
    if (isbn && isbn.length) return `https://covers.openlibrary.org/b/isbn/${isbn[0]}-${size}.jpg`
    // fallback placeholder
    return `/public/no-cover.png` // app will handle missing images
}