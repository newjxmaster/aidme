import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function HomePage() {
  const supabase = await createClient()

  const { data: campaigns } = await supabase
    .from('campaigns')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(6)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Fund Your Dreams, Support Others
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of people raising money for what matters to them most
          </p>
          <div className="mt-8">
            <Link
              href="/campaigns"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Browse All Campaigns
            </Link>
            <Link
              href="/create-campaign"
              className="inline-block ml-4 bg-white text-blue-600 px-8 py-3 rounded-full text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
            >
              Start a Campaign
            </Link>
          </div>
        </div>

        {campaigns && campaigns.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Featured Campaigns</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((campaign: any) => (
                <Link
                  key={campaign.id}
                  href={`/campaigns/${campaign.id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {campaign.image_url && (
                    <div className="h-48 w-full bg-gray-200">
                      <img
                        src={campaign.image_url}
                        alt={campaign.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {campaign.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {campaign.description}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">
                        by {campaign.organizer_name}
                      </span>
                      <span className="text-blue-600 font-semibold">
                        {campaign.category}
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">
                          Raised: ${Number(campaign.current_amount).toLocaleString()}
                        </span>
                        <span className="text-gray-600">
                          Goal: ${Number(campaign.goal_amount).toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min(
                              (Number(campaign.current_amount) / Number(campaign.goal_amount)) * 100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {(!campaigns || campaigns.length === 0) && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No campaigns yet. Be the first to start one!</p>
          </div>
        )}
      </div>
    </div>
  )
}
