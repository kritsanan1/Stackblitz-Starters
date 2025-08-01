import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface CulturalContent {
  id: string;
  title: string;
  content: string;
  media_urls: string[];
  category: string;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  salary_range: string;
  requirements: string[];
  contact_info: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Business {
  id: string;
  name: string;
  description: string;
  category: 'product' | 'store' | 'accommodation' | 'service';
  images: string[];
  contact_info: string;
  location: string;
  latitude?: number;
  longitude?: number;
  is_verified: boolean;
  average_rating: number;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  business_id: string;
  user_id: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  created_at: string;
}

export interface MapPoint {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: string;
  images: string[];
  created_at: string;
}

export interface PricingInfo {
  id: string;
  business_id: string;
  item_name: string;
  price: number;
  currency: string;
  unit: string;
  special_offer?: string;
  discount_percentage?: number;
  created_at: string;
  updated_at: string;
}