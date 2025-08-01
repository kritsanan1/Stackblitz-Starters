import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users, Building, Briefcase, DollarSign, BookOpen } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'วัฒนธรรมผู้ไทย',
      description: 'เรียนรู้ประวัติศาสตร์และวัฒนธรรมผู้ไทยผ่านเรื่องเล่าแบบโต้ตอบ',
      href: '/culture',
      color: 'bg-cultural-red',
    },
    {
      icon: BookOpen,
      title: 'ศูนย์การเรียนรู้',
      description: 'เรียนภาษาผู้ไทย หัตถกรรม และทดสอบความรู้',
      href: '/learning',
      color: 'bg-cultural-green',
    },
    {
      icon: Users,
      title: 'ชุมชน',
      description: 'เชื่อมต่อกับชุมชน ติดตามกิจกรรม และแบ่งปันประสบการณ์',
      href: '/community',
      color: 'bg-secondary-500',
    },
    {
      icon: Briefcase,
      title: 'หางาน',
      description: 'ค้นหาโอกาสการทำงานในพื้นที่วังสามหมอ',
      href: '/jobs',
      color: 'bg-primary-500',
    },
    {
      icon: Building,
      title: 'ธุรกิจท้องถิ่น',
      description: 'สำรวจร้านค้า ที่พัก และบริการในท้องถิ่น',
      href: '/businesses',
      color: 'bg-cultural-gold',
    },
    {
      icon: MapPin,
      title: 'แผนที่โต้ตอบ',
      description: 'สำรวจสถานที่น่าสนใจด้วยแผนที่แบบโต้ตอบ',
      href: '/map',
      color: 'bg-cultural-red',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-secondary-50 cultural-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-thai">
              ยินดีต้อนรับสู่
              <span className="block text-primary-600">วังสามหมอ</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-thai">
              ค้นพบความงามของวัฒนธรรมผู้ไทย สำรวจโอกาสการทำงาน 
              และสนับสนุนธุรกิจท้องถิ่นในอำเภอวังสามหมอ จังหวัดอุดรธานี
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/culture"
                className="btn-primary inline-flex items-center px-8 py-3 text-lg font-thai"
              >
                เริ่มสำรวจ
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/map"
                className="btn-secondary inline-flex items-center px-8 py-3 text-lg font-thai"
              >
                ดูแผนที่
                <MapPin className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-thai">
              สำรวจสิ่งที่วังสามหมอมีให้
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-thai">
              แอปพลิเคชันครบครันสำหรับการท่องเที่ยวและการใช้ชีวิตในวังสามหมอ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.href}
                  className="group card hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thai">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4 font-thai">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-primary-600 group-hover:text-primary-700 font-medium">
                    <span className="font-thai">เรียนรู้เพิ่มเติม</span>
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600 font-thai">เรื่องเล่าวัฒนธรรม</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">100+</div>
              <div className="text-gray-600 font-thai">โอกาสการทำงาน</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">200+</div>
              <div className="text-gray-600 font-thai">ธุรกิจท้องถิ่น</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">25+</div>
              <div className="text-gray-600 font-thai">สถานที่น่าสนใจ</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-thai">
            พร้อมที่จะเริ่มต้นการเดินทางแล้วหรือยัง?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto font-thai">
            เข้าร่วมชุมชนของเราและค้นพบสิ่งมหัศจรรย์ของวังสามหมอ
          </p>
          <Link
            to="/culture"
            className="inline-flex items-center px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-200 font-thai"
          >
            เริ่มสำรวจตอนนี้
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;