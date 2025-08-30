import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import InfluencerCard from '../components/InfluencerCard'
import FilterPanel from '../components/FilterPanel'
import { Search, Filter } from 'lucide-react'

const InfluencerMarketplace = () => {
  const { influencers, selectedInfluencers } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    niche: '',
    minAudienceSize: 0,
    maxAudienceSize: 100000,
    minEngagementRate: 0,
    minVettingScore: 0
  })
  const [showFilters, setShowFilters] = useState(false)

  const filteredInfluencers = influencers.filter(influencer => {
    const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.niche.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesNiche = !filters.niche || influencer.niche === filters.niche
    const matchesAudienceSize = influencer.audienceSize >= filters.minAudienceSize && 
                               influencer.audienceSize <= filters.maxAudienceSize
    const matchesEngagement = influencer.engagementRate >= filters.minEngagementRate
    const matchesVettingScore = influencer.vettingScore >= filters.minVettingScore

    return matchesSearch && matchesNiche && matchesAudienceSize && 
           matchesEngagement && matchesVettingScore
  })

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-4">
          Influencer Marketplace
        </h1>
        <p className="text-gray-600 mb-6">
          Discover and connect with verified micro-influencers in your niche.
        </p>

        {/* Search and Filter Bar */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search influencers by name or niche..."
              className="input pl-10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'} flex items-center space-x-2`}
          >
            <Filter size={16} />
            <span>Filters</span>
          </button>
        </div>

        {/* Selected Influencers Summary */}
        {selectedInfluencers.length > 0 && (
          <div className="card p-4 mb-6 bg-primary-50 border-primary-200">
            <div className="flex items-center justify-between">
              <span className="text-primary font-medium">
                {selectedInfluencers.length} influencer{selectedInfluencers.length !== 1 ? 's' : ''} selected
              </span>
              <span className="text-sm text-primary">
                Combined reach: {selectedInfluencers.reduce((sum, inf) => sum + inf.audienceSize, 0).toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {/* Filter Panel */}
        {showFilters && (
          <FilterPanel filters={filters} setFilters={setFilters} />
        )}
      </div>

      {/* Influencers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInfluencers.map(influencer => (
          <InfluencerCard 
            key={influencer.influencerId} 
            influencer={influencer}
            variant="detailed"
          />
        ))}
      </div>

      {filteredInfluencers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search size={48} className="mx-auto" />
          </div>
          <h3 className="text-xl font-medium text-gray-600 mb-2">No influencers found</h3>
          <p className="text-gray-500">Try adjusting your search terms or filters.</p>
        </div>
      )}
    </div>
  )
}

export default InfluencerMarketplace