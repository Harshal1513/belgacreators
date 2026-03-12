import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ─── AUTH ────────────────────────────────────────────────────────────────────
export const authAPI = {
  signUp: async ({ email, password, name, role }) => {
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { name, role } }
    })
    if (error) throw error

    // Create profile row
    const table = role === 'creator' ? 'creator_profiles' : 'brand_profiles'
    const profileData = role === 'creator'
      ? { user_id: data.user.id, name, email, role, belga_score: 0, followers: 0, engagement_rate: 0, posts_per_month: 0, location: 'Belgaum, Karnataka', is_instagram_connected: false }
      : { user_id: data.user.id, name, email, role, category: 'Retail', location: 'Belgaum, Karnataka' }

    await supabase.from(table).insert(profileData)
    return data
  },

  signIn: async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
  },

  signOut: () => supabase.auth.signOut(),

  getUser: () => supabase.auth.getUser(),

  getSession: () => supabase.auth.getSession(),

  onAuthChange: (cb) => supabase.auth.onAuthStateChange(cb),
}

// ─── CREATOR PROFILE ─────────────────────────────────────────────────────────
export const creatorAPI = {
  getProfile: async (userId) => {
    const { data, error } = await supabase
      .from('creator_profiles')
      .select('*')
      .eq('user_id', userId)
      .single()
    if (error) throw error
    return data
  },

  updateProfile: async (userId, updates) => {
    const score = calcBelgaScore(updates)
    const { data, error } = await supabase
      .from('creator_profiles')
      .update({ ...updates, belga_score: score, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .select()
      .single()
    if (error) throw error
    return data
  },

  getAll: async (filters = {}) => {
    let q = supabase.from('creator_profiles').select('*').order('belga_score', { ascending: false })
    if (filters.category) q = q.eq('category', filters.category)
    if (filters.minScore) q = q.gte('belga_score', filters.minScore)
    if (filters.minEngagement) q = q.gte('engagement_rate', filters.minEngagement)
    if (filters.search) q = q.or(`name.ilike.%${filters.search}%,handle.ilike.%${filters.search}%,category.ilike.%${filters.search}%`)
    const { data, error } = await q
    if (error) throw error
    return data || []
  },

  getById: async (id) => {
    const { data, error } = await supabase
      .from('creator_profiles')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  uploadLocationProof: async (userId, file) => {
    const ext = file.name.split('.').pop()
    const path = `location-proofs/${userId}/${Date.now()}.${ext}`
    const { error: upErr } = await supabase.storage.from('creator-assets').upload(path, file)
    if (upErr) throw upErr
    const { data: { publicUrl } } = supabase.storage.from('creator-assets').getPublicUrl(path)

    // Save to location_proofs table
    const { data, error } = await supabase
      .from('location_proofs')
      .insert({ creator_user_id: userId, image_url: publicUrl, status: 'pending' })
      .select().single()
    if (error) throw error

    // Also update profile
    await supabase.from('creator_profiles').update({ has_location_proof: true }).eq('user_id', userId)
    return data
  },

  getLocationProofs: async (userId) => {
    const { data, error } = await supabase
      .from('location_proofs')
      .select('*')
      .eq('creator_user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  },

  getAnalytics: async (userId) => {
    const { data, error } = await supabase
      .from('creator_analytics')
      .select('*')
      .eq('creator_user_id', userId)
      .order('recorded_at', { ascending: true })
      .limit(30)
    if (error) return []
    return data || []
  },

  connectInstagram: async (userId, igData) => {
    const score = calcBelgaScore(igData)
    const { data, error } = await supabase
      .from('creator_profiles')
      .update({
        handle: igData.handle,
        ig_username: igData.handle,
        followers: igData.followers,
        following: igData.following,
        posts_count: igData.posts_count,
        avg_likes: igData.avg_likes,
        avg_comments: igData.avg_comments,
        engagement_rate: igData.engagement_rate,
        profile_pic: igData.profile_pic,
        bio: igData.bio,
        is_instagram_connected: true,
        belga_score: score,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)
      .select().single()
    if (error) throw error

    // Insert analytics row
    await supabase.from('creator_analytics').insert({
      creator_user_id: userId,
      followers: igData.followers,
      engagement_rate: igData.engagement_rate,
      avg_likes: igData.avg_likes,
      avg_comments: igData.avg_comments,
      belga_score: score,
    })

    return data
  },

  getRequests: async (userId) => {
    const { data, error } = await supabase
      .from('campaign_requests')
      .select('*, brand_profiles(name, category, location)')
      .eq('creator_user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  },

  respondToRequest: async (requestId, status) => {
    const { data, error } = await supabase
      .from('campaign_requests')
      .update({ status, responded_at: new Date().toISOString() })
      .eq('id', requestId)
      .select().single()
    if (error) throw error
    return data
  },
}

// ─── BRAND ───────────────────────────────────────────────────────────────────
export const brandAPI = {
  getProfile: async (userId) => {
    const { data, error } = await supabase
      .from('brand_profiles')
      .select('*')
      .eq('user_id', userId)
      .single()
    if (error) throw error
    return data
  },

  updateProfile: async (userId, updates) => {
    const { data, error } = await supabase
      .from('brand_profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .select().single()
    if (error) throw error
    return data
  },

  sendRequest: async (payload) => {
    const { data, error } = await supabase
      .from('campaign_requests')
      .insert(payload)
      .select().single()
    if (error) throw error
    return data
  },

  getRequests: async (userId) => {
    const { data, error } = await supabase
      .from('campaign_requests')
      .select('*, creator_profiles(name, handle, category, belga_score, engagement_rate, followers, profile_pic)')
      .eq('brand_user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  },

  cancelRequest: async (requestId) => {
    const { error } = await supabase.from('campaign_requests').delete().eq('id', requestId)
    if (error) throw error
  },
}

// ─── BELGA SCORE CALC ─────────────────────────────────────────────────────────
export function calcBelgaScore(profile) {
  const eng = parseFloat(profile.engagement_rate) || 0
  const followers = parseInt(profile.followers) || 0
  const posts = parseInt(profile.posts_per_month || profile.posts_count) || 0
  const isLocal = (profile.location || '').toLowerCase().includes('belgaum') ||
                  (profile.location || '').toLowerCase().includes('belagavi')

  let score = 0
  // Engagement (max 40 pts) — 10% eng = 40, scaled
  score += Math.min((eng / 10) * 40, 40)
  // Followers (max 25 pts) — 50k = 25
  score += Math.min((followers / 50000) * 25, 25)
  // Consistency posts/month (max 20 pts) — 15 posts = 20
  score += Math.min((posts / 15) * 20, 20)
  // Local bonus (15 pts)
  score += isLocal ? 15 : 0

  return Math.round(Math.min(score, 100))
}
