import React from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="h-8 w-8 text-green-400" />
              <span className="text-xl font-bold">วังสามหมอ</span>
            </div>
            <p className="text-gray-300 mb-4">
              แพลตฟอร์มการท่องเที่ยวเชิงวัฒนธรรมที่เชื่อมโยงชุมชนและนักท่องเที่ยว
              เพื่อการเรียนรู้และประสบการณ์ที่ยั่งยีน
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">ลิงก์ด่วน</h3>
            <ul className="space-y-2">
              <li><a href="/culture" className="text-gray-300 hover:text-white">วัฒนธรรม</a></li>
              <li><a href="/jobs" className="text-gray-300 hover:text-white">งาน</a></li>
              <li><a href="/businesses" className="text-gray-300 hover:text-white">ธุรกิจ</a></li>
              <li><a href="/map" className="text-gray-300 hover:text-white">แผนที่</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">ติดต่อเราา</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-gray-300">02-123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-gray-300">info@wangsammo.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-300">
            © 2024 วังสามหมอ. สงวนลิขสิทธิ์.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer