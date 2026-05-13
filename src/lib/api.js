import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const http = axios.create({ baseURL: BASE })

// Attach JWT to every request
http.interceptors.request.use(cfg => {
  const token = localStorage.getItem('snipvault_token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

// Auto-logout on 401
http.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('snipvault_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const register = (data) => http.post('/auth/register', data).then(r => r.data)
// IMPORTANT: login expects application/x-www-form-urlencoded in FastAPI by default if it uses OAuth2PasswordRequestForm
// Wait, the prompt says `export const login = (data) => http.post('/auth/login', data)` - I will send JSON if that's what's written, but typically FastAPI auth expects form data. I will use the prompt's exact implementation:
export const login    = (data) => http.post('/auth/login', data).then(r => r.data)

// Snippets
export const getSnippets    = (params) => http.get('/snippets', { params }).then(r => r.data)
export const getSnippet     = (id)     => http.get(`/snippets/${id}`).then(r => r.data)
export const createSnippet  = (data)   => http.post('/snippets', data).then(r => r.data)
export const updateSnippet  = (id, data) => http.put(`/snippets/${id}`, data).then(r => r.data)
export const deleteSnippet  = (id)     => http.delete(`/snippets/${id}`).then(r => r.data)

// Search
export const keywordSearch  = (q, language) => http.get('/search', { params: { q, language } }).then(r => r.data)
export const semanticSearch = (q)           => http.get('/search/semantic', { params: { q } }).then(r => r.data)

// Bookmarks
export const getBookmarks   = ()   => http.get('/bookmarks').then(r => r.data)
export const toggleBookmark = (id) => http.post(`/bookmarks/${id}`).then(r => r.data)

// Recommendations
export const getRecommendations = ()   => http.get('/recommendations').then(r => r.data)
export const getRelated         = (id) => http.get(`/snippets/${id}/related`).then(r => r.data)
