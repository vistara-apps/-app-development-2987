import React from 'react'
import { useApp } from '../context/AppContext'
import { Instagram, Youtube, Twitter, Plus, Check, ExternalLink } from 'lucide-react'
import { clsx } from 'clsx'

const InfluencerCard = ({ influencer, variant = 'detailed' }) => {
  const { selectedInfluencers, addInfluencerToSelection, removeInfluencerFromSelection } = useApp()
  
  const isSelected = selectedInfluencers.find(inf => inf.influencerId === influencer.influencerId)

  const handleSelection = () => {
    if (isSelected) {
      removeInfluencerFromSelection(influencer.influencerId)
    } else {
      addInfluencerToSelection(influencer)
    }
  }

  const getSocialIcon = (platform) => {
    switch (platform) {
      case 'instagram': return Instagram
      case 'youtube': return Youtube
      case 'twitter': return Twitter
      default: return ExternalLink
    }
  }

  const getVettingScoreColor = (score) => {
    if (score >= 8) return 'text-green-600 bg-green-100'
    if (score >= 6) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  if (variant === 'compact') {
    return (
      <div className="card p-4 hover:shadow-lg transition-shadow">
        <div className="flex items-center space-x-3">
          <img
            src={influencer.image}
            alt={influencer.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-medium text-foreground">{influencer.name}</h3>
            <p className="text-sm text-gray-600">{influencer.niche}</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-foreground">
              {influencer.audienceSize.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">followers</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={clsx(
      'card p-6 hover:shadow-lg transition-all duration-200',
      isSelected && 'ring-2 ring-primary bg-primary-50'
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={influencer.image}
            alt={influencer.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-foreground">{influencer.name}</h3>
            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
              {influencer.niche}
            </span>
          </div>
        </div>
        <button
          onClick={handleSelection}
          className={clsx(
            'p-2 rounded-full transition-colors',
            isSelected 
              ? 'bg-primary text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          )}
        >
          {isSelected ? <Check size={16} /> : <Plus size={16} />}
        </button>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {influencer.bio}
      </p>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-lg font-semibold text-foreground">
            {influencer.audienceSize.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">Followers</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-foreground">
            {influencer.engagementRate}%
          </div>
          <div className="text-xs text-gray-500">Engagement</div>
        </div>
      </div>

      {/* Vetting Score */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-600">Vetting Score</span>
        <span className={clsx(
          'px-2 py-1 rounded-full text-sm font-medium',
          getVettingScoreColor(influencer.vettingScore)
        )}>
          {influencer.vettingScore}/10
        </span>
      </div>

      {/* Social Links */}
      <div className="flex items-center space-x-2">
        {Object.entries(influencer.socialLinks).map(([platform, handle]) => {
          const Icon = getSocialIcon(platform)
          return (
            <a
              key={platform}
              href="#"
              className="p-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              title={handle}
            >
              <Icon size={14} className="text-gray-600" />
            </a>
          )
        })}
      </div>
    </div>
  )
}

export default InfluencerCard