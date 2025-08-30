import React from 'react'
import { useApp } from '../context/AppContext'
import { Calendar, Users, DollarSign, TrendingUp, Play, Pause, Edit } from 'lucide-react'
import { clsx } from 'clsx'

const CampaignCard = ({ campaign }) => {
  const { influencers, updateCampaignStatus } = useApp()
  
  const campaignInfluencers = influencers.filter(inf => 
    campaign.influencers.includes(inf.influencerId)
  )

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'planning': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusAction = (status) => {
    switch (status) {
      case 'planning': return { label: 'Launch', action: () => updateCampaignStatus(campaign.campaignId, 'active'), icon: Play }
      case 'active': return { label: 'Pause', action: () => updateCampaignStatus(campaign.campaignId, 'completed'), icon: Pause }
      default: return null
    }
  }

  const statusAction = getStatusAction(campaign.status)

  const roi = campaign.budget > 0 
    ? (((campaign.metrics?.conversions || 0) * 50 - campaign.budget) / campaign.budget * 100)
    : 0

  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-foreground">{campaign.title}</h3>
            <span className={clsx(
              'px-2 py-1 rounded-full text-xs font-medium',
              getStatusColor(campaign.status)
            )}>
              {campaign.status}
            </span>
          </div>
          <p className="text-gray-600 text-sm line-clamp-2 mb-3">
            {campaign.description}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {statusAction && (
            <button
              onClick={statusAction.action}
              className="btn btn-primary btn-sm flex items-center space-x-1"
            >
              <statusAction.icon size={14} />
              <span>{statusAction.label}</span>
            </button>
          )}
          <button className="btn btn-secondary btn-sm">
            <Edit size={14} />
          </button>
        </div>
      </div>

      {/* Campaign Details */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar size={16} />
          <span>{campaign.startDate} - {campaign.endDate}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <DollarSign size={16} />
          <span>${campaign.budget.toLocaleString()} budget</span>
        </div>
      </div>

      {/* Influencers */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Users size={16} className="text-gray-500" />
          <span className="text-sm font-medium text-gray-700">
            {campaignInfluencers.length} Influencer{campaignInfluencers.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {campaignInfluencers.slice(0, 3).map(influencer => (
            <img
              key={influencer.influencerId}
              src={influencer.image}
              alt={influencer.name}
              className="w-8 h-8 rounded-full object-cover"
              title={influencer.name}
            />
          ))}
          {campaignInfluencers.length > 3 && (
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
              +{campaignInfluencers.length - 3}
            </div>
          )}
        </div>
      </div>

      {/* Metrics */}
      {campaign.status === 'active' && (
        <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-100">
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">
              {(campaign.metrics?.reach || 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Reach</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">
              {(campaign.metrics?.engagement || 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Engagement</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">
              {(campaign.metrics?.conversions || 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Conversions</div>
          </div>
          <div className="text-center">
            <div className={clsx(
              'text-lg font-semibold flex items-center justify-center space-x-1',
              roi >= 0 ? 'text-green-600' : 'text-red-600'
            )}>
              <TrendingUp size={16} />
              <span>{roi.toFixed(0)}%</span>
            </div>
            <div className="text-xs text-gray-500">ROI</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CampaignCard