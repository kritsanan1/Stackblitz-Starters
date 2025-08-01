
import React, { useState } from 'react';
import { Calendar, MessageCircle, Users, MapPin, Clock, Heart, Share2, Plus } from 'lucide-react';

const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState('events');

  const events = [
    {
      id: '1',
      title: 'งานบุญประจำปีวัดป่าโพธิ์ศรี',
      description: 'งานบุญใหญ่ประจำปี ชาวบ้านร่วมทำบุญและฟังเทศน์',
      date: '2024-03-15',
      time: '06:00',
      location: 'วัดป่าโพธิ์ศรี',
      organizer: 'คณะกรรมการวัด',
      attendees: 120,
      image: 'https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg',
      category: 'ศาสนา',
    },
    {
      id: '2',
      title: 'ตลาดนัดเช้าวังสามหมอ',
      description: 'ตลาดนัดประจำสัปดาห์ ขายผลิตภัณฑ์ท้องถิ่นและอาหารพื้นบ้าน',
      date: '2024-03-10',
      time: '05:00',
      location: 'ลานข้างศาลาอเนกประสงค์',
      organizer: 'เทศบาลตำบลวังสามหมอ',
      attendees: 200,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      category: 'ตลาด',
    },
    {
      id: '3',
      title: 'การแสดงผ้าไหมผู้ไทย',
      description: 'นำเสนอผลงานผ้าไหมทอมือและสาธิตการทอแบบดั้งเดิม',
      date: '2024-03-20',
      time: '14:00',
      location: 'ศูนย์วัฒนธรรมผู้ไทย',
      organizer: 'กลุ่มทอผ้าไหมบ้านนาแสง',
      attendees: 45,
      image: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg',
      category: 'วัฒนธรรม',
    },
  ];

  const discussions = [
    {
      id: '1',
      title: 'ขอคำแนะนำสถานที่ท่องเที่ยวสำหรับครอบครัว',
      author: 'สมชาย จันทร์เพ็ญ',
      timestamp: '2 ชั่วโมงที่แล้ว',
      replies: 8,
      likes: 12,
      category: 'ท่องเที่ยว',
      preview: 'พาครอบครัวมาเที่ยววังสามหมอครั้งแรก อยากได้คำแนะนำสถานที่ที่เหมาะสำหรับเด็ก...',
    },
    {
      id: '2',
      title: 'หาคนร่วมทางไปตลาดนัดเช้าวันเสาร์',
      author: 'มาลี ใจดี',
      timestamp: '4 ชั่วโมงที่แล้ว',
      replies: 3,
      likes: 5,
      category: 'การเดินทาง',
      preview: 'อยากหาเพื่อนร่วมทางไปตลาดนัดเช้าวันเสาร์ หน้า ออกจากบ้านตอน 5 โมงเช้า...',
    },
    {
      id: '3',
      title: 'ขายผ้าไหมทอมือแท้ 100% ราคาพิเศษ',
      author: 'ยายพวงแก้ว',
      timestamp: '6 ชั่วโมงที่แล้ว',
      replies: 15,
      likes: 28,
      category: 'ขาย',
      preview: 'ผ้าไหมทอมือคุณภาพดี ลายดั้งเดิมผู้ไทย มีหลายสี ขายราคาเป็นกันเอง...',
    },
  ];

  const tabs = [
    { id: 'events', name: 'กิจกรรม', icon: Calendar },
    { id: 'discussions', name: 'การสนทนา', icon: MessageCircle },
    { id: 'rideshare', name: 'แชร์การเดินทาง', icon: Users },
  ];

  const categories = {
    events: ['ทั้งหมด', 'ศาสนา', 'ตลาด', 'วัฒนธรรม', 'กีฬา', 'การศึกษา'],
    discussions: ['ทั้งหมด', 'ท่องเที่ยว', 'การเดินทาง', 'ขาย', 'ซื้อ', 'ช่วยเหลือ'],
  };

  const renderEvents = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex flex-wrap gap-2">
          {categories.events.map((category) => (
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
        <button className="btn-primary flex items-center space-x-2 font-thai">
          <Plus className="w-4 h-4" />
          <span>สร้างกิจกรรม</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="relative mb-4">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-48 object-cover rounded-lg"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-medium font-thai">
                  {event.category}
                </span>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-thai">
              {event.title}
            </h3>
            <p className="text-gray-600 mb-3 font-thai line-clamp-2">
              {event.description}
            </p>

            <div className="space-y-2 text-sm text-gray-500 mb-4">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="font-thai">{event.date}</span>
                <Clock className="w-4 h-4 ml-4 mr-2" />
                <span>{event.time} น.</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="font-thai">{event.location}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2" />
                <span className="font-thai">{event.attendees} คนเข้าร่วม</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 font-thai">
                จัดโดย: {event.organizer}
              </span>
              <button className="text-primary-600 hover:text-primary-700 font-medium text-sm font-thai">
                เข้าร่วม
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDiscussions = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex flex-wrap gap-2">
          {categories.discussions.map((category) => (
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
        <button className="btn-primary flex items-center space-x-2 font-thai">
          <Plus className="w-4 h-4" />
          <span>สร้างกระทู้</span>
        </button>
      </div>

      <div className="space-y-4">
        {discussions.map((discussion) => (
          <div key={discussion.id} className="card hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-secondary-100 text-secondary-700 px-2 py-1 rounded-full text-xs font-medium font-thai">
                    {discussion.category}
                  </span>
                  <span className="text-xs text-gray-500 font-thai">{discussion.timestamp}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 font-thai">
                  {discussion.title}
                </h3>
                <p className="text-gray-600 mb-3 font-thai">
                  {discussion.preview}
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="font-thai">โดย: {discussion.author}</span>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{discussion.replies}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span>{discussion.likes}</span>
                  </div>
                </div>
              </div>
              <button className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Share2 className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRideShare = () => (
    <div className="text-center py-12">
      <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thai">
        ระบบแชร์การเดินทาง
      </h3>
      <p className="text-gray-600 mb-6 font-thai">
        ฟีเจอร์นี้กำลังพัฒนา เร็วๆ นี้!
      </p>
      <button className="btn-primary font-thai">
        แจ้งความสนใจ
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary-500 to-primary-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-thai">
              ชุมชนวังสามหมอ
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto font-thai">
              เชื่อมต่อกับชุมชน ติดตามกิจกรรม และแบ่งปันประสบการณ์
              กับชาวบ้านและนักท่องเที่ยว
            </p>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-thai">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'events' && renderEvents()}
          {activeTab === 'discussions' && renderDiscussions()}
          {activeTab === 'rideshare' && renderRideShare()}
        </div>
      </section>
    </div>
  );
};

export default Community;
