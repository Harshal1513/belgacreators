-- ============================================================
-- BelgaCreators — Supabase Database Schema
-- Run this in Supabase SQL Editor at: supabase.com
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── CREATOR PROFILES ─────────────────────────────────────────────────────────
CREATE TABLE creator_profiles (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  name             TEXT NOT NULL,
  email            TEXT,
  role             TEXT DEFAULT 'creator',
  handle           TEXT,
  ig_username      TEXT,
  bio              TEXT,
  category         TEXT DEFAULT 'Fashion',
  location         TEXT DEFAULT 'Belgaum, Karnataka',
  profile_pic      TEXT,
  website          TEXT,

  -- Instagram stats
  followers        INTEGER DEFAULT 0,
  following        INTEGER DEFAULT 0,
  posts_count      INTEGER DEFAULT 0,
  posts_per_month  INTEGER DEFAULT 0,
  avg_likes        INTEGER DEFAULT 0,
  avg_comments     INTEGER DEFAULT 0,
  engagement_rate  DECIMAL(5,2) DEFAULT 0,

  -- Platform
  belga_score           INTEGER DEFAULT 0,
  is_instagram_connected BOOLEAN DEFAULT false,
  has_location_proof    BOOLEAN DEFAULT false,
  is_verified           BOOLEAN DEFAULT false,

  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── BRAND PROFILES ───────────────────────────────────────────────────────────
CREATE TABLE brand_profiles (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  name            TEXT NOT NULL,
  email           TEXT,
  role            TEXT DEFAULT 'brand',
  category        TEXT DEFAULT 'Retail',
  location        TEXT DEFAULT 'Belgaum, Karnataka',
  description     TEXT,
  website         TEXT,
  contact_email   TEXT,
  logo_url        TEXT,

  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── CAMPAIGN REQUESTS ─────────────────────────────────────────────────────────
CREATE TABLE campaign_requests (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  brand_user_id    UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  creator_user_id  UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  brand_name       TEXT,
  creator_name     TEXT,
  campaign_name    TEXT NOT NULL,
  budget_min       INTEGER DEFAULT 0,
  budget_max       INTEGER DEFAULT 0,
  timeline         TEXT,
  content_type     TEXT DEFAULT 'Instagram Reels',
  notes            TEXT,
  status           TEXT DEFAULT 'pending' CHECK (status IN ('pending','accepted','rejected','cancelled')),
  responded_at     TIMESTAMPTZ,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ── CREATOR ANALYTICS ─────────────────────────────────────────────────────────
CREATE TABLE creator_analytics (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_user_id  UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  followers        INTEGER DEFAULT 0,
  engagement_rate  DECIMAL(5,2) DEFAULT 0,
  avg_likes        INTEGER DEFAULT 0,
  avg_comments     INTEGER DEFAULT 0,
  belga_score      INTEGER DEFAULT 0,
  recorded_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── LOCATION PROOFS ───────────────────────────────────────────────────────────
CREATE TABLE location_proofs (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_user_id  UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  image_url        TEXT NOT NULL,
  status           TEXT DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  notes            TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ── ROW LEVEL SECURITY (RLS) ──────────────────────────────────────────────────

ALTER TABLE creator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE creator_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE location_proofs ENABLE ROW LEVEL SECURITY;

-- Creator profiles: anyone can read, only owner can write
CREATE POLICY "creator_profiles_read_all" ON creator_profiles FOR SELECT USING (true);
CREATE POLICY "creator_profiles_insert_own" ON creator_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "creator_profiles_update_own" ON creator_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "creator_profiles_delete_own" ON creator_profiles FOR DELETE USING (auth.uid() = user_id);

-- Brand profiles: anyone can read, only owner can write
CREATE POLICY "brand_profiles_read_all" ON brand_profiles FOR SELECT USING (true);
CREATE POLICY "brand_profiles_insert_own" ON brand_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "brand_profiles_update_own" ON brand_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "brand_profiles_delete_own" ON brand_profiles FOR DELETE USING (auth.uid() = user_id);

-- Campaign requests: brand and creator can see their own
CREATE POLICY "requests_brand_can_read" ON campaign_requests FOR SELECT USING (auth.uid() = brand_user_id OR auth.uid() = creator_user_id);
CREATE POLICY "requests_brand_can_insert" ON campaign_requests FOR INSERT WITH CHECK (auth.uid() = brand_user_id);
CREATE POLICY "requests_brand_can_delete" ON campaign_requests FOR DELETE USING (auth.uid() = brand_user_id);
CREATE POLICY "requests_creator_can_update" ON campaign_requests FOR UPDATE USING (auth.uid() = creator_user_id OR auth.uid() = brand_user_id);

-- Analytics: owner can read/write
CREATE POLICY "analytics_own" ON creator_analytics USING (auth.uid() = creator_user_id);
CREATE POLICY "analytics_insert" ON creator_analytics FOR INSERT WITH CHECK (auth.uid() = creator_user_id);

-- Location proofs: anyone can read approved, owner can manage
CREATE POLICY "location_proofs_read_approved" ON location_proofs FOR SELECT USING (status = 'approved' OR auth.uid() = creator_user_id);
CREATE POLICY "location_proofs_insert_own" ON location_proofs FOR INSERT WITH CHECK (auth.uid() = creator_user_id);
CREATE POLICY "location_proofs_update_own" ON location_proofs FOR UPDATE USING (auth.uid() = creator_user_id);

-- ── STORAGE BUCKET ────────────────────────────────────────────────────────────
-- Run in Supabase Dashboard → Storage → Create bucket "creator-assets" (public)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('creator-assets', 'creator-assets', true);

-- ── INDEXES ───────────────────────────────────────────────────────────────────
CREATE INDEX idx_creator_belga_score ON creator_profiles(belga_score DESC);
CREATE INDEX idx_creator_category ON creator_profiles(category);
CREATE INDEX idx_creator_engagement ON creator_profiles(engagement_rate DESC);
CREATE INDEX idx_requests_brand ON campaign_requests(brand_user_id);
CREATE INDEX idx_requests_creator ON campaign_requests(creator_user_id);
CREATE INDEX idx_analytics_creator ON creator_analytics(creator_user_id, recorded_at);

-- ── SAMPLE SEED DATA ──────────────────────────────────────────────────────────
-- (Optional: Insert demo creators for testing without auth)
-- These are display-only seed entries with no auth.users reference
-- Leave empty or add after signing up via the app
