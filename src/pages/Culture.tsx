import React from 'react';
import { BookOpen, Clock, Eye } from 'lucide-react';

const Culture: React.FC = () => {
  // Mock data - will be replaced with Supabase data
  const culturalStories = [
    {
      id: '1',
      title: 'ประวัติความเป็นมาของผู้ไทย',
      excerpt: 'เรียนรู้เกี่ยวกับต้นกำเนิดและการอพยพของชาวผู้ไทยสู่ดินแดนวังสามหมอ',
      image: 'https://images.pexels.com/photos/2325447/pexels-photo-2325447.jpeg',
      readTime: '5 นาที',
      views: 1250,
      category: 'ประวัติศาสตร์',
    },
    {
      id: '2',
      title: 'ประเพณีและพิธีกรรมผู้ไทย',
      excerpt: 'ค้นพบประเพณีที่สืบทอดมาจากบรรพบุรุษและยังคงปฏิบัติสืบต่อกันมา',
      image: 'https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg',
      readTime: '7 นาที',
      views: 980,
      category: 'ประเพณี',
    },
    {
      id: '3',
      title: 'ผ้าไหมผู้ไทย: ศิลปะแห่งการทอ',
      excerpt: 'เรื่องราวของผ้าไหมผู้ไทยที่มีเอกลักษณ์เฉพาะตัวและกระบวนการทอที่ละเอียดอ่อน',
      image: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg',
      readTime: '6 นาที',
      views: 1100,
      category: 'หัตถกรรม',
    },
    {
      id: '4',
      title: 'อาหารผู้ไทยดั้งเดิม',
      excerpt: 'รสชาติแท้ของอาหารผู้ไทยที่ผสมผสานเครื่องเทศและวัตถุดิบท้องถิ่น',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      readTime: '4 นาที',
      views: 1350,
      category: 'อาหาร',
    },
    {
      id: '5',
      title: 'ดนตรีและการแสดงผู้ไทย',
      excerpt: 'เครื่องดนตรีพื้นบ้านและการแสดงที่สะท้อนวิถีชีวิตของชาวผู้ไทย',
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      readTime: '8 นาที',
      views: 850,
      category: 'ดนตรี',
    },
    {
      id: '6',
      title: 'สถาปัตยกรรมผู้ไทย',
      excerpt: 'รูปแบบการสร้างบ้านเรือนและสิ่งก่อสร้างที่สะท้อนภูมิปัญญาท้องถิ่น',
      image: 'https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg',
      readTime: '6 นาที',
      views: 720,
      category: 'สถาปัตยกรรม',
    },
  ];

  const categories = ['ทั้งหมด', 'ประวัติศาสตร์', 'ประเพณี', 'หัตถกรรม', 'อาหาร', 'ดนตรี', 'สถาปัตยกรรม'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cultural-red to-primary-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-thai">
              วัฒนธรรมผู้ไทย
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto font-thai">
              เรียนรู้และสำรวจความร่ำรวยของวัฒนธรรมผู้ไทยในวังสามหมอ 
              ผ่านเรื่องเล่าที่น่าสนใจและสื่อมัลติมีเดียที่หลากหลาย
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 font-thai
                         bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700
                         first:bg-primary-500 first:text-white first:hover:bg-primary-600"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {culturalStories.map((story) => (
              <article
                key={story.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium font-thai">
                      {story.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200 font-thai">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3 font-thai">
                    {story.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span className="font-thai">{story.readTime}</span>
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        <span>{story.views.toLocaleString()}</span>
                      </div>
                    </div>
                    <BookOpen className="w-5 h-5 text-primary-500" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 bg-gradient-to-r from-secondary-500 to-primary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-thai">
            ทัวร์เสมือนจริง
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto font-thai">
            สัมผัสประสบการณ์วัฒนธรรมผู้ไทยแบบ 360 องศา ผ่านทัวร์เสมือนจริงที่น่าตื่นตา
          </p>
          <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200 font-thai">
            เริ่มทัวร์เสมือนจริง
          </button>
        </div>
      </section>
    </div>
  );
};

export default Culture;