
import React, { useState } from 'react';
import { BookOpen, PlayCircle, Award, Users, Clock, Star } from 'lucide-react';
import AudioPlayer from '../components/Audio/AudioPlayer';

const Learning: React.FC = () => {
  const [activeTab, setActiveTab] = useState('language');

  const languageLessons = [
    {
      id: '1',
      title: 'คำทักทายพื้นฐาน',
      description: 'เรียนรู้การทักทายแบบผู้ไทย',
      duration: '10 นาที',
      difficulty: 'ง่าย',
      audioSrc: '/audio/greetings.mp3',
      completed: false,
    },
    {
      id: '2',
      title: 'คำศัพท์ในครอบครัว',
      description: 'การเรียกสมาชิกในครอบครัวแบบผู้ไทย',
      duration: '15 นาที',
      difficulty: 'ง่าย',
      audioSrc: '/audio/family.mp3',
      completed: true,
    },
    {
      id: '3',
      title: 'ตัวเลขและการนับ',
      description: 'การนับเลขในภาษาผู้ไทย',
      duration: '12 นาที',
      difficulty: 'กลาง',
      audioSrc: '/audio/numbers.mp3',
      completed: false,
    },
  ];

  const craftTutorials = [
    {
      id: '1',
      title: 'การทอผ้าไหมผู้ไทย',
      description: 'เรียนรู้เทคนิคการทอผ้าไหมแบบดั้งเดิม',
      duration: '45 นาที',
      videoSrc: '/videos/silk-weaving.mp4',
      instructor: 'แม่สมจิตร นาคเสน',
      level: 'ขั้นสูง',
    },
    {
      id: '2',
      title: 'การทำข้าวต้มมัด',
      description: 'วิธีการทำข้าวต้มมัดแบบผู้ไทยโบราณ',
      duration: '30 นาที',
      videoSrc: '/videos/rice-cake.mp4',
      instructor: 'ยาย พวงแก้ว',
      level: 'ง่าย',
    },
    {
      id: '3',
      title: 'การปั้นดินเผาผู้ไทย',
      description: 'เทคนิคการปั้นภาชนะดินเผาแบบดั้งเดิม',
      duration: '60 นาที',
      videoSrc: '/videos/pottery.mp4',
      instructor: 'ลุงสมชาย มะลิ',
      level: 'กลาง',
    },
  ];

  const quizzes = [
    {
      id: '1',
      title: 'ประวัติศาสตร์ผู้ไทย',
      description: 'ทดสอบความรู้เกี่ยวกับประวัติความเป็นมาของชาวผู้ไทย',
      questions: 15,
      timeLimit: '10 นาที',
      bestScore: 80,
    },
    {
      id: '2',
      title: 'ประเพณีและพิธีกรรม',
      description: 'ความรู้เกี่ยวกับประเพณีสำคัญของผู้ไทย',
      questions: 20,
      timeLimit: '15 นาที',
      bestScore: 95,
    },
    {
      id: '3',
      title: 'อาหารและวัฒนธรรม',
      description: 'ทดสอบความรู้เกี่ยวกับอาหารผู้ไทยดั้งเดิม',
      questions: 12,
      timeLimit: '8 นาที',
      bestScore: null,
    },
  ];

  const tabs = [
    { id: 'language', name: 'เรียนภาษา', icon: BookOpen },
    { id: 'crafts', name: 'หัตถกรรม', icon: PlayCircle },
    { id: 'quiz', name: 'ทดสอบความรู้', icon: Award },
  ];

  const renderLanguageLessons = () => (
    <div className="space-y-6">
      {languageLessons.map((lesson) => (
        <div key={lesson.id} className="card hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2 font-thai">
                {lesson.title}
              </h3>
              <p className="text-gray-600 mb-3 font-thai">{lesson.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span className="font-thai">{lesson.duration}</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-thai ${
                  lesson.difficulty === 'ง่าย' 
                    ? 'bg-green-100 text-green-700'
                    : lesson.difficulty === 'กลาง'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {lesson.difficulty}
                </span>
                {lesson.completed && (
                  <div className="flex items-center text-green-600">
                    <Award className="w-4 h-4 mr-1" />
                    <span className="font-thai">เสร็จแล้ว</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <AudioPlayer 
            src={lesson.audioSrc} 
            title={lesson.title}
          />
        </div>
      ))}
    </div>
  );

  const renderCraftTutorials = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {craftTutorials.map((tutorial) => (
        <div key={tutorial.id} className="card hover:shadow-lg transition-shadow">
          <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
            <PlayCircle className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 font-thai">
            {tutorial.title}
          </h3>
          <p className="text-gray-600 mb-3 font-thai">{tutorial.description}</p>
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2" />
              <span className="font-thai">{tutorial.instructor}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span className="font-thai">{tutorial.duration}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-thai ${
                tutorial.level === 'ง่าย' 
                  ? 'bg-green-100 text-green-700'
                  : tutorial.level === 'กลาง'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {tutorial.level}
              </span>
            </div>
          </div>
          <button className="w-full mt-4 btn-primary font-thai">
            เริ่มเรียน
          </button>
        </div>
      ))}
    </div>
  );

  const renderQuizzes = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {quizzes.map((quiz) => (
        <div key={quiz.id} className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-8 h-8 text-cultural-gold" />
            {quiz.bestScore && (
              <div className="flex items-center space-x-1 text-yellow-600">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-semibold">{quiz.bestScore}%</span>
              </div>
            )}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 font-thai">
            {quiz.title}
          </h3>
          <p className="text-gray-600 mb-4 font-thai">{quiz.description}</p>
          <div className="space-y-2 text-sm text-gray-500 mb-4">
            <div className="flex justify-between">
              <span className="font-thai">จำนวนคำถาม:</span>
              <span>{quiz.questions} ข้อ</span>
            </div>
            <div className="flex justify-between">
              <span className="font-thai">เวลา:</span>
              <span className="font-thai">{quiz.timeLimit}</span>
            </div>
          </div>
          <button className="w-full btn-secondary font-thai">
            {quiz.bestScore ? 'ทำแบบทดสอบอีกครั้ง' : 'เริ่มทำแบบทดสอบ'}
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cultural-green to-secondary-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-thai">
              ศูนย์การเรียนรู้วัฒนธรรมผู้ไทย
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto font-thai">
              เรียนรู้ภาษา หัตถกรรม และวัฒนธรรมผู้ไทยผ่านบทเรียนแบบโต้ตอบ
              พร้อมเสียงและคำแนะนำจากผู้เชี่ยวชาญ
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
          {activeTab === 'language' && renderLanguageLessons()}
          {activeTab === 'crafts' && renderCraftTutorials()}
          {activeTab === 'quiz' && renderQuizzes()}
        </div>
      </section>
    </div>
  );
};

export default Learning;
