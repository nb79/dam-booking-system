import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface DamLocation {
  id: string;
  name: string;
  location: string;
  description: string;
  capacity: number;
  pricePerHour: number;
  amenities: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  images: string[];
  available: boolean;
  rating: number;
  reviews: number;
}

export const DamBookingPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<DamLocation | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Mock data - replace with API calls
  const damLocations: DamLocation[] = [
    {
      id: '1',
      name: 'Crystal Waters Dam',
      location: 'Lake Tahoe, CA',
      description: 'Perfect crystal clear waters ideal for wakeboarding and water skiing. Surrounded by scenic mountain views.',
      capacity: 12,
      pricePerHour: 150,
      amenities: ['Boat Ramp', 'Restrooms', 'Picnic Area', 'Equipment Rental', 'Parking'],
      difficulty: 'Beginner',
      images: ['🏞️'],
      available: true,
      rating: 4.8,
      reviews: 127
    },
    {
      id: '2',
      name: 'Thunder Bay Reservoir',
      location: 'Austin, TX',
      description: 'Large reservoir with excellent wake conditions. Popular among professional wakeboarders for training.',
      capacity: 20,
      pricePerHour: 200,
      amenities: ['Boat Ramp', 'Restrooms', 'Food Service', 'Equipment Rental', 'Parking', 'Fuel Station'],
      difficulty: 'Advanced',
      images: ['🌊'],
      available: true,
      rating: 4.9,
      reviews: 203
    },
    {
      id: '3',
      name: 'Serenity Cove',
      location: 'Seattle, WA',
      description: 'Peaceful location perfect for families and intermediate riders. Calm waters with consistent conditions.',
      capacity: 8,
      pricePerHour: 120,
      amenities: ['Boat Ramp', 'Restrooms', 'Picnic Area', 'Parking'],
      difficulty: 'Intermediate',
      images: ['🏔️'],
      available: false,
      rating: 4.6,
      reviews: 89
    },
    {
      id: '4',
      name: 'Adrenaline Rush Dam',
      location: 'Phoenix, AZ',
      description: 'High-energy location with challenging conditions. Perfect for experienced riders seeking excitement.',
      capacity: 15,
      pricePerHour: 180,
      amenities: ['Boat Ramp', 'Restrooms', 'Equipment Rental', 'Parking', 'Safety Station'],
      difficulty: 'Advanced',
      images: ['🏜️'],
      available: true,
      rating: 4.7,
      reviews: 156
    }
  ];

  const filters = [
    { id: 'all', name: 'All Locations', icon: '📍' },
    { id: 'beginner', name: 'Beginner Friendly', icon: '🟢' },
    { id: 'intermediate', name: 'Intermediate', icon: '🟡' },
    { id: 'advanced', name: 'Advanced', icon: '🔴' },
    { id: 'available', name: 'Available Now', icon: '✅' }
  ];

  const filteredLocations = damLocations.filter(location => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'available') return location.available;
    return location.difficulty.toLowerCase() === selectedFilter;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleBookLocation = (location: DamLocation) => {
    setSelectedLocation(location);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome back, {user?.firstName}! 🏄‍♀️
              </h1>
              <p className="text-blue-100">
                Ready for your next water sports adventure? Browse and book premium dam locations.
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{filteredLocations.filter(l => l.available).length}</div>
              <div className="text-sm text-blue-100">Available Now</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter Locations</h2>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedFilter === filter.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md border'
                }`}
              >
                <span>{filter.icon}</span>
                <span>{filter.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Location Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredLocations.map((location) => (
            <div key={location.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Location Image */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-6xl">
                {location.images[0]}
              </div>

              <div className="p-6">
                {/* Header */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{location.name}</h3>
                    <p className="text-gray-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {location.location}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(location.difficulty)}`}>
                    {location.difficulty}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-700 text-sm mb-4 line-clamp-2">{location.description}</p>

                {/* Stats */}
                <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                      </svg>
                      {location.capacity} max
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {location.rating} ({location.reviews})
                    </span>
                  </div>
                  <div className="text-lg font-bold text-blue-600">
                    ${location.pricePerHour}/hr
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {location.amenities.slice(0, 3).map((amenity, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {amenity}
                      </span>
                    ))}
                    {location.amenities.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        +{location.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleBookLocation(location)}
                  disabled={!location.available}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors duration-200 ${
                    location.available
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {location.available ? 'Book Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredLocations.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏄‍♂️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No locations found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or check back later for new locations.</p>
            <button
              onClick={() => setSelectedFilter('all')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
            >
              View All Locations
            </button>
          </div>
        )}
      </div>

      {/* Booking Modal - Placeholder */}
      {isBookingModalOpen && selectedLocation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Book {selectedLocation.name}</h3>
              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="text-center py-8">
              <div className="text-4xl mb-4">🚧</div>
              <h4 className="text-lg font-semibold mb-2">Booking System Coming Soon!</h4>
              <p className="text-gray-600 mb-4">
                We're working on an amazing booking experience. For now, please contact us directly to reserve this location.
              </p>
              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
              >
                Contact Support
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};