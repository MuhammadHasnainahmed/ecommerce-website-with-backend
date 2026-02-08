import { useEffect, useState } from 'react';
import api from '../lib/axios';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingUser, setUpdatingUser] = useState(null);

  // Fetch all users on page load
  useEffect(() => {
    fetchAllUsers();
  }, []);

  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/auth/all-users');
      setUsers(response.data.users);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async (userId, newRole) => {
    try {
      setUpdatingUser(userId);
      const response = await api.patch(`/auth/update-role/${userId}`, {
        newRole: newRole,
      });

      // Update local state
      setUsers(
        users.map((user) =>
          user._id === userId ? { ...user, role: newRole } : user
        )
      );

      alert(`✅ ${response.data.message}`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update role';
      alert(`❌ Error: ${errorMsg}`);
      console.error('Error updating role:', err);
    } finally {
      setUpdatingUser(null);
    }
  };

  const handleMakeAdmin = (userId) => {
    handleRoleUpdate(userId, 'admin');
  };

  const handleRemoveAdmin = (userId) => {
    handleRoleUpdate(userId, 'user');
  };

  const handleDeleteUser = async (userId, userName) => {
    // Confirmation dialog
    const confirmed = window.confirm(
      `Are you sure you want to delete ${userName}? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      setUpdatingUser(userId);
      const response = await api.delete(`/auth/delete-user/${userId}`);

      // Remove user from local state
      setUsers(users.filter((user) => user._id !== userId));

      alert(`✅ ${response.data.message}`);
      
      // Refresh the user list
      await fetchAllUsers();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to delete user';
      alert(`❌ Error: ${errorMsg}`);
      console.error('Error deleting user:', err);
    } finally {
      setUpdatingUser(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Manage Users</h1>
          <p className="mt-2 text-gray-600">
            View and manage user roles in your system
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">⚠️ {error}</p>
          </div>
        )}

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {users.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500 text-lg">No users found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">
                              {user.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-900 capitalize">
                              {user.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            user.role === 'superadmin'
                              ? 'bg-purple-100 text-purple-800'
                              : user.role === 'admin'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        {user.role !== 'admin' && user.role !== 'superadmin' && (
                          <button
                            onClick={() => handleMakeAdmin(user._id)}
                            disabled={updatingUser === user._id}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            {updatingUser === user._id ? (
                              <>
                                <span className="inline-block animate-spin h-3 w-3 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                                Updating...
                              </>
                            ) : (
                              'Make Admin'
                            )}
                          </button>
                        )}

                        {(user.role === 'admin' || user.role === 'superadmin') && user.role !== 'superadmin' && (
                          <button
                            onClick={() => handleRemoveAdmin(user._id)}
                            disabled={updatingUser === user._id}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            {updatingUser === user._id ? (
                              <>
                                <span className="inline-block animate-spin h-3 w-3 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                                Updating...
                              </>
                            ) : (
                              'Remove Admin'
                            )}
                          </button>
                        )}

                        {user.role === 'superadmin' && (
                          <span className="text-gray-500 text-xs italic">
                            Cannot modify superadmin
                          </span>
                        )}

                        {user.role !== 'superadmin' && (
                          <button
                            onClick={() => handleDeleteUser(user._id, user.name)}
                            disabled={updatingUser === user._id}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-700 hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            {updatingUser === user._id ? (
                              <>
                                <span className="inline-block animate-spin h-3 w-3 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                                Deleting...
                              </>
                            ) : (
                              '🗑️ Delete'
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Stats Footer */}
        {users.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{users.length}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="text-gray-600 text-sm">Admins</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">
                {users.filter((u) => u.role === 'admin').length}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="text-gray-600 text-sm">Regular Users</p>
              <p className="text-3xl font-bold text-gray-600 mt-1">
                {users.filter((u) => u.role === 'user').length}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
