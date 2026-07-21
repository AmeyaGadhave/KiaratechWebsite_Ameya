import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-url.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Mock authentication helper for frontend testing
export const mockSession = {
  user: {
    id: "mock-user-id",
    email: "enterprise@kiaratech.com",
    role: "admin", // can be admin, recruiter, client, candidate
  }
}
