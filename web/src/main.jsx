import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import Detail from './components/Detail'
import Watchlist from './components/Watchlist'
import Footer from './components/Footer'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/:type/:id" element={<Detail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>,
)