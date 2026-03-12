import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase, authAPI, creatorAPI, brandAPI } from '../lib/supabase'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      profile: null,
      role: null,
      loading: true,
      initialized: false,

      setUser: (user) => set({ user }),
      setProfile: (profile) => set({ profile }),
      setLoading: (loading) => set({ loading }),

      initialize: async () => {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const role = session.user.user_metadata?.role
          set({ user: session.user, role, loading: false })
          await get().fetchProfile(session.user.id, role)
        } else {
          set({ loading: false, initialized: true })
        }

        supabase.auth.onAuthStateChange(async (event, session) => {
          if (event === 'SIGNED_IN' && session?.user) {
            const role = session.user.user_metadata?.role
            set({ user: session.user, role })
            await get().fetchProfile(session.user.id, role)
          } else if (event === 'SIGNED_OUT') {
            set({ user: null, profile: null, role: null })
          }
        })
        set({ initialized: true })
      },

      fetchProfile: async (userId, role) => {
        try {
          const profile = role === 'creator'
            ? await creatorAPI.getProfile(userId)
            : await brandAPI.getProfile(userId)
          set({ profile, loading: false })
        } catch {
          set({ loading: false })
        }
      },

      signUp: async (payload) => {
        const data = await authAPI.signUp(payload)
        return data
      },

      signIn: async ({ email, password }) => {
        const data = await authAPI.signIn({ email, password })
        const role = data.user.user_metadata?.role
        set({ user: data.user, role })
        await get().fetchProfile(data.user.id, role)
        return data
      },

      signOut: async () => {
        await authAPI.signOut()
        set({ user: null, profile: null, role: null })
      },

      refreshProfile: async () => {
        const { user, role } = get()
        if (user) await get().fetchProfile(user.id, role)
      },

      updateProfile: async (updates) => {
        const { user, role } = get()
        if (!user) return
        const profile = role === 'creator'
          ? await creatorAPI.updateProfile(user.id, updates)
          : await brandAPI.updateProfile(user.id, updates)
        set({ profile })
        return profile
      },
    }),
    { name: 'belga-auth', partialize: (s) => ({ role: s.role }) }
  )
)
