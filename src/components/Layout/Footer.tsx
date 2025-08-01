import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="ml-2 text-xl font-bold font-thai">
                ที่นี่ วังสามหมอ - Tourderwang
              </span>
            </div>
            <p className="text-gray-300 mb-4 font-thai">
              แอปพลิเคชันส่งเสริมการท่องเที่ยวและวัฒนธรรมผู้ไทย
              ในอำเภอวังสามหมอ จังหวัดอุดรธานี
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-thai">ลิงก์ด่วน</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/culture"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-200 font-thai"
                >
                  วัฒนธรรมผู้ไทย
                </a>
              </li>
              <li>
                <a
                  href="/jobs"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-200 font-thai"
                >
                  หางาน
                </a>
              </li>
              <li>
                <a
                  href="/businesses"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-200 font-thai"
                >
                  ธุรกิจท้องถิ่น
                </a>
              </li>
              <li>
                <a
                  href="/map"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-200 font-thai"
                >
                  แผนที่
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-thai">ติดต่อเรา</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-primary-400 mr-2" />
                <span className="text-gray-300 text-sm font-thai">
                  อำเภอวังสามหมอ จังหวัดอุดรธานี
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-primary-400 mr-2" />
                <span className="text-gray-300 text-sm">042-XXX-XXXX</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-primary-400 mr-2" />
                <span className="text-gray-300 text-sm">info@tourderwang.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm font-thai">
            © 2024 ที่นี่ วังสามหมอ - Tourderwang. สงวนลิขสิทธิ์.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;