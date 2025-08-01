
import React, { useState } from 'react';
import { Tag, TrendingUp, TrendingDown, AlertCircle, Calendar, Filter } from 'lucide-react';

interface PriceItem {
  id: string;
  name: string;
  category: string;
  currentPrice: number;
  previousPrice: number;
  unit: string;
  lastUpdated: string;
  trend: 'up' | 'down' | 'stable';
  source: string;
  discount?: {
    percentage: number;
    validUntil: string;
  };
}

const Pricing: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');

  const categories = [
    'ทั้งหมด',
    'อาหาร',
    'ผลิตภัณฑ์เกษตร',
    'หัตถกรรม',
    'บริการ',
    'ที่พัก'
  ];

  const priceData: PriceItem[] = [
    {
      id: '1',
      name: 'ข้าวหอมมะลิ',
      category: 'ผลิตภัณฑ์เกษตร',
      currentPrice: 45,
      previousPrice: 42,
      unit: 'กิโลกรัม',
      lastUpdated: '2024-01-15',
      trend: 'up',
      source: 'ตลาดสด วังสามหมอ'
    },
    {
      id: '2',
      name: 'ผ้าไหมผู้ไทย',
      category: 'หัตถกรรม',
      currentPrice: 1200,
      previousPrice: 1500,
      unit: 'หลา',
      lastUpdated: '2024-01-14',
      trend: 'down',
      source: 'กลุ่มทอผ้าไหม',
      discount: {
        percentage: 20,
        validUntil: '2024-02-15'
      }
    },
    {
      id: '3',
      name: 'ส้มโอวังสามหมอ',
      category: 'ผลิตภัณฑ์เกษตร',
      currentPrice: 25,
      previousPrice: 25,
      unit: 'กิโลกรัม',
      lastUpdated: '2024-01-15',
      trend: 'stable',
      source: 'สวนเกษตรกร'
    },
    {
      id: '4',
      name: 'อาหารผู้ไทยชุด',
      category: 'อาหาร',
      currentPrice: 120,
      previousPrice: 110,
      unit: 'ชุด',
      lastUpdated: '2024-01-14',
      trend: 'up',
      source: 'ร้านอาหารบ้านเก่า'
    },
    {
      id: '5',
      name: 'โฮมสเตย์',
      category: 'ที่พัก',
      currentPrice: 800,
      previousPrice: 800,
      unit: 'คืน/ห้อง',
      lastUpdated: '2024-01-13',
      trend: 'stable',
      source: 'โฮมสเตย์บ้านผู้ไทย'
    },
    {
      id: '6',
      name: 'นวดแผนไทย',
      category: 'บริการ',
      currentPrice: 300,
      previousPrice: 280,
      unit: 'ชั่วโมง',
      lastUpdated: '2024-01-15',
      trend: 'up',
      source: 'สปาผู้ไทย'
    }
  ];

  const filteredPrices = priceData.filter(item => 
    selectedCategory === 'ทั้งหมด' || item.category === selectedCategory
  );

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-green-500" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-red-500';
      case 'down':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  const calculatePriceChange = (current: number, previous: number) => {
    const change = current - previous;
    const percentage = previous !== 0 ? (change / previous) * 100 : 0;
    return { change, percentage };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4 font-thai">
            ราคาสินค้าและบริการ
          </h1>
          <p className="text-xl text-center opacity-90 font-thai">
            ติดตามราคาสินค้าและบริการในชุมชนวังสามหมอ
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filter and Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-thai"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <AlertCircle className="w-4 h-4" />
              <span className="font-thai">อัพเดทล่าสุด: วันนี้</span>
            </div>
          </div>
        </div>

        {/* Price Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrices.map((item) => {
            const { change, percentage } = calculatePriceChange(item.currentPrice, item.previousPrice);
            
            return (
              <div key={item.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                {item.discount && (
                  <div className="bg-red-100 border border-red-200 rounded-lg p-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-red-700 font-semibold font-thai">
                        ลดราคา {item.discount.percentage}%
                      </span>
                      <Tag className="w-4 h-4 text-red-500" />
                    </div>
                    <p className="text-sm text-red-600 mt-1 font-thai">
                      ใช้ได้ถึง: {new Date(item.discount.validUntil).toLocaleDateString('th-TH')}
                    </p>
                  </div>
                )}

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 font-thai">
                      {item.name}
                    </h3>
                    <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">
                      {item.category}
                    </span>
                  </div>
                  {getTrendIcon(item.trend)}
                </div>

                <div className="mb-4">
                  <div className="flex items-end space-x-2">
                    <span className="text-3xl font-bold text-gray-900">
                      ฿{item.currentPrice.toLocaleString()}
                    </span>
                    <span className="text-gray-500 font-thai">
                      /{item.unit}
                    </span>
                  </div>
                  
                  {change !== 0 && (
                    <div className={`flex items-center space-x-1 mt-1 ${getTrendColor(item.trend)}`}>
                      <span className="text-sm font-medium">
                        {change > 0 ? '+' : ''}฿{change.toLocaleString()}
                      </span>
                      <span className="text-sm">
                        ({percentage > 0 ? '+' : ''}{percentage.toFixed(1)}%)
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center justify-between">
                    <span className="font-thai">แหล่งข้อมูล:</span>
                    <span className="font-thai">{item.source}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-thai">อัพเดท:</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(item.lastUpdated).toLocaleDateString('th-TH')}</span>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-thai">
                  ดูประวัติราคา
                </button>
              </div>
            );
          })}
        </div>

        {filteredPrices.length === 0 && (
          <div className="text-center py-12">
            <Tag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2 font-thai">
              ไม่พบข้อมูลราคา
            </h3>
            <p className="text-gray-500 font-thai">
              ลองเปลี่ยนหมวดหมู่ที่เลือก
            </p>
          </div>
        )}

        {/* Price Alert Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 font-thai">
            แจ้งเตือนราคา
          </h2>
          <p className="text-gray-600 mb-4 font-thai">
            ติดตามการเปลี่ยนแปลงราคาสินค้าที่คุณสนใจ
          </p>
          <button className="bg-secondary-600 text-white py-2 px-6 rounded-lg hover:bg-secondary-700 transition-colors font-thai">
            ตั้งค่าการแจ้งเตือน
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
