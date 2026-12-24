import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './main.css'
import App from './pages/Home'
import ParoniDownloader from './pages/ParoniDownloader'
import QrCustom from './pages/QrCustom'
import ParoniDeck from './pages/ParoniDeck'
import FocalFrame from './pages/FocalFrame'

import Flow from './pages/Flow'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/downloader" element={<ParoniDownloader />} />
        <Route path="/qr-custom" element={<QrCustom />} />
        <Route path="/paroni-deck" element={<ParoniDeck />} />
        <Route path="/focal-frame" element={<FocalFrame />} />
        <Route path="/flow" element={<Flow />} />
        <Route path="/audio-sync" element={<Flow />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
