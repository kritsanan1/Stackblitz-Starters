
import React, { useState } from 'react';
import { Building, Star, MapPin, Phone, Clock, Heart, Filter, Search } from 'lucide-react';

interface Business {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  location: string;
  phone: string;
  hours: string;
  verified: boolean;
  featured: boolean;
}

const Businesses: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'ทั้งหมด',
    'ร้านอาหาร',
    'ที่พัก',
    'ของฝาก',
    'บริการ',
    'หัตถกรรม'
  ];

  const businesses: Business[] = [
    {
      id: '1',
      name: 'ร้านอาหารบ้านเก่า',
      category: 'ร้านอาหาร',
      description: 'อาหารผู้ไทยต้นตำรับ รสชาติแท้จากคุณยาย',
      image: '/api/placeholder/300/200',
      rating: 4.8,
      reviewCount: 126,
      location: 'หมู่ 3 ตำบลวังสามหมอ',
      phone: '042-123-456',
      hours: '06:00 - 20:00',
      verified: true,
      featured: true
    },
    {
      id: '2',
      name: 'โฮมสเตย์บ้านผู้ไทย',
      category: 'ที่พัก',
      description: 'พักค้างคืนในบ้านผู้ไทยแท้ เรียนรู้วิถีชีวิต',
      image: '/api/placeholder/300/200',
      rating: 4.9,
      reviewCount: 89,
      location: 'หมู่ 5 ตำบลวังสามหมอ',
      phone: '042-234-567',
      hours: '24 ชั่วโมง',
      verified: true,
      featured: true
    },
    {
      id: '3',
      name: 'ร้านผ้าไหมผู้ไทย',
      category: 'หัตถกรรม',
      description: 'ผ้าไหมทอมือแท้ ลายผู้ไทยดั้งเดิม',
      image: '/api/placeholder/300/200',
      rating: 4.7,
      reviewCount: 67,
      location: 'หมู่ 1 ตำบลวังสามหมอ',
      phone: '042-345-678',
      hours: '08:00 - 18:00',
      verified: true,
      featured: false
    }
  ];

  const filteredBusinesses = businesses.filter(business => {
    const matchesCategory = selectedCategory === 'ทั้งหมด' || business.category === selectedCategory;
    const matchesSearch = business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         business.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4 font-thai">
            ธุรกิจท้องถิ่น
          </h1>
          <p className="text-xl text-center opacity-90 font-thai">
            ค้นพบธุรกิจและบริการในชุมชนวังสามหมอ
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="ค้นหาธุรกิจ..."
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
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-thai"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Business Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBusinesses.map((business) => (
            <div key={business.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {business.featured && (
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 text-sm font-medium">
                  ⭐ แนะนำพิเศษ
                </div>
              )}
              
              <div className="relative">
                <img
                  src={business.image}
                  alt={business.name}
                  className="w-full h-48 object-cover"
                />
                {business.verified && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    ✓ ยืนยันแล้ว
                  </div>
                )}
                <button className="absolute top-2 left-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50">
                  <Heart className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900 font-thai">
                    {business.name}
                  </h3>
                  <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">
                    {business.category}
                  </span>
                </div>

                <p className="text-gray-600 mb-4 font-thai">
                  {business.description}
                </p>

                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(business.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600 font-thai">
                    {business.rating} ({business.reviewCount} รีวิว)
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="font-thai">{business.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    <span>{business.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="font-thai">{business.hours}</span>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-thai">
                    ดูรายละเอียด
                  </button>
                  <button className="flex-1 border border-primary-600 text-primary-600 py-2 px-4 rounded-lg hover:bg-primary-50 transition-colors font-thai">
                    ติดต่อ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBusinesses.length === 0 && (
          <div className="text-center py-12">
            <Building className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2 font-thai">
              ไม่พบธุรกิจ
            </h3>
            <p className="text-gray-500 font-thai">
              ลองเปลี่ยนคำค้นหาหรือหมวดหมู่
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Businesses;
