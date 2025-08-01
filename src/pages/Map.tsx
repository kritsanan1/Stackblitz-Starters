
import React, { useState } from 'react';
import { MapPin, Navigation, Search, Filter, Info, Phone, Clock, Star } from 'lucide-react';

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

  const mapPoints: MapPoint[] = [
    {
      id: '1',
      name: 'วัดวังสามหมอ',
      category: 'ศาสนสถาน',
      description: 'วัดเก่าแก่ที่มีประวัติศาสตร์ยาวนาน เป็นศูนย์กลางวัฒนธรรมผู้ไทย',
      coordinates: { lat: 17.4167, lng: 103.0333 },
      address: 'หมู่ 1 ตำบลวังสามหมอ อำเภอวังสามหมอ',
      hours: '05:00 - 18:00',
      rating: 4.8,
      image: '/api/placeholder/300/200',
      verified: true
    },
    {
      id: '2',
      name: 'ตลาดสดวังสามหมอ',
      category: 'ตลาด',
      description: 'ตลาดสดที่มีสินค้าท้องถิ่นและอาหารผู้ไทยแท้',
      coordinates: { lat: 17.4200, lng: 103.0300 },
      address: 'หมู่ 2 ตำบลวังสามหมอ อำเภอวังสามหมอ',
      hours: '05:00 - 12:00',
      rating: 4.5,
      image: '/api/placeholder/300/200',
      verified: true
    },
    {
      id: '3',
      name: 'พิพิธภัณฑ์ผู้ไทย',
      category: 'วัฒนธรรม',
      description: 'จัดแสดงวัฒนธรรม ประเพณี และวิถีชีวิตของชาวผู้ไทย',
      coordinates: { lat: 17.4180, lng: 103.0350 },
      address: 'หมู่ 3 ตำบลวังสามหมอ อำเภอวังสามหมอ',
      phone: '042-123-456',
      hours: '08:00 - 16:00',
      rating: 4.9,
      image: '/api/placeholder/300/200',
      verified: true
    },
    {
      id: '4',
      name: 'ร้านอาหารบ้านเก่า',
      category: 'ร้านอาหาร',
      description: 'อาหารผู้ไทยต้นตำรับ รสชาติแท้จากคุณยาย',
      coordinates: { lat: 17.4150, lng: 103.0320 },
      address: 'หมู่ 3 ตำบลวังสามหมอ อำเภอวังสามหมอ',
      phone: '042-234-567',
      hours: '06:00 - 20:00',
      rating: 4.7,
      image: '/api/placeholder/300/200',
      verified: true
    },
    {
      id: '5',
      name: 'โฮมสเตย์บ้านผู้ไทย',
      category: 'ที่พัก',
      description: 'พักค้างคืนในบ้านผู้ไทยแท้ เรียนรู้วิถีชีวิต',
      coordinates: { lat: 17.4220, lng: 103.0280 },
      address: 'หมู่ 5 ตำบลวังสามหมอ อำเภอวังสามหมอ',
      phone: '042-345-678',
      hours: '24 ชั่วโมง',
      rating: 4.9,
      image: '/api/placeholder/300/200',
      verified: true
    }
  ];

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
              {/* Map Placeholder */}
              <div className="relative h-96 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2 font-thai">
                    แผนที่โต้ตอบ
                  </h3>
                  <p className="text-gray-600 font-thai">
                    แผนที่จริงจะแสดงที่นี่เมื่อเชื่อมต่อ API
                  </p>
                </div>
                
                {/* Mock Map Points */}
                <div className="absolute inset-0">
                  {filteredPoints.map((point, index) => (
                    <div
                      key={point.id}
                      className={`absolute w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                        selectedPoint?.id === point.id
                          ? 'bg-red-500 scale-125'
                          : 'bg-primary-500 hover:scale-110'
                      } transition-transform`}
                      style={{
                        left: `${20 + (index * 15)}%`,
                        top: `${30 + (index * 10)}%`
                      }}
                      onClick={() => setSelectedPoint(point)}
                    >
                      <MapPin className="w-3 h-3 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Controls */}
              <div className="p-4 border-t">
                <div className="flex items-center justify-between">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-thai">
                    <Navigation className="w-4 h-4" />
                    <span>นำทาง</span>
                  </button>
                  <div className="flex space-x-2">
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <span className="text-lg">+</span>
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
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
                        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-thai">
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
