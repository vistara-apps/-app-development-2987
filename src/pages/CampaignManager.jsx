import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import CampaignCard from '../components/CampaignCard'
import CreateCampaignModal from '../components/CreateCampaignModal'
import { Plus, Target } from 'lucide-react'

const CampaignManager = () => {
  const { campaigns } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredCampaigns = campaigns.filter(campaign => 
    statusFilter === 'all' || campaign.status === statusFilter
  )

  const statusCounts = {
    all: campaigns.length,
    planning: campaigns.filter(c => c.status === 'planning').length,
    active: campaigns.filter(c => c.status === 'active').length,
    completed: campaigns.filter(c => c.status === 'completed').length
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            Campaign Manager
          </h1>
          <p className="text-gray-600">
            Create and manage your influencer marketing campaigns.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus size={16} />
          <span>New Campaign</span>
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center space-x-1 mb-8 border-b border-gray-200">
        {[
          { key: 'all', label: 'All Campaigns' },
          { key: 'planning', label: 'Planning' },
          { key: 'active', label: 'Active' },
          { key: 'completed', label: 'Completed' }
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setStatusFilter(key)}
            className={`px-4 py-2 font-medium text-sm rounded-t-md transition-colors ${
              statusFilter === key
                ? 'text-primary border-b-2 border-primary bg-primary-50'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {label} ({statusCounts[key]})
          </button>
        ))}
      </div>

      {/* Campaigns Grid */}
      {filteredCampaigns.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCampaigns.map(campaign => (
            <CampaignCard key={campaign.campaignId} campaign={campaign} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Target size={48} className="mx-auto" />
          </div>
          <h3 className="text-xl font-medium text-gray-600 mb-2">
            {statusFilter === 'all' ? 'No campaigns yet' : `No ${statusFilter} campaigns`}
          </h3>
          <p className="text-gray-500 mb-6">
            {statusFilter === 'all' 
              ? 'Create your first campaign to get started with influencer marketing.'
              : `You don't have any ${statusFilter} campaigns at the moment.`
            }
          </p>
          {statusFilter === 'all' && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn btn-primary"
            >
              Create Your First Campaign
            </button>
          )}
        </div>
      )}

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <CreateCampaignModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  )
}

export default CampaignManager