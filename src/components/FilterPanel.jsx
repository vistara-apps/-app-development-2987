import React from 'react'
import { X } from 'lucide-react'

const FilterPanel = ({ filters, setFilters }) => {
  const niches = ['Fashion', 'Tech', 'Fitness', 'Food', 'Travel', 'Beauty', 'Gaming']

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      niche: '',
      minAudienceSize: 0,
      maxAudienceSize: 100000,
      minEngagementRate: 0,
      minVettingScore: 0
    })
  }

  return (
    <div className="card p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-gray-500 hover:text-gray-700 flex items-center space-x-1"
        >
          <X size={14} />
          <span>Clear all</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Niche Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Niche
          </label>
          <select
            value={filters.niche}
            onChange={(e) => updateFilter('niche', e.target.value)}
            className="input w-full"
          >
            <option value="">All niches</option>
            {niches.map(niche => (
              <option key={niche} value={niche}>{niche}</option>
            ))}
          </select>
        </div>

        {/* Audience Size Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Audience Size
          </label>
          <input
            type="number"
            value={filters.minAudienceSize}
            onChange={(e) => updateFilter('minAudienceSize', parseInt(e.target.value) || 0)}
            className="input w-full"
            placeholder="0"
            min="0"
          />
        </div>

        {/* Engagement Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Engagement Rate (%)
          </label>
          <input
            type="number"
            value={filters.minEngagementRate}
            onChange={(e) => updateFilter('minEngagementRate', parseFloat(e.target.value) || 0)}
            className="input w-full"
            placeholder="0"
            min="0"
            max="20"
            step="0.1"
          />
        </div>

        {/* Vetting Score */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Vetting Score
          </label>
          <input
            type="number"
            value={filters.minVettingScore}
            onChange={(e) => updateFilter('minVettingScore', parseFloat(e.target.value) || 0)}
            className="input w-full"
            placeholder="0"
            min="0"
            max="10"
            step="0.1"
          />
        </div>
      </div>
    </div>
  )
}

export default FilterPanel