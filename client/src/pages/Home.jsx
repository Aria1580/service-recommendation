import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-950">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 rounded-full px-4 py-2 mb-6 shadow-sm border border-slate-200 dark:border-gray-700">
            <span className="text-indigo-600">✨</span>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Now serving your city</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
            Find Local Services{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Easily
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Discover trusted professionals in your area with smart recommendations based on your needs and preferences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              to="/services"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-3 group"
            >
              Browse Services
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>

            <Link
              to="/register"
              className="border border-slate-300 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-800 px-8 py-4 rounded-2xl text-lg font-medium transition-all duration-200"
            >
              Become a Provider
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-gray-900 dark:text-white mb-4">
            Why Choose Us?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Everything you need to find reliable local services
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-gray-800 group">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">
              🔍
            </div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">Smart Search</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Filter by category, location, price range, ratings, and availability in real-time.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-gray-800 group">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">
              ⭐
            </div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">Smart Recommendations</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Get personalized suggestions based on your past choices, location, and preferences.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-gray-800 group">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">
              ❤️
            </div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">Reviews & Favorites</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Read authentic reviews and save your favorite service providers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;