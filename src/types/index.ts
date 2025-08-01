
export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

export interface CulturalSite {
  id: string;
  name: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
  category: string;
  images: string[];
  opening_hours: string;
  entry_fee: number;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  company: string;
  location: string;
  salary_min: number;
  salary_max: number;
  job_type: 'full_time' | 'part_time' | 'contract' | 'internship';
  requirements: string[];
  posted_by: string;
  created_at: string;
  updated_at: string;
}

export interface Business {
  id: string;
  name: string;
  description: string;
  category: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  images: string[];
  owner_id: string;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  reviewable_type: 'cultural_site' | 'business';
  reviewable_id: string;
  rating: number;
  comment: string;
  created_at: string;
  updated_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  start_date: string;
  end_date: string;
  organizer: string;
  created_at: string;
  updated_at: string;
}
