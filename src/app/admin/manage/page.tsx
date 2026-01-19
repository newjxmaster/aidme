import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function AdminManagePage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: isAdmin } = await supabase
    .rpc('is_admin', { user_id: user.id })

  if (!isAdmin) {
    redirect('/')
  }

  const { data: allUsers } = await supabase
    .from('auth.users')
    .select('id, email, raw_user_meta_data, created_at')
    .order('created_at', { ascending: false })

  const { data: adminUsers } = await supabase
    .from('admin_users')
    .select('user_id, created_at')

  const adminUserIds = new Set(adminUsers?.map(a => a.user_id) || [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Manage Admins</h1>
          <p className="text-gray-600">Grant or revoke admin privileges</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Users</h2>

          {allUsers && allUsers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Joined
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {allUsers.map((user: any) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {user.raw_user_meta_data?.full_name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {adminUserIds.has(user.id) ? (
                          <span className="px-3 py-1 bg-green-100 text-green-600 text-sm font-medium rounded-full">
                            Admin
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
                            User
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {adminUserIds.has(user.id) ? (
                          <button
                            onClick={async () => {
                              await supabase.rpc('remove_admin', { user_id: user.id })
                              window.location.reload()
                            }}
                            className="text-red-600 hover:text-red-900 text-sm font-medium"
                          >
                            Remove Admin
                          </button>
                        ) : (
                          <button
                            onClick={async () => {
                              await supabase.rpc('make_admin', { user_id: user.id })
                              window.location.reload()
                            }}
                            className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                          >
                            Make Admin
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No users found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
