
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE user_role AS ENUM ('user', 'admin', 'business_owner');
CREATE TYPE business_category AS ENUM ('restaurant', 'accommodation', 'crafts', 'services', 'products', 'market');
CREATE TYPE job_category AS ENUM ('hospitality', 'agriculture', 'crafts', 'services', 'retail', 'government');
CREATE TYPE content_category AS ENUM ('history', 'culture', 'traditions', 'festivals', 'cuisine', 'arts');
CREATE TYPE map_category AS ENUM ('cultural', 'restaurant', 'accommodation', 'tourism', 'religious', 'market', 'government');

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role user_role DEFAULT 'user',
  profile JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cultural Content table
CREATE TABLE cultural_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category content_category NOT NULL,
  media_urls TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  author_id UUID REFERENCES users(id),
  published BOOLEAN DEFAULT false,
  
  -- Search optimization
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector('thai', coalesce(title, '') || ' ' || coalesce(content, ''))
  ) STORED
);

-- Jobs table
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT,
  salary_range TEXT,
  location TEXT NOT NULL,
  contact_info JSONB NOT NULL, -- {phone, email, address}
  category job_category NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  admin_id UUID REFERENCES users(id),
  active BOOLEAN DEFAULT true,
  
  -- Search optimization
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector('thai', coalesce(title, '') || ' ' || coalesce(company, '') || ' ' || coalesce(description, ''))
  ) STORED
);

-- Businesses table
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category business_category NOT NULL,
  address TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  website TEXT,
  hours JSONB, -- {mon: "9-17", tue: "9-17", ...}
  image_urls TEXT[] DEFAULT '{}',
  verified BOOLEAN DEFAULT false,
  featured BOOLEAN DEFAULT false,
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Search optimization
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector('thai', coalesce(name, '') || ' ' || coalesce(description, ''))
  ) STORED
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  moderated BOOLEAN DEFAULT false,
  
  -- Prevent duplicate reviews from same user for same business
  UNIQUE(business_id, user_id)
);

-- Map Points table
CREATE TABLE map_points (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  category map_category NOT NULL,
  coordinates POINT NOT NULL, -- PostGIS point (lat, lng)
  address TEXT NOT NULL,
  image_url TEXT,
  business_id UUID REFERENCES businesses(id),
  cultural_content_id UUID REFERENCES cultural_content(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  active BOOLEAN DEFAULT true
);

-- Pricing table for products and services
CREATE TABLE pricing (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  current_price DECIMAL(10,2) NOT NULL,
  previous_price DECIMAL(10,2),
  unit TEXT NOT NULL,
  source TEXT NOT NULL,
  business_id UUID REFERENCES businesses(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  active BOOLEAN DEFAULT true
);

-- Community posts table
CREATE TABLE community_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  author_id UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  active BOOLEAN DEFAULT true,
  pinned BOOLEAN DEFAULT false
);

-- Comments table for community posts
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  active BOOLEAN DEFAULT true
);

-- Create indexes for performance
CREATE INDEX idx_cultural_content_category ON cultural_content(category);
CREATE INDEX idx_cultural_content_published ON cultural_content(published);
CREATE INDEX idx_cultural_content_search ON cultural_content USING GIN(search_vector);

CREATE INDEX idx_jobs_category ON jobs(category);
CREATE INDEX idx_jobs_active ON jobs(active);
CREATE INDEX idx_jobs_expires ON jobs(expires_at);
CREATE INDEX idx_jobs_search ON jobs USING GIN(search_vector);

CREATE INDEX idx_businesses_category ON businesses(category);
CREATE INDEX idx_businesses_verified ON businesses(verified);
CREATE INDEX idx_businesses_featured ON businesses(featured);
CREATE INDEX idx_businesses_search ON businesses USING GIN(search_vector);

CREATE INDEX idx_reviews_business ON reviews(business_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_moderated ON reviews(moderated);

CREATE INDEX idx_map_points_category ON map_points(category);
CREATE INDEX idx_map_points_coordinates ON map_points USING GIST(coordinates);

CREATE INDEX idx_pricing_category ON pricing(category);
CREATE INDEX idx_pricing_updated ON pricing(updated_at);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE map_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Cultural content policies
CREATE POLICY "Anyone can view published cultural content" ON cultural_content
  FOR SELECT USING (published = true);

CREATE POLICY "Admins can manage cultural content" ON cultural_content
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Jobs policies
CREATE POLICY "Anyone can view active jobs" ON jobs
  FOR SELECT USING (active = true AND expires_at > NOW());

CREATE POLICY "Admins can manage jobs" ON jobs
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Businesses policies
CREATE POLICY "Anyone can view businesses" ON businesses
  FOR SELECT USING (true);

CREATE POLICY "Business owners can manage their businesses" ON businesses
  FOR ALL USING (
    auth.uid() = owner_id OR
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Reviews policies
CREATE POLICY "Anyone can view moderated reviews" ON reviews
  FOR SELECT USING (moderated = true);

CREATE POLICY "Users can create reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own reviews" ON reviews
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can moderate reviews" ON reviews
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Map points policies
CREATE POLICY "Anyone can view active map points" ON map_points
  FOR SELECT USING (active = true);

CREATE POLICY "Admins can manage map points" ON map_points
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Pricing policies
CREATE POLICY "Anyone can view active pricing" ON pricing
  FOR SELECT USING (active = true);

CREATE POLICY "Business owners can manage their pricing" ON pricing
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM businesses 
      WHERE businesses.id = pricing.business_id 
      AND businesses.owner_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Community posts policies
CREATE POLICY "Anyone can view active community posts" ON community_posts
  FOR SELECT USING (active = true);

CREATE POLICY "Authenticated users can create posts" ON community_posts
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own posts" ON community_posts
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Admins can manage all posts" ON community_posts
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Comments policies
CREATE POLICY "Anyone can view active comments" ON comments
  FOR SELECT USING (active = true);

CREATE POLICY "Authenticated users can create comments" ON comments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments" ON comments
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all comments" ON comments
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );

-- Functions for triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cultural_content_updated_at BEFORE UPDATE ON cultural_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_businesses_updated_at BEFORE UPDATE ON businesses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pricing_updated_at BEFORE UPDATE ON pricing
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_community_posts_updated_at BEFORE UPDATE ON community_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO users (id, email, role, profile) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'admin@wangsammo.com', 'admin', '{"name": "Admin User", "phone": "042-000-000"}');

-- Sample cultural content
INSERT INTO cultural_content (title, content, category, author_id, published) VALUES
  ('ประวัติชาวผู้ไทย', 'ชาวผู้ไทยเป็นกลุ่มชาติพันธุ์ที่มีความเป็นเอกลักษณ์...', 'history', '550e8400-e29b-41d4-a716-446655440000', true),
  ('เทศกาลบุญบั้งไฟ', 'บุญบั้งไฟเป็นประเพณีสำคัญของชาวผู้ไทย...', 'festivals', '550e8400-e29b-41d4-a716-446655440000', true),
  ('การทอผ้าไหม', 'ศิลปะการทอผ้าไหมของชาวผู้ไทย...', 'arts', '550e8400-e29b-41d4-a716-446655440000', true);

-- Sample businesses
INSERT INTO businesses (name, description, category, address, phone, verified, featured, owner_id) VALUES
  ('ร้านอาหารบ้านเก่า', 'อาหารผู้ไทยต้นตำรับ รสชาติแท้จากคุณยาย', 'restaurant', 'หมู่ 3 ตำบลวังสามหมอ', '042-123-456', true, true, '550e8400-e29b-41d4-a716-446655440000'),
  ('โฮมสเตย์บ้านผู้ไทย', 'พักค้างคืนในบ้านผู้ไทยแท้ เรียนรู้วิถีชีวิต', 'accommodation', 'หมู่ 5 ตำบลวังสามหมอ', '042-234-567', true, true, '550e8400-e29b-41d4-a716-446655440000'),
  ('ร้านผ้าไหมผู้ไทย', 'ผ้าไหมทอมือแท้ ลายผู้ไทยดั้งเดิม', 'crafts', 'หมู่ 1 ตำบลวังสามหมอ', '042-345-678', true, false, '550e8400-e29b-41d4-a716-446655440000');

-- Sample jobs
INSERT INTO jobs (title, company, description, requirements, location, contact_info, category, expires_at, admin_id) VALUES
  ('พนักงานต้อนรับ', 'โฮมสเตย์บ้านผู้ไทย', 'ต้อนรับนักท่องเที่ยว ให้ข้อมูลวัฒนธรรม', 'สื่อสารภาษาไทยและอังกฤษได้', 'วังสามหมอ', '{"phone": "042-234-567", "email": "jobs@homestay.com"}', 'hospitality', '2024-12-31', '550e8400-e29b-41d4-a716-446655440000'),
  ('ช่างทอผ้าไหม', 'ร้านผ้าไหมผู้ไทย', 'ทอผ้าไหมลายผู้ไทย', 'มีประสบการณ์การทอผ้า', 'วังสามหมอ', '{"phone": "042-345-678"}', 'crafts', '2024-12-31', '550e8400-e29b-41d4-a716-446655440000');

-- Sample map points
INSERT INTO map_points (name, description, category, coordinates, address) VALUES
  ('วัดวังสามหมอ', 'วัดเก่าแก่ที่มีประวัติศาสตร์ยาวนาน', 'religious', POINT(103.0333, 17.4167), 'หมู่ 1 ตำบลวังสามหมอ'),
  ('ตลาดสดวังสามหมอ', 'ตลาดสดที่มีสินค้าท้องถิ่น', 'market', POINT(103.0300, 17.4200), 'หมู่ 2 ตำบลวังสามหมอ'),
  ('พิพิธภัณฑ์ผู้ไทย', 'จัดแสดงวัฒนธรรมและประเพณี', 'cultural', POINT(103.0350, 17.4180), 'หมู่ 3 ตำบลวังสามหมอ');

-- Sample pricing
INSERT INTO pricing (name, category, current_price, previous_price, unit, source) VALUES
  ('ข้าวหอมมะลิ', 'ผลิตภัณฑ์เกษตร', 45.00, 42.00, 'กิโลกรัม', 'ตลาดสด วังสามหมอ'),
  ('ผ้าไหมผู้ไทย', 'หัตถกรรม', 1200.00, 1500.00, 'หลา', 'กลุ่มทอผ้าไหม'),
  ('ส้มโอวังสามหมอ', 'ผลิตภัณฑ์เกษตร', 25.00, 25.00, 'กิโลกรัม', 'สวนเกษตรกร');
