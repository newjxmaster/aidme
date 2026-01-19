'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import YouTubeVideo from '@/components/YouTubeVideo'

export default function CampaignDetailPage() {
  const params = useParams()
  const router = useRouter()
  const supabase = createClient()
  const [campaign, setCampaign] = useState<any>(null)
  const [donations, setDonations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [donating, setDonating] = useState(false)
  const [showDonateForm, setShowDonateForm] = useState(false)
  const [donationForm, setDonationForm] = useState({
    amount: '',
    donor_name: '',
    donor_email: '',
    message: '',
    is_anonymous: false,
  })
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCampaign = async () => {
      const { data: campaignData } = await supabase
        .from('campaigns')
        .select('*')
        .eq('id', params.id)
        .single()

      if (campaignData) {
        setCampaign(campaignData)
      }

      const { data: donationsData } = await supabase
        .from('donations')
        .select('*')
        .eq('campaign_id', params.id)
        .order('created_at', { ascending: false })

      if (donationsData) {
        setDonations(donationsData)
      }

      setLoading(false)
    }

    fetchCampaign()
  }, [params.id, supabase])

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault()
    setDonating(true)
    setError('')

    const { data: { user } } = await supabase.auth.getUser()

    const { error } = await supabase.from('donations').insert({
      campaign_id: params.id,
      donor_id: user?.id || null,
      donor_name: donationForm.donor_name,
      donor_email: donationForm.donor_email,
      amount: parseFloat(donationForm.amount),
      message: donationForm.message,
      is_anonymous: donationForm.is_anonymous,
    })

    if (error) {
      setError(error.message)
      setDonating(false)
      return
    }

    setShowDonateForm(false)
    setDonationForm({
      amount: '',
      donor_name: '',
      donor_email: '',
      message: '',
      is_anonymous: false,
    })

    const { data: campaignData } = await supabase
      .from('campaigns')
      .select('*')
      .eq('id', params.id)
      .single()

    if (campaignData) {
      setCampaign(campaignData)
    }

    const { data: donationsData } = await supabase
      .from('donations')
      .select('*')
      .eq('campaign_id', params.id)
      .order('created_at', { ascending: false })

    if (donationsData) {
      setDonations(donationsData)
    }

    setDonating(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Campaign not found</h1>
          <Link
            href="/campaigns"
            className="text-blue-600 hover:text-blue-700"
          >
            Back to campaigns
          </Link>
        </div>
      </div>
    )
  }

  const progress = Math.min(
    (Number(campaign.current_amount) / Number(campaign.goal_amount)) * 100,
    100
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {campaign.image_url && (
              <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                <img
                  src={campaign.image_url}
                  alt={campaign.title}
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {campaign.video_url && (
              <YouTubeVideo url={campaign.video_url} title={campaign.title} />
            )}

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-full">
                  {campaign.category}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{campaign.title}</h1>
              <p className="text-gray-600 mb-4">by {campaign.organizer_name}</p>
              <p className="text-gray-700 whitespace-pre-wrap">{campaign.description}</p>
            </div>

            {campaign.story && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">The Story</h2>
                <p className="text-gray-700 whitespace-pre-wrap">{campaign.story}</p>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Recent Donations ({donations.length})
              </h2>
              {donations.length > 0 ? (
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <div key={donation.id} className="border-b border-gray-200 pb-4 last:border-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {donation.is_anonymous
                              ? 'Anonymous'
                              : donation.donor_name}
                          </p>
                          {donation.message && (
                            <p className="text-gray-600 mt-1">{donation.message}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-600">
                            ${Number(donation.amount).toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(donation.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No donations yet. Be the first to donate!</p>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">
                    ${Number(campaign.current_amount).toLocaleString()} raised
                  </span>
                  <span className="text-sm text-gray-600">
                    of ${Number(campaign.goal_amount).toLocaleString()} goal
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {progress.toFixed(0)}%
                </p>
              </div>

              {!showDonateForm ? (
                <button
                  onClick={() => setShowDonateForm(true)}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Donate Now
                </button>
              ) : (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Make a Donation</h3>
                  <form onSubmit={handleDonate} className="space-y-4">
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                        {error}
                      </div>
                    )}
                    <div>
                      <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
                        Amount ($)
                      </label>
                      <input
                        type="number"
                        id="amount"
                        required
                        min="1"
                        step="0.01"
                        value={donationForm.amount}
                        onChange={(e) =>
                          setDonationForm({ ...donationForm, amount: e.target.value })
                        }
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="25"
                      />
                    </div>
                    <div>
                      <label htmlFor="donor-name" className="block text-sm font-medium text-gray-700">
                        Name
                      </label>
                      <input
                        type="text"
                        id="donor-name"
                        required
                        value={donationForm.donor_name}
                        onChange={(e) =>
                          setDonationForm({ ...donationForm, donor_name: e.target.value })
                        }
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="donor-email" className="block text-sm font-medium text-gray-700">
                        Email
                      </label>
                      <input
                        type="email"
                        id="donor-email"
                        required
                        value={donationForm.donor_email}
                        onChange={(e) =>
                          setDonationForm({ ...donationForm, donor_email: e.target.value })
                        }
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                        Message (optional)
                      </label>
                      <textarea
                        id="message"
                        value={donationForm.message}
                        onChange={(e) =>
                          setDonationForm({ ...donationForm, message: e.target.value })
                        }
                        rows={3}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Add a message..."
                      />
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="anonymous"
                        checked={donationForm.is_anonymous}
                        onChange={(e) =>
                          setDonationForm({ ...donationForm, is_anonymous: e.target.checked })
                        }
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="anonymous" className="ml-2 block text-sm text-gray-700">
                        Make donation anonymous
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowDonateForm(false)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={donating}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {donating ? 'Processing...' : 'Donate'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
