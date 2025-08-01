import React from 'react';
import { MapPin, Clock, DollarSign, Building, Search, Filter } from 'lucide-react';

const Jobs: React.FC = () => {
  // Mock data - will be replaced with Supabase data
  const jobs = [
    {
      id: '1',
      title: 'ไกด์นำเที่ยวท้องถิ่น',
      company: 'บริษัท ท่องเที่ยววังสามหมอ จำกัด',
      location: 'วังสามหมอ, อุดรธานี',
      salary: '15,000 - 25,000 บาท',
      type: 'งานประจำ',
      posted: '2 วันที่แล้ว',
      description: 'รับสมัครไกด์นำเที่ยวที่มีความรู้เกี่ยวกับวัฒนธรรมผู้ไทยและสถานที่ท่องเที่ยวในพื้นที่',
      requirements: ['มีความรู้เกี่ยวกับวัฒนธรรมผู้ไทย', 'สามารถสื่อสารภาษาอังกฤษได้', 'มีบุคลิกดี'],
    },
    {
      id: '2',
      title: 'ช่างทอผ้าไหม',
      company: 'กลุ่มทอผ้าไหมผู้ไทย',
      location: 'วังสามหมอ, อุดรธานี',
      salary: '12,000 - 20,000 บาท',
      type: 'งานประจำ',
      posted: '5 วันที่แล้ว',
      description: 'รับสมัครช่างทอผ้าไหมที่มีประสบการณ์ในการทอผ้าไหมแบบดั้งเดิม',
      requirements: ['มีประสบการณ์การทอผ้าไหม', 'ใส่ใจในรายละเอียด', 'รักงานหัตถกรรม'],
    },
    {
      id: '3',
      title: 'พนักงานขายของที่ระลึก',
      company: 'ร้านของฝากวังสามหมอ',
      location: 'วังสามหมอ, อุดรธานี',
      salary: '10,000 - 15,000 บาท',
      type: 'งานประจำ',
      posted: '1 สัปดาห์ที่แล้ว',
      description: 'รับสมัครพนักงานขายของที่ระลึกและผลิตภัณฑ์ท้องถิ่น',
      requirements: ['มีประสบการณ์การขาย', 'บุคลิกดี', 'สามารถทำงานเป็นทีมได้'],
    },
    {
      id: '4',
      title: 'เชฟอาหารผู้ไทย',
      company: 'ร้านอาหารบ้านผู้ไทย',
      location: 'วังสามหมอ, อุดรธานี',
      salary: '18,000 - 30,000 บาท',
      type: 'งานประจำ',
      posted: '3 วันที่แล้ว',
      description: 'รับสมัครเชฟที่มีความเชี่ยวชาญในการทำอาหารผู้ไทยแบบดั้งเดิม',
      requirements: ['มีประสบการณ์ทำอาหารผู้ไทย', 'รู้สูตรอาหารดั้งเดิม', 'สามารถสอนงานได้'],
    },
    {
      id: '5',
      title: 'พนักงานต้อนรับ - โฮมสเตย์',
      company: 'โฮมสเตย์ผู้ไทยแท้',
      location: 'วังสามหมอ, อุดรธานี',
      salary: '12,000 - 18,000 บาท',
      type: 'งานประจำ',
      posted: '4 วันที่แล้ว',
      description: 'รับสมัครพนักงานต้อนรับนักท่องเที่ยวในโฮมสเตย์',
      requirements: ['สื่อสารได้ดี', 'มีใจรักการบริการ', 'รู้จักวัฒนธรรมท้องถิ่น'],
    },
    {
      id: '6',
      title: 'ช่างภาพและวิดีโอ',
      company: 'สตูดิโอภาพวังสามหมอ',
      location: 'วังสามหมอ, อุดรธานี',
      salary: '15,000 - 25,000 บาท',
      type: 'งานประจำ',
      posted: '6 วันที่แล้ว',
      description: 'รับสมัครช่างภาพและวิดีโอสำหรับงานท่องเที่ยวและวัฒนธรรม',
      requirements: ['มีประสบการณ์ถ่ายภาพ', 'ใช้โปรแกรมตัดต่อได้', 'มีอุปกรณ์ถ่ายภาพ'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-thai">
              หางานในวังสามหมอ
            </h1>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto font-thai">
              ค้นหาโอกาสการทำงานที่น่าสนใจในพื้นที่วังสามหมอ 
              ร่วมเป็นส่วนหนึ่งในการพัฒนาชุมชนและอนุรักษ์วัฒนธรรมผู้ไทย
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="ค้นหางาน..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-thai"
              />
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-thai">
                <option>ทุกประเภทงาน</option>
                <option>ท่องเที่ยว</option>
                <option>หัตถกรรม</option>
                <option>อาหาร</option>
                <option>บริการ</option>
              </select>
              <button className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200 flex items-center font-thai">
                <Filter className="w-4 h-4 mr-2" />
                กรอง
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200 font-thai">
                      {job.title}
                    </h3>
                    <div className="flex items-center text-gray-600 mt-1">
                      <Building className="w-4 h-4 mr-2" />
                      <span className="font-thai">{job.company}</span>
                    </div>
                  </div>
                  <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium font-thai">
                    {job.type}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="font-thai">{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span className="font-thai">{job.salary}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="font-thai">{job.posted}</span>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2 font-thai">
                  {job.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2 font-thai">คุณสมบัติ:</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.slice(0, 2).map((req, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm font-thai"
                      >
                        {req}
                      </span>
                    ))}
                    {job.requirements.length > 2 && (
                      <span className="text-gray-500 text-sm font-thai">
                        +{job.requirements.length - 2} เพิ่มเติม
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-primary-500 text-white py-2 px-4 rounded-lg hover:bg-primary-600 transition-colors duration-200 font-thai">
                    สมัครงาน
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-thai">
                    บันทึก
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-thai">
            ไม่พบงานที่ต้องการ?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto font-thai">
            สร้างโปรไฟล์และให้นายจ้างติดต่อคุณเอง
          </p>
          <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200 font-thai">
            สร้างโปรไฟล์
          </button>
        </div>
      </section>
    </div>
  );
};

export default Jobs;