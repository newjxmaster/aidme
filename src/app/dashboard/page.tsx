import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import DeleteCampaignButton from '@/components/DeleteCampaignButton'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: campaigns } = await supabase
    .from('campaigns')
    .select('*')
    .eq('creator_id', user.id)
    .order('created_at', { ascending: false })

  const { data: allDonations } = await supabase
    .from('donations')
    .select('*')
    .eq('donor_id', user.id)
    .order('created_at', { ascending: false })

  const { data: userBadges } = await supabase
    .from('user_badges')
    .select('*, badges(*)')
    .eq('user_id', user.id)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.user_metadata?.full_name || 'User'}!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">My Campaigns</h3>
            <p className="text-4xl font-bold text-blue-600">{campaigns?.length || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Donations Made</h3>
            <p className="text-4xl font-bold text-green-600">{allDonations?.length || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Raised</h3>
            <p className="text-4xl font-bold text-purple-600">
              $
              {campaigns
                ?.reduce((sum, c) => sum + Number(c.current_amount), 0)
                .toLocaleString() || 0}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Badges</h2>

          {userBadges && userBadges.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {userBadges.map((ub: any) => (
                <div key={ub.id} className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                  <div className="text-4xl mb-2">{(ub.badges as any)?.icon}</div>
                  <div className="font-semibold text-gray-900 text-sm">{(ub.badges as any)?.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{(ub.badges as any)?.description}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No badges yet. Create campaigns or donate to earn badges!</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">My Campaigns</h2>
            <Link
              href="/create-campaign"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Create New Campaign
            </Link>
          </div>

          {campaigns && campaigns.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {campaigns.map((campaign: any) => (
                <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <Link
                      href={`/campaigns/${campaign.id}`}
                      className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                    >
                      {campaign.title}
                    </Link>
                    <DeleteCampaignButton campaignId={campaign.id} />
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{campaign.description}</p>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">
                      ${Number(campaign.current_amount).toLocaleString()} raised
                    </span>
                    <span className="text-gray-600">
                      ${Number(campaign.goal_amount).toLocaleString()} goal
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
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">You haven't created any campaigns yet.</p>
              <Link
                href="/create-campaign"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Create your first campaign
              </Link>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Donations</h2>

          {allDonations && allDonations.length > 0 ? (
            <div className="space-y-4">
              {allDonations.map((donation: any) => (
                <div key={donation.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {donation.is_anonymous ? 'Anonymous donation' : donation.donor_name}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {new Date(donation.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="text-xl font-bold text-blue-600">
                      ${Number(donation.amount).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">You haven't made any donations yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
