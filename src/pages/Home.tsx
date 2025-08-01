
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Briefcase, Building2, GraduationCap, Users, Star } from 'lucide-react';
import Card from '../components/UI/Card';

const Home: React.FC = () => {
  // Mock data for featured content
  const featuredSites = [
    {
      id: '1',
      title: 'วัดพระแก้ว',
      description: 'วัดที่สวยงามและมีประวัติศาสตร์อันยาวนาน เป็นสถานที่ท่องเที่ยวที่สำคัญของวังสามหมอ',
      image: '/api/placeholder/300/200',
      location: 'วังสามหมอ',
      rating: 4.8
    },
    {
      id: '2',
      title: 'ตลาดโบราณวังสามหมอ',
      description: 'ตลาดประจำท้องถิ่นที่มีของกินและของใช้แบบดั้งเดิม',
      image: '/api/placeholder/300/200',
      location: 'วังสามหมอ',
      rating: 4.5
    },
    {
      id: '3',
      title: 'พิพิธภัณฑ์ท้องถิ่น',
      description: 'เรียนรู้ประวัติศาสตร์และวัฒนธรรมของวังสามหมอ',
      image: '/api/placeholder/300/200',
      location: 'วังสามหมอ',
      rating: 4.6
    }
  ];

  const recentJobs = [
    {
      id: '1',
      title: 'ไกด์นำเที่ยว',
      description: 'รับสมัครไกด์นำเที่ยวมีประสบการณ์',
      location: 'วังสามหมอ',
      salary: 'THB 15,000-25,000'
    },
    {
      id: '2',
      title: 'พนักงานโรงแรม',
      description: 'รับสมัครพนักงานต้อนรับ',
      location: 'วังสามหมอ',
      salary: 'THB 18,000-22,000'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 text-white py-20 px-4 cultural-pattern">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-thai">
            ยินดีต้อนรับสู่วังสามหมอ
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-thai max-w-3xl mx-auto">
            ค้นพบวัฒนธรรม หางาน และเชื่อมต่อกับชุมชนท้องถิ่น
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/culture" className="btn-secondary text-lg px-8 py-3 font-thai">
              สำรวจวัฒนธรรม
            </Link>
            <Link to="/jobs" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 font-thai">
              หางาน
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-thai text-gray-900">
            เริ่มต้นการเดินทางของคุณ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/culture" className="group">
              <div className="card text-center hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                  <MapPin className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-thai">วัฒนธรรม</h3>
                <p className="text-gray-600 font-thai">สำรวจสถานที่ท่องเที่ยวและประวัติศาสตร์</p>
              </div>
            </Link>

            <Link to="/jobs" className="group">
              <div className="card text-center hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary-200 transition-colors">
                  <Briefcase className="w-8 h-8 text-secondary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-thai">งาน</h3>
                <p className="text-gray-600 font-thai">ค้นหาโอกาสในการทำงาน</p>
              </div>
            </Link>

            <Link to="/businesses" className="group">
              <div className="card text-center hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <div className="w-16 h-16 bg-cultural-gold bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-opacity-30 transition-colors">
                  <Building2 className="w-8 h-8 text-cultural-gold" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-thai">ธุรกิจ</h3>
                <p className="text-gray-600 font-thai">ค้นหาร้านค้าและบริการ</p>
              </div>
            </Link>

            <Link to="/learning" className="group">
              <div className="card text-center hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <div className="w-16 h-16 bg-cultural-green bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-opacity-30 transition-colors">
                  <GraduationCap className="w-8 h-8 text-cultural-green" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-thai">เรียนรู้</h3>
                <p className="text-gray-600 font-thai">ฝึกอบรมและพัฒนาทักษะ</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Cultural Sites */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold font-thai text-gray-900">
              สถานที่ท่องเที่ยวแนะนำ
            </h2>
            <Link to="/culture" className="text-primary-600 hover:text-primary-700 font-semibold font-thai">
              ดูทั้งหมด →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSites.map((site) => (
              <Card
                key={site.id}
                title={site.title}
                description={site.description}
                image={site.image}
                location={site.location}
                rating={site.rating}
                onClick={() => {/* Navigate to site detail */}}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Jobs */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold font-thai text-gray-900">
              งานล่าสุด
            </h2>
            <Link to="/jobs" className="text-primary-600 hover:text-primary-700 font-semibold font-thai">
              ดูทั้งหมด →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentJobs.map((job) => (
              <div key={job.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
                <h3 className="text-xl font-semibold mb-2 font-thai">{job.title}</h3>
                <p className="text-gray-600 mb-3 font-thai">{job.description}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span className="font-thai">{job.location}</span>
                  </div>
                  <span className="font-semibold text-primary-600 font-thai">{job.salary}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-thai text-gray-900">
            ชุมชนของเรา
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="card">
              <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
              <p className="text-gray-600 font-thai">สถานที่ท่องเที่ยว</p>
            </div>
            <div className="card">
              <div className="text-3xl font-bold text-secondary-600 mb-2">200+</div>
              <p className="text-gray-600 font-thai">โอกาสในการทำงาน</p>
            </div>
            <div className="card">
              <div className="text-3xl font-bold text-cultural-gold mb-2">150+</div>
              <p className="text-gray-600 font-thai">ธุรกิจท้องถิ่น</p>
            </div>
            <div className="card">
              <div className="text-3xl font-bold text-cultural-green mb-2">1000+</div>
              <p className="text-gray-600 font-thai">สมาชิกชุมชน</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
