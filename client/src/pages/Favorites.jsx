import { useState, useEffect } from 'react';
import axios from '../axios';
import toast from 'react-hot-toast';
import { Heart, MapPin, Star } from 'lucide-react'; // Make sure lucide-react is installed

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/favorites');
      setFavorites(data.data || []);
    } catch (error) {
      toast.error('Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">My Favorites</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Services you loved and saved
          </p>
        </div>
        <div className="text-5xl">❤️</div>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-gray-900 rounded-3xl border border-dashed border-slate-300 dark:border-gray-700">
          <div className="mx-auto w-24 h-24 bg-slate-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
            <Heart className="w-12 h-12 text-slate-400" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">No favorites yet</h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
            Start exploring services and save the ones you love
          </p>
          <a
            href="/services"
            className="mt-6 inline-block bg-indigo-600 text-white px-8 py-3 rounded-2xl font-medium hover:bg-indigo-700 transition"
          >
            Browse Services
          </a>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((fav) => (
            <div
              key={fav._id}
              className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-gray-800 group"
            >
              <div className="h-48 bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-gray-800 dark:to-slate-700 flex items-center justify-center relative">
                <div className="text-7xl opacity-75 group-hover:scale-110 transition-transform">
                  {fav.service?.category?.emoji || '🛠️'}
                </div>
                <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-full p-2 shadow">
                  <Heart className="w-5 h-5 text-red-500 fill-current" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-xl text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {fav.service?.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-400 line-clamp-3 mb-6">
                  {fav.service?.description}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <MapPin className="w-4 h-4" />
                    <span>{fav.service?.city || 'City'}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{fav.service?.rating?.toFixed(1) || '4.8'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;