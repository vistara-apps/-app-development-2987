import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'user@example.com',
    subscriptionPlan: 'pro',
    createdAt: '2024-01-01'
  })

  const [influencers, setInfluencers] = useState([
    {
      influencerId: '1',
      name: 'Sarah Johnson',
      niche: 'Fashion',
      socialLinks: { instagram: '@sarahjohnson', tiktok: '@sarahjohnson' },
      audienceSize: 25000,
      engagementRate: 4.2,
      vettingScore: 8.5,
      bio: 'Fashion enthusiast sharing daily outfit inspiration and style tips.',
      portfolio: ['Post 1', 'Post 2', 'Post 3'],
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b494?w=150&h=150&fit=crop&crop=face'
    },
    {
      influencerId: '2',
      name: 'Mike Chen',
      niche: 'Tech',
      socialLinks: { youtube: '@miketech', twitter: '@mikechen' },
      audienceSize: 42000,
      engagementRate: 3.8,
      vettingScore: 9.2,
      bio: 'Tech reviewer and gadget enthusiast. Helping you make better tech decisions.',
      portfolio: ['Review 1', 'Review 2', 'Review 3'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      influencerId: '3',
      name: 'Emma Davis',
      niche: 'Fitness',
      socialLinks: { instagram: '@emmafitness', youtube: '@emmadavis' },
      audienceSize: 18000,
      engagementRate: 5.1,
      vettingScore: 7.8,
      bio: 'Certified personal trainer sharing workout routines and nutrition tips.',
      portfolio: ['Workout 1', 'Workout 2', 'Workout 3'],
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      influencerId: '4',
      name: 'Alex Rodriguez',
      niche: 'Food',
      socialLinks: { instagram: '@alexcooks', tiktok: '@alexfood' },
      audienceSize: 33000,
      engagementRate: 4.7,
      vettingScore: 8.9,
      bio: 'Home chef creating easy, delicious recipes for busy people.',
      portfolio: ['Recipe 1', 'Recipe 2', 'Recipe 3'],
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }
  ])

  const [campaigns, setCampaigns] = useState([
    {
      campaignId: '1',
      userId: '1',
      title: 'Summer Fashion Collection',
      description: 'Promote our new summer collection with authentic styling content',
      startDate: '2024-06-01',
      endDate: '2024-06-30',
      budget: 5000,
      status: 'active',
      createdAt: '2024-05-15',
      influencers: ['1'],
      metrics: {
        reach: 25000,
        engagement: 1050,
        clicks: 180,
        conversions: 23
      }
    },
    {
      campaignId: '2',
      userId: '1',
      title: 'Tech Product Launch',
      description: 'Launch our new smartphone accessory with detailed reviews',
      startDate: '2024-07-01',
      endDate: '2024-07-15',
      budget: 3000,
      status: 'planning',
      createdAt: '2024-06-20',
      influencers: ['2'],
      metrics: {
        reach: 0,
        engagement: 0,
        clicks: 0,
        conversions: 0
      }
    }
  ])

  const [selectedInfluencers, setSelectedInfluencers] = useState([])

  const addInfluencerToSelection = (influencer) => {
    if (!selectedInfluencers.find(inf => inf.influencerId === influencer.influencerId)) {
      setSelectedInfluencers([...selectedInfluencers, influencer])
    }
  }

  const removeInfluencerFromSelection = (influencerId) => {
    setSelectedInfluencers(selectedInfluencers.filter(inf => inf.influencerId !== influencerId))
  }

  const createCampaign = (campaignData) => {
    const newCampaign = {
      ...campaignData,
      campaignId: Date.now().toString(),
      userId: user.userId,
      status: 'planning',
      createdAt: new Date().toISOString().split('T')[0],
      influencers: selectedInfluencers.map(inf => inf.influencerId),
      metrics: {
        reach: 0,
        engagement: 0,
        clicks: 0,
        conversions: 0
      }
    }
    setCampaigns([...campaigns, newCampaign])
    setSelectedInfluencers([])
    return newCampaign
  }

  const updateCampaignStatus = (campaignId, status) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.campaignId === campaignId 
        ? { ...campaign, status }
        : campaign
    ))
  }

  const value = {
    user,
    influencers,
    campaigns,
    selectedInfluencers,
    addInfluencerToSelection,
    removeInfluencerFromSelection,
    createCampaign,
    updateCampaignStatus
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}