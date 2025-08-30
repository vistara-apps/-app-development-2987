import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import InfluencerMarketplace from './pages/InfluencerMarketplace'
import CampaignManager from './pages/CampaignManager'
import Analytics from './pages/Analytics'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<InfluencerMarketplace />} />
          <Route path="/campaigns" element={<CampaignManager />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App