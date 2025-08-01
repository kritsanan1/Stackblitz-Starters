
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Search, Filter, Info, Phone, Clock, Star, Route } from 'lucide-react';
import { mapService } from '../lib/supabase';
import { MapboxService, MapboxPlace, MapboxRoute } from '../services/mapboxService';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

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
  const [searchResults, setSearchResults] = useState<MapboxPlace[]>([]);
  const [currentRoute, setCurrentRoute] = useState<MapboxRoute | null>(null);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const routeSourceId = 'route-source';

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

  // Initialize Mapbox
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Set Mapbox access token
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || '';

    // Create map
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [103.0333, 17.4167], // Wang Sam Mo coordinates
      zoom: 13,
      language: 'th'
    });

    // Add navigation controls
    map.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Add geolocate control
    const geolocate = new mapboxgl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true
      },
      trackUserLocation: true,
      showUserHeading: true
    });

    map.addControl(geolocate, 'top-right');

    // Handle geolocation
    geolocate.on('geolocate', (e) => {
      setUserLocation([e.coords.longitude, e.coords.latitude]);
    });

    mapRef.current = map;

    return () => {
      map.remove();
    };
  }, []);

  // Fetch map points from Supabase
  useEffect(() => {
    const fetchMapPoints = async () => {
      try {
        setLoading(true);
        const points = await mapService.getAllPoints();
        const transformedPoints: MapPoint[] = points.map(point => ({
          id: point.id,
          name: point.name,
          category: point.category,
          description: point.description,
          coordinates: point.coordinates,
          address: point.address,
          image: point.image_url,
          verified: true,
          rating: Math.random() * 2 + 3 // Mock rating
        }));
        setMapPoints(transformedPoints);
      } catch (err) {
        setError('ไม่สามารถโหลดข้อมูลแผนที่ได้');
        console.error('Error fetching map points:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMapPoints();
  }, []);

  // Add markers to map
  useEffect(() => {
    if (!mapRef.current || mapPoints.length === 0) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    mapPoints.forEach(point => {
      const marker = new mapboxgl.Marker({
        color: '#DC2626'
      })
        .setLngLat([point.coordinates.lng, point.coordinates.lat])
        .setPopup(new mapboxgl.Popup().setHTML(`
          <div class="p-2">
            <h3 class="font-semibold text-sm">${point.name}</h3>
            <p class="text-xs text-gray-600">${point.category}</p>
            <p class="text-xs mt-1">${point.description}</p>
          </div>
        `))
        .addTo(mapRef.current!);

      marker.getElement().addEventListener('click', () => {
        setSelectedPoint(point);
      });

      markersRef.current.push(marker);
    });
  }, [mapPoints]);

  // Search places using Mapbox Edge Function
  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setSearching(true);
      const proximity: [number, number] = userLocation || [103.0333, 17.4167];
      const results = await MapboxService.searchPlaces(query, proximity, 10);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      setError('ไม่สามารถค้นหาสถานที่ได้');
    } finally {
      setSearching(false);
    }
  };

  // Get directions using Mapbox Edge Function
  const getDirections = async (destination: [number, number]) => {
    if (!userLocation) {
      alert('กรุณาอนุญาตการเข้าถึงตำแหน่งเพื่อใช้การนำทาง');
      return;
    }

    try {
      setLoading(true);
      const route = await MapboxService.getDirections(userLocation, destination);
      setCurrentRoute(route);

      // Add route to map
      if (mapRef.current) {
        const map = mapRef.current;

        // Remove existing route
        if (map.getSource(routeSourceId)) {
          map.removeLayer('route-layer');
          map.removeSource(routeSourceId);
        }

        // Add new route
        map.addSource(routeSourceId, {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: route.geometry
          }
        });

        map.addLayer({
          id: 'route-layer',
          type: 'line',
          source: routeSourceId,
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': '#3B82F6',
            'line-width': 5,
            'line-opacity': 0.8
          }
        });

        // Fit map to route
        const coordinates = route.geometry.coordinates;
        const bounds = coordinates.reduce((bounds: mapboxgl.LngLatBounds, coord: [number, number]) => {
          return bounds.extend(coord);
        }, new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]));

        map.fitBounds(bounds, { padding: 50 });
      }
    } catch (error) {
      console.error('Directions error:', error);
      setError('ไม่สามารถหาเส้นทางได้');
    } finally {
      setLoading(false);
    }
  };

  // Filter points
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
            ค้นหาสถานที่สำคัญและแหล่งท่องเที่ยวด้วย Mapbox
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
                  <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${searching ? 'text-primary-500 animate-spin' : 'text-gray-400'}`} />
                  <input
                    type="text"
                    placeholder="ค้นหาสถานที่..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      handleSearch(e.target.value);
                    }}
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

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm">
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-gray-900 font-thai">
                    ผลการค้นหา ({searchResults.length})
                  </h3>
                </div>
                <div className="space-y-2 p-4 max-h-48 overflow-y-auto">
                  {searchResults.map((place) => (
                    <div
                      key={place.id}
                      className="p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 border border-gray-200"
                      onClick={() => {
                        if (mapRef.current) {
                          mapRef.current.flyTo({
                            center: [place.coordinates.lng, place.coordinates.lat],
                            zoom: 15
                          });
                        }
                      }}
                    >
                      <h4 className="font-medium text-gray-900 font-thai">
                        {place.name}
                      </h4>
                      <p className="text-sm text-gray-600 font-thai">
                        {place.address}
                      </p>
                      <p className="text-xs text-primary-600">
                        {place.category}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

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
                    onClick={() => {
                      setSelectedPoint(point);
                      if (mapRef.current) {
                        mapRef.current.flyTo({
                          center: [point.coordinates.lng, point.coordinates.lat],
                          zoom: 15
                        });
                      }
                    }}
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
                              {point.rating.toFixed(1)}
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
              {/* Mapbox Container */}
              <div 
                ref={mapContainerRef}
                className="relative h-96"
                style={{ minHeight: '400px' }}
              >
                {loading && (
                  <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-primary-500 mx-auto mb-2 animate-pulse" />
                      <p className="text-gray-600 font-thai">กำลังโหลดแผนที่...</p>
                    </div>
                  </div>
                )}
                {error && (
                  <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-red-500 mx-auto mb-2" />
                      <p className="text-red-600 font-thai">{error}</p>
                      <button 
                        onClick={() => {
                          setError(null);
                          setLoading(true);
                          // Retry logic here
                        }}
                        className="mt-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-thai"
                      >
                        ลองใหม่
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Route Information */}
              {currentRoute && (
                <div className="p-4 border-t bg-blue-50">
                  <div className="flex items-center space-x-4">
                    <Route className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-blue-900 font-thai">
                        ระยะทาง: {MapboxService.formatDistance(currentRoute.distance)}
                      </p>
                      <p className="text-sm text-blue-700 font-thai">
                        เวลา: {MapboxService.formatDuration(currentRoute.duration)}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setCurrentRoute(null);
                        if (mapRef.current && mapRef.current.getSource(routeSourceId)) {
                          mapRef.current.removeLayer('route-layer');
                          mapRef.current.removeSource(routeSourceId);
                        }
                      }}
                      className="ml-auto px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 font-thai"
                    >
                      ลบเส้นทาง
                    </button>
                  </div>
                </div>
              )}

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
                            <span className="text-gray-600">{selectedPoint.rating.toFixed(1)}/5</span>
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <button 
                          onClick={() => getDirections([selectedPoint.coordinates.lng, selectedPoint.coordinates.lat])}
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
