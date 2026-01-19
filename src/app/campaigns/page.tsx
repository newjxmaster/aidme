import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function CampaignsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>
}) {
  const supabase = await createClient()
  const { search, category } = await searchParams

  let query = supabase
    .from('campaigns')
    .select('*')
    .order('created_at', { ascending: false })

  if (search) {
    query = query.ilike('title', `%${search}%`)
  }

  if (category) {
    query = query.eq('category', category)
  }

  const { data: campaigns } = await query

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Campaigns</h1>
          <div className="flex flex-wrap gap-4">
            <form className="flex-1 min-w-64">
              <input
                type="text"
                name="search"
                placeholder="Search campaigns..."
                defaultValue={search}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </form>
            <div className="flex gap-2 flex-wrap">
              <Link
                href="/campaigns"
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                All
              </Link>
              <Link
                href="/campaigns?category=Medical"
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Medical
              </Link>
              <Link
                href="/campaigns?category=Education"
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Education
              </Link>
              <Link
                href="/campaigns?category=Emergency"
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Emergency
              </Link>
              <Link
                href="/campaigns?category=Nonprofit"
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Nonprofit
              </Link>
              <Link
                href="/campaigns?category=Other"
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Other
              </Link>
            </div>
          </div>
        </div>

        {campaigns && campaigns.length > 0 && (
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
        )}

        {(!campaigns || campaigns.length === 0) && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No campaigns found.</p>
          </div>
        )}
      </div>
    </div>
  )
}
