import { useSelector } from 'react-redux';
import { User, Mail, MapPin, Calendar, Edit3 } from 'lucide-react';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-950 dark:to-slate-900 py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mx-auto w-32 h-32 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-xl mb-6">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{user?.name}</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{user?.role === 'provider' ? 'Service Provider' : 'User'}</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-slate-100 dark:border-gray-800 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-100 dark:border-gray-800 flex items-center justify-between bg-slate-50 dark:bg-gray-950">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Profile Information</h2>
            <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
              <Edit3 className="w-5 h-5" />
              Edit Profile
            </button>
          </div>

          <div className="p-8 space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <User className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-500 dark:text-slate-400">Full Name</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{user?.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-500 dark:text-slate-400">Email Address</p>
                <p className="text-xl font-medium text-gray-900 dark:text-white">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-500 dark:text-slate-400">City</p>
                <p className="text-xl font-medium text-gray-900 dark:text-white">
                  {user?.city || <span className="text-slate-400">Not specified</span>}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-500 dark:text-slate-400">Member Since</p>
                <p className="text-xl font-medium text-gray-900 dark:text-white">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-8 py-6 border-t border-slate-100 dark:border-gray-800 bg-slate-50 dark:bg-gray-950 flex gap-4">
            <button className="flex-1 bg-white dark:bg-gray-800 border border-slate-300 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-700 py-4 rounded-2xl font-medium transition">
              Change Password
            </button>
            <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-medium transition">
              Update Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;