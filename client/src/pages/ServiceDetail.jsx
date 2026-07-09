import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchService();
  }, [id]);

  const fetchService = async () => {
    try {
      const { data } = await axios.get(`http://localhost:5000/api/services/${id}`);
      setService(data.data);
    } catch (error) {
      toast.error('Service not found');
      navigate('/services');
    } finally {
      setLoading(false);
    }
  };

  const addToFavorites = async () => {
    try {
      await axios.post('http://localhost:5000/api/favorites', { serviceId: id });
      toast.success('Added to favorites ❤️');
    } catch (error) {
      toast.error('Failed to add to favorites');
    }
  };

  if (loading) return <div className="text-center py-20 text-lg font-medium text-gray-600">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Image Section */}
          <div className="relative">
            {service?.images?.[0] ? (
              <img 
                src={service.images[0]} 
                alt={service.title}
                className="w-full h-full object-cover rounded-l-3xl md:rounded-none md:rounded-l-3xl"
              />
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-100 text-gray-500">
                No Image Available
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                {service?.title}
              </h1>
              <p className="text-3xl font-semibold text-indigo-600 mb-6">
                ₹{service?.price}
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    Description
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {service?.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button 
                onClick={addToFavorites}
                className="flex-1 bg-gray-100 dark:bg-gray-800 py-4 rounded-2xl font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                ❤️ Add to Favorite
              </button>
              <button 
                className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-medium hover:bg-indigo-700 transition-colors duration-200"
              >
                📞 Contact Provider
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
