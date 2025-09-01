import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ENDPOINTS, default as API_BASE_URL } from '../config/api';

const ShowSchools = () => {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch schools data on component mount
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        setLoading(true);
        const response = await axios.get(API_ENDPOINTS.SCHOOLS);
        setSchools(response.data.schools || []);
        setError('');
      } catch (err) {
        console.error('Error fetching schools:', err);
        setError('Failed to load schools. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSchools();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Loading schools...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️</div>
          <p className="text-red-600 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Our Schools
          </h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Discover our network of educational institutions across the country
          </p>
          <div className="mt-6 inline-block bg-white px-6 py-2 rounded-full shadow-lg border border-gray-200">
            <span className="text-blue-600 font-semibold">Total Schools: {schools.length}</span>
          </div>
        </div>

        {/* Empty State */}
        {schools.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">🏫</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No schools found
            </h3>
            <p className="text-gray-500">
              Be the first to add a school to our directory!
            </p>
          </div>
        ) : (
          /* Schools Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
            {schools.map((school) => (
              <div
                key={school.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:scale-105 transform"
              >
                {/* School Image */}
                <div className="relative h-52 bg-gradient-to-br from-gray-100 to-gray-200">
                  {school.image ? (
                    <img
                      src={`${API_BASE_URL}${school.image}`}
                      alt={school.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  
                  {/* Fallback for missing/broken images */}
                  <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 ${school.image ? 'hidden' : 'flex'}`}>
                    <div className="text-center">
                      <div className="text-5xl text-blue-400 mb-2">🏫</div>
                      <p className="text-sm text-blue-600 font-medium">School Image</p>
                    </div>
                  </div>
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* School Details */}
                <div className="p-6">
                  {/* School Name */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 hover:text-blue-600 transition-colors duration-200">
                    {school.name}
                  </h3>

                  {/* Address */}
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm line-clamp-2 flex items-start space-x-2">
                      <span className="text-base mt-0.5">📍</span>
                      <span>{school.address}</span>
                    </p>
                  </div>

                  {/* City & State */}
                  <div className="mb-4">
                    <span className="inline-block bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm">
                      {school.city}, {school.state}
                    </span>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3 text-sm mb-6">
                    {school.contact && (
                      <div className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200">
                        <span className="mr-3 text-green-500">📞</span>
                        <span className="font-medium">{school.contact}</span>
                      </div>
                    )}
                    
                    {school.email_id && (
                      <div className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200">
                        <span className="mr-3 text-blue-500">✉️</span>
                        <span className="truncate font-medium">{school.email_id}</span>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <div className="pt-4 border-t border-gray-100">
                    <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 text-sm font-semibold shadow-md hover:shadow-lg transform hover:scale-105">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats Footer */}
        {schools.length > 0 && (
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-6 bg-white rounded-lg shadow px-6 py-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{schools.length}</div>
                <div className="text-sm text-gray-600">Total Schools</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {new Set(schools.map(s => s.state)).size}
                </div>
                <div className="text-sm text-gray-600">States</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {new Set(schools.map(s => s.city)).size}
                </div>
                <div className="text-sm text-gray-600">Cities</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowSchools;
