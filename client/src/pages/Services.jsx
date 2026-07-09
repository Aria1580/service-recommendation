import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchServices();
  }, [search, category]);

  const fetchServices = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/services', {
        params: { search, category }
      });
      setServices(data.data.docs || data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <input
          type="text"
          placeholder="🔍 Search services..."
          className="flex-1 px-5 py-3 border border-gray-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <select 
          className="px-5 py-3 border border-gray-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Electrical">Electrical</option>
          <option value="Cleaning">Cleaning</option>
          <option value="Repair">Repair</option>
        </select>
      </div>

      {/* Services Grid */}
      {loading ? (
        <p className="text-center text-gray-600 text-lg">Loading services...</p>
      ) : services.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No services found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map(service => (
            <div 
              key={service._id} 
              className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-1"
            >
              {/* Image */}
              <img 
                src={service.images?.[0] || '/placeholder.jpg'} 
                alt={service.title}
                className="w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-6 flex flex-col justify-between h-full">
                <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>

                <div className="flex justify-between items-center mt-auto">
                  <span className="text-2xl font-extrabold text-indigo-600">
                    ₹{service.price}
                  </span>
                  <Link 
                    to={`/services/${service._id}`}
                    className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors duration-200"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;
