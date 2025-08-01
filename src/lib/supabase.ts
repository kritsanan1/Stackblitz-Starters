import { createClient } from '@supabase/supabase-js'

// Database Schema Types
export interface CulturalContent {
  id: string
  title: string
  content: string
  category: string
  media_urls: string[]
  created_at: string
  updated_at: string
  author_id: string
  published: boolean
}

export interface Job {
  id: string
  title: string
  company: string
  description: string
  requirements: string
  salary_range: string
  location: string
  contact_info: string
  category: string
  created_at: string
  updated_at: string
  expires_at: string
  admin_id: string
  active: boolean
}

export interface Business {
  id: string
  name: string
  description: string
  category: string
  address: string
  phone: string
  email: string
  website: string
  hours: string
  image_urls: string[]
  verified: boolean
  featured: boolean
  owner_id: string
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  business_id: string
  user_id: string
  rating: number
  comment: string
  created_at: string
  moderated: boolean
}

export interface MapPoint {
  id: string
  name: string
  description: string
  category: string
  coordinates: { lat: number; lng: number }
  address: string
  image_url: string
  business_id?: string
  cultural_content_id?: string
  created_at: string
  active: boolean
}

export interface User {
  id: string
  email: string
  role: 'user' | 'admin' | 'business_owner'
  profile: {
    name: string
    phone?: string
    avatar_url?: string
  }
  created_at: string
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseKey)

// Database functions
export const culturalContentService = {
  async getAll() {
    const { data, error } = await supabase
      .from('cultural_content')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as CulturalContent[]
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('cultural_content')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data as CulturalContent
  }
}

export const jobService = {
  async getAll() {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('active', true)
      .gte('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as Job[]
  },

  async getByCategory(category: string) {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('category', category)
      .eq('active', true)
      .gte('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as Job[]
  }
}

export const businessService = {
  async getAll() {
    const { data, error } = await supabase
      .from('businesses')
      .select(`
        *,
        reviews (
          rating,
          comment,
          created_at
        )
      `)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  async getByCategory(category: string) {
    const { data, error } = await supabase
      .from('businesses')
      .select(`
        *,
        reviews (
          rating,
          comment,
          created_at
        )
      `)
      .eq('category', category)
      .order('featured', { ascending: false })

    if (error) throw error
    return data
  }
}

export const mapService = {
  async getAllPoints() {
    // Mock data for demonstration - replace with actual Supabase call when ready
    const mockData: MapPoint[] = [
      {
        id: '1',
        name: 'วัดวังสามหมอ',
        description: 'วัดเก่าแก่ที่มีประวัติศาสตร์ยาวนาน เป็นศูนย์กลางวัฒนธรรมผู้ไทย',
        category: 'ศาสนสถาน',
        coordinates: { lat: 17.4167, lng: 103.0333 },
        address: 'หมู่ 1 ตำบลวังสามหมอ อำเภอวังสามหมอ',
        image_url: '/api/placeholder/300/200',
        created_at: new Date().toISOString(),
        active: true
      },
      {
        id: '2',
        name: 'ตลาดสดวังสามหมอ',
        description: 'ตลาดสดที่มีสินค้าท้องถิ่นและอาหารผู้ไทยแท้',
        category: 'ตลาด',
        coordinates: { lat: 17.4200, lng: 103.0300 },
        address: 'หมู่ 2 ตำบลวังสามหมอ อำเภอวังสามหมอ',
        image_url: '/api/placeholder/300/200',
        created_at: new Date().toISOString(),
        active: true
      },
      {
        id: '3',
        name: 'พิพิธภัณฑ์ผู้ไทย',
        description: 'จัดแสดงวัฒนธรรม ประเพณี และวิถีชีวิตของชาวผู้ไทย',
        category: 'วัฒนธรรม',
        coordinates: { lat: 17.4180, lng: 103.0350 },
        address: 'หมู่ 3 ตำบลวังสามหมอ อำเภอวังสามหมอ',
        image_url: '/api/placeholder/300/200',
        created_at: new Date().toISOString(),
        active: true
      },
      {
        id: '4',
        name: 'ร้านอาหารบ้านเก่า',
        description: 'อาหารผู้ไทยต้นตำรับ รสชาติแท้จากคุณยาย',
        category: 'ร้านอาหาร',
        coordinates: { lat: 17.4150, lng: 103.0320 },
        address: 'หมู่ 3 ตำบลวังสามหมอ อำเภอวังสามหมอ',
        image_url: '/api/placeholder/300/200',
        created_at: new Date().toISOString(),
        active: true
      },
      {
        id: '5',
        name: 'โฮมสเตย์บ้านผู้ไทย',
        description: 'พักค้างคืนในบ้านผู้ไทยแท้ เรียนรู้วิถีชีวิต',
        category: 'ที่พัก',
        coordinates: { lat: 17.4220, lng: 103.0280 },
        address: 'หมู่ 5 ตำบลวังสามหมอ อำเภอวังสามหมอ',
        image_url: '/api/placeholder/300/200',
        created_at: new Date().toISOString(),
        active: true
      }
    ];

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return mockData;

    // Real Supabase call (uncomment when database is ready):
    // const { data, error } = await supabase
    //   .from('map_points')
    //   .select('*')
    //   .eq('active', true)
    //   .order('name')
    // 
    // if (error) throw error
    // return data as MapPoint[]
  },

  async getPointsByCategory(category: string) {
    const allPoints = await this.getAllPoints();
    return allPoints.filter(point => point.category === category);
  }
}