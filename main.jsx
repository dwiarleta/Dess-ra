// StrictMode: mode pengembangan React yang membantu mendeteksi masalah di kode
import { StrictMode } from 'react'

// createRoot: cara modern React 18 untuk me-render aplikasi ke dalam elemen HTML
import { createRoot } from 'react-dom/client'

// BrowserRouter: menyediakan sistem routing berbasis URL browser untuk seluruh aplikasi
import { BrowserRouter } from 'react-router-dom'

// CSS global yang berlaku untuk seluruh halaman
import './index.css'

// Komponen utama aplikasi yang berisi semua halaman dan routing
import App from './App.jsx'

// Mencari elemen <div id="root"> di index.html, lalu me-render aplikasi React ke dalamnya
createRoot(document.getElementById('root')).render(
  // StrictMode: membungkus App agar React memberikan peringatan ekstra saat development
  <StrictMode>
    {/* BrowserRouter: membungkus seluruh App agar semua komponen bisa menggunakan React Router */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
