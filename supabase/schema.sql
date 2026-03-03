-- Enable PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;

-- Profiles (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  avatar_url TEXT,
  bio TEXT,
  country TEXT,
  is_ambassador BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Villages
CREATE TABLE villages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  type TEXT NOT NULL,
  country TEXT NOT NULL,
  region TEXT,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  location GEOGRAPHY(POINT, 4326),
  cover_image TEXT,
  website TEXT,
  contact_email TEXT,
  founded_year INTEGER,
  member_count INTEGER,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  average_rating NUMERIC(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  practices TEXT[] DEFAULT '{}',
  submitted_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_villages_location ON villages USING GIST(location);
CREATE INDEX idx_villages_status ON villages(status);
CREATE INDEX idx_villages_slug ON villages(slug);
CREATE INDEX idx_villages_country ON villages(country);

-- Auto-set location from lat/lng
CREATE OR REPLACE FUNCTION set_village_location()
RETURNS TRIGGER AS $$
BEGIN
  NEW.location := ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::geography;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_village_location
BEFORE INSERT OR UPDATE ON villages
FOR EACH ROW EXECUTE FUNCTION set_village_location();

-- Regenerative Practices
CREATE TABLE regenerative_practices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT
);

-- Village-Practice junction
CREATE TABLE village_practices (
  village_id UUID REFERENCES villages(id) ON DELETE CASCADE,
  practice_id UUID REFERENCES regenerative_practices(id) ON DELETE CASCADE,
  PRIMARY KEY (village_id, practice_id)
);

-- Media
CREATE TABLE media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  village_id UUID REFERENCES villages(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  type TEXT DEFAULT 'image' CHECK (type IN ('image', 'video')),
  caption TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  village_id UUID REFERENCES villages(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title TEXT,
  body TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(village_id, user_id)
);

-- Auto-update village rating
CREATE OR REPLACE FUNCTION update_village_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE villages SET
    average_rating = (SELECT COALESCE(AVG(rating), 0) FROM reviews WHERE village_id = COALESCE(NEW.village_id, OLD.village_id)),
    review_count = (SELECT COUNT(*) FROM reviews WHERE village_id = COALESCE(NEW.village_id, OLD.village_id))
  WHERE id = COALESCE(NEW.village_id, OLD.village_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_village_rating
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW EXECUTE FUNCTION update_village_rating();

-- Events
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  village_id UUID REFERENCES villages(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  max_participants INTEGER,
  price TEXT,
  cover_image TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Blog Posts
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  body TEXT NOT NULL,
  excerpt TEXT,
  cover_image TEXT,
  author_id UUID REFERENCES profiles(id),
  author_name TEXT,
  village_id UUID REFERENCES villages(id) ON DELETE SET NULL,
  tags TEXT[] DEFAULT '{}',
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Volunteer Opportunities
CREATE TABLE volunteer_opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  village_id UUID REFERENCES villages(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT,
  duration TEXT,
  requirements TEXT,
  benefits TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Resources
CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  type TEXT DEFAULT 'offering' CHECK (type IN ('offering', 'requesting')),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  location TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ambassadors
CREATE TABLE ambassadors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  village_id UUID REFERENCES villages(id) ON DELETE SET NULL,
  specialties TEXT[] DEFAULT '{}',
  languages TEXT[] DEFAULT '{}',
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Travel Routes
CREATE TABLE travel_routes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  difficulty TEXT CHECK (difficulty IN ('easy', 'moderate', 'challenging')),
  transport_modes TEXT[] DEFAULT '{}',
  duration_days INTEGER,
  created_by UUID REFERENCES profiles(id),
  waypoints JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Nearby villages function
CREATE OR REPLACE FUNCTION nearby_villages(lat DOUBLE PRECISION, lng DOUBLE PRECISION, radius_km DOUBLE PRECISION DEFAULT 100)
RETURNS SETOF villages AS $$
  SELECT * FROM villages
  WHERE status = 'approved'
    AND ST_DWithin(location, ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography, radius_km * 1000)
  ORDER BY ST_Distance(location, ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography);
$$ LANGUAGE sql STABLE;

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE villages ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteer_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE ambassadors ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_routes ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Approved villages readable" ON villages FOR SELECT USING (status = 'approved' OR submitted_by = auth.uid());
CREATE POLICY "Reviews readable" ON reviews FOR SELECT USING (true);
CREATE POLICY "Events readable" ON events FOR SELECT USING (true);
CREATE POLICY "Published posts readable" ON blog_posts FOR SELECT USING (published = true);
CREATE POLICY "Active volunteers readable" ON volunteer_opportunities FOR SELECT USING (true);
CREATE POLICY "Active resources readable" ON resources FOR SELECT USING (is_active = true);
CREATE POLICY "Media readable" ON media FOR SELECT USING (true);
CREATE POLICY "Verified ambassadors readable" ON ambassadors FOR SELECT USING (is_verified = true);
CREATE POLICY "Routes readable" ON travel_routes FOR SELECT USING (true);

-- Auth write policies
CREATE POLICY "Users manage own profile" ON profiles FOR ALL USING (id = auth.uid());
CREATE POLICY "Auth users create villages" ON villages FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users manage own villages" ON villages FOR UPDATE USING (submitted_by = auth.uid());
CREATE POLICY "Auth users create reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users manage own reviews" ON reviews FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "Users delete own reviews" ON reviews FOR DELETE USING (user_id = auth.uid());
CREATE POLICY "Auth users create events" ON events FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Auth users create resources" ON resources FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users manage own resources" ON resources FOR UPDATE USING (user_id = auth.uid());

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name, avatar_url)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'name', NEW.raw_user_meta_data->>'avatar_url');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Seed regenerative practices
INSERT INTO regenerative_practices (name, category) VALUES
  ('Permaculture Design', 'food'),
  ('Food Forests', 'food'),
  ('Organic Farming', 'food'),
  ('Seed Saving', 'food'),
  ('Composting', 'food'),
  ('Aquaponics', 'food'),
  ('Natural Building', 'building'),
  ('Earthship Design', 'building'),
  ('Cob Construction', 'building'),
  ('Bamboo Building', 'building'),
  ('Straw Bale Construction', 'building'),
  ('Rainwater Harvesting', 'water'),
  ('Greywater Systems', 'water'),
  ('Water Purification', 'water'),
  ('Wetland Restoration', 'water'),
  ('Solar Energy', 'energy'),
  ('Wind Energy', 'energy'),
  ('Biogas', 'energy'),
  ('Micro-Hydro', 'energy'),
  ('Sociocracy', 'social'),
  ('Consensus Decision-Making', 'social'),
  ('Non-Violent Communication', 'social'),
  ('Community Currency', 'social'),
  ('Gift Economy', 'social');
