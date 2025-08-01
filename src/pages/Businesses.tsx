
import React, { useState, useEffect } from 'react'
import { Star, MapPin, Phone, Globe, Clock, Search, Filter } from 'lucide-react'
import { businessService } from '../lib/supabase'

interface BusinessWithReviews {
  id: string
  name: string
  description: string
  category: string
  address: string
  phone: string
  email: string
  website: string
  hours: any
  image_urls: string[]
  verified: boolean
  featured: boolean
  owner_id: string
  created_at: string
  updated_at: string
  reviews: Array<{
    rating: number
    comment: string
    created_at: string
  }>
}

const Businesses: React.FC = () => {
  const [businesses, setBusinesses] = useState<BusinessWithReviews[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { value: 'all', label: 'ทั้งหมด' },
    { value: 'restaurant', label: 'ร้านอาหาร' },
    { value: 'accommodation', label: 'ที่พัก' },
    { value: 'crafts', label: 'หัตถกรรม' },
    { value: 'services', label: 'บริการ' },
    { value: 'products', label: 'สินค้า' },
    { value: 'market', label: 'ตลาด' }
  ]

  useEffect(() => {
    loadBusinesses()
  }, [selectedCategory])

  const loadBusinesses = async () => {
    try {
      setLoading(true)
      const data = selectedCategory === 'all' 
        ? await businessService.getAll()
        : await businessService.getByCategory(selectedCategory as any)
      setBusinesses(data as BusinessWithReviews[])
    } catch (err) {
      setError('ไม่สามารถโหลดข้อมูลธุรกิจได้ กรุณาลองใหม่อีกครั้ง')
      console.error('Error loading businesses:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredBusinesses = businesses.filter(business =>
    business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    business.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const calculateAverageRating = (reviews: any[]) => {
    if (!reviews || reviews.length === 0) return 0
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
    return sum / reviews.length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 font-thai">กำลังโหลดข้อมูลธุรกิจ...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
            <button 
              onClick={loadBusinesses}
              className="mt-4 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
            >
              ลองใหม่
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 font-thai">
            ธุรกิจใน<span className="text-green-600">วังสามหมอ</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-thai">
            ค้นพบธุรกิจท้องถิ่นที่น่าสนใจ สนับสนุนเศรษฐกิจชุมชนและสัมผัสกับวัฒนธรรมแท้
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="ค้นหาธุรกิจ ร้านค้า หรือบริการ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent font-thai"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent font-thai appearance-none"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 font-thai">
            พบ {filteredBusinesses.length} ธุรกิจ{selectedCategory !== 'all' && ` ในหมวด${categories.find(c => c.value === selectedCategory)?.label}`}
          </p>
        </div>

        {/* Business Listings */}
        {filteredBusinesses.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏪</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thai">ไม่พบธุรกิจที่ตรงกับเงื่อนไข</h3>
            <p className="text-gray-600 font-thai">ลองเปลี่ยนคำค้นหาหรือหมวดหมู่</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBusinesses.map((business) => {
              const averageRating = calculateAverageRating(business.reviews)
              const reviewCount = business.reviews?.length || 0

              return (
                <div
                  key={business.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden border border-gray-100"
                >
                  <div className="relative">
                    <img
                      src={business.image_urls?.[0] || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'}
                      alt={business.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium font-thai ${
                        business.featured 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {categories.find(c => c.value === business.category)?.label || business.category}
                      </span>
                      {business.verified && (
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium font-thai">
                          ✓ ยืนยันแล้ว
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thai">
                      {business.name}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2 font-thai">
                      {business.description}
                    </p>

                    <div className="flex items-center mb-2">
                      <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600 font-thai">{business.address}</span>
                    </div>

                    {business.phone && (
                      <div className="flex items-center mb-2">
                        <Phone className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-600 font-thai">{business.phone}</span>
                      </div>
                    )}

                    {business.website && (
                      <div className="flex items-center mb-4">
                        <Globe className="h-4 w-4 text-gray-400 mr-2" />
                        <a 
                          href={business.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-800 font-thai"
                        >
                          เว็บไซต์
                        </a>
                      </div>
                    )}

                    {reviewCount > 0 && (
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.floor(averageRating)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="ml-2 text-sm text-gray-600 font-thai">
                            ({reviewCount} รีวิว)
                          </span>
                        </div>
                      </div>
                    )}

                    <button className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 font-thai">
                      ดูรายละเอียด
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Businesses
