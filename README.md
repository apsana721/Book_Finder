# Book Finder


A simple React app that searches the Open Library Search API and shows book results with cover images, filters, pagination, favorites, and details modal.


## Features
- Search by title (also supports author/ISBN keywords)
- Debounced input
- Filters: first publish year range, subject (keyword), sort by relevance or year
- Pagination
- Favorites saved to localStorage
- Book details modal with cover, subjects, publishers, ISBNs


## Run locally
1. `npm install`
2. `npm run dev`
3. Open `http://localhost:5173` (Vite default)


API used: Open Library Search API: `https://openlibrary.org/search.json?title={bookTitle}` and related cover URLs from covers.openlibrary.org


---