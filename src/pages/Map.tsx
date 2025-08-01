
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Search, Filter, Info, Phone, Clock, Star } from 'lucide-react';
import { mapService } from '../lib/supabase';

interface MapPoint {
  id: string;
  name: string;
  category: string;
  description: string;
  coordinates: { lat: number; lng: number };
  address: string;
  phone?: string;
  hours?: string;
  rating?: number;
  image: string;
  verified: boolean;
}

const Map: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mapPoints, setMapPoints] = useState<MapPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  const categories = [
    'ทั้งหมด',
    'วัฒนธรรม',
    'ร้านอาหาร',
    'ที่พัก',
    'แหล่งท่องเที่ยว',
    'ศาสนสถาน',
    'ตลาด',
    'หน่วยงาน'
  ];

  // Fetch map points from Supabase
  useEffect(() => {
    const fetchMapPoints = async () => {
      try {
        setLoading(true);
        const points = await mapService.getAllPoints();
        setMapPoints(points);
      } catch (err) {
        setError('ไม่สามารถโหลดข้อมูลแผนที่ได้');
        console.error('Error fetching map points:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMapPoints();
  }, []);

  // Initialize Google Maps
  useEffect(() => {
    if (!mapRef.current || !window.google) return;

    const map = new google.maps.Map(mapRef.current, {
      center: { lat: 17.4167, lng: 103.0333 }, // Wang Sam Mo center
      zoom: 13,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }]
        }
      ]
    });

    googleMapRef.current = map;

    // Add markers
    markersRef.current = mapPoints.map(point => {
      const marker = new google.maps.Marker({
        position: { lat: point.coordinates.lat, lng: point.coordinates.lng },
        map: map,
        title: point.name,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#DC2626"/>
              <circle cx="12" cy="9" r="2.5" fill="white"/>
            </svg>
          `)}`,
          scaledSize: new google.maps.Size(32, 32),
        }
      });

      marker.addListener('click', () => {
        setSelectedPoint(point);
        map.panTo({ lat: point.coordinates.lat, lng: point.coordinates.lng });
      });

      return marker;
    });

    return () => {
      markersRef.current.forEach(marker => marker.setMap(null));
    };
  }, [mapPoints]);

  // Filter markers based on category and search
  useEffect(() => {
    markersRef.current.forEach((marker, index) => {
      const point = mapPoints[index];
      const matchesCategory = selectedCategory === 'ทั้งหมด' || point.category === selectedCategory;
      const matchesSearch = point.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           point.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      marker.setVisible(matchesCategory && matchesSearch);
    });
  }, [selectedCategory, searchTerm, mapPoints]);

  const filteredPoints = mapPoints.filter(point => {
    const matchesCategory = selectedCategory === 'ทั้งหมด' || point.category === selectedCategory;
    const matchesSearch = point.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         point.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4 font-thai">
            แผนที่วังสามหมอ
          </h1>
          <p className="text-xl text-center opacity-90 font-thai">
            ค้นหาสถานที่สำคัญและแหล่งท่องเที่ยว
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="ค้นหาสถานที่..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-thai"
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-gray-500" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-thai"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Points List */}
            <div className="bg-white rounded-lg shadow-sm max-h-96 overflow-y-auto">
              <div className="p-4 border-b">
                <h3 className="font-semibold text-gray-900 font-thai">
                  สถานที่ ({filteredPoints.length})
                </h3>
              </div>
              <div className="space-y-2 p-4">
                {filteredPoints.map((point) => (
                  <div
                    key={point.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedPoint?.id === point.id
                        ? 'bg-primary-100 border border-primary-300'
                        : 'hover:bg-gray-50 border border-gray-200'
                    }`}
                    onClick={() => setSelectedPoint(point)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium text-gray-900 font-thai truncate">
                            {point.name}
                          </h4>
                          {point.verified && (
                            <span className="text-green-500 text-xs">✓</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 font-thai">
                          {point.category}
                        </p>
                        {point.rating && (
                          <div className="flex items-center mt-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className="ml-1 text-xs text-gray-600">
                              {point.rating}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Google Maps */}
              <div 
                ref={mapRef}
                className="relative h-96 bg-gray-200"
                style={{ minHeight: '400px' }}
              >
                {loading && (
                  <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-primary-500 mx-auto mb-2 animate-pulse" />
                      <p className="text-gray-600 font-thai">กำลังโหลดแผนที่...</p>
                    </div>
                  </div>
                )}
                {error && (
                  <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-red-500 mx-auto mb-2" />
                      <p className="text-red-600 font-thai">{error}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Map Controls */}
              <div className="p-4 border-t">
                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => {
                      if (googleMapRef.current) {
                        googleMapRef.current.setZoom(15);
                        googleMapRef.current.panTo({ lat: 17.4167, lng: 103.0333 });
                      }
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-thai"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>กลับศูนย์กลาง</span>
                  </button>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => {
                        if (googleMapRef.current) {
                          const currentZoom = googleMapRef.current.getZoom() || 13;
                          googleMapRef.current.setZoom(currentZoom + 1);
                        }
                      }}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <span className="text-lg">+</span>
                    </button>
                    <button 
                      onClick={() => {
                        if (googleMapRef.current) {
                          const currentZoom = googleMapRef.current.getZoom() || 13;
                          googleMapRef.current.setZoom(currentZoom - 1);
                        }
                      }}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <span className="text-lg">-</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Selected Point Info */}
              {selectedPoint && (
                <div className="p-6 border-t bg-gray-50">
                  <div className="flex items-start space-x-4">
                    <img
                      src={selectedPoint.image}
                      alt={selectedPoint.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 font-thai">
                          {selectedPoint.name}
                        </h3>
                        {selectedPoint.verified && (
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                            ยืนยันแล้ว
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3 font-thai">
                        {selectedPoint.description}
                      </p>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600 font-thai">{selectedPoint.address}</span>
                        </div>
                        {selectedPoint.phone && (
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4 text-gray-500" />
                            <span className="text-gray-600">{selectedPoint.phone}</span>
                          </div>
                        )}
                        {selectedPoint.hours && (
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span className="text-gray-600 font-thai">{selectedPoint.hours}</span>
                          </div>
                        )}
                        {selectedPoint.rating && (
                          <div className="flex items-center space-x-2">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-gray-600">{selectedPoint.rating}/5</span>
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <button 
                          onClick={() => {
                            const url = `https://www.google.com/maps/dir/?api=1&destination=${selectedPoint.coordinates.lat},${selectedPoint.coordinates.lng}`;
                            window.open(url, '_blank');
                          }}
                          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-thai"
                        >
                          นำทาง
                        </button>
                        <button className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-thai">
                          รายละเอียด
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
