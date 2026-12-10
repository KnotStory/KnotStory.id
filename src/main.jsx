import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { UIProvider } from './context/UIContext'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { initDB } from './lib/db'
import './styles/index.css'

initDB() // load (or seed) the local demo database before first render

// BASE_URL comes from vite.config.js `base`, so routing works under a repo subpath.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <UIProvider><AuthProvider><CartProvider><App /></CartProvider></AuthProvider></UIProvider>
    </BrowserRouter>
  </React.StrictMode>
)
