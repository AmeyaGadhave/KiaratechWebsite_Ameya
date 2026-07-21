export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          role: 'admin' | 'recruiter' | 'client' | 'candidate'
          created_at: string
          full_name: string | null
          company: string | null
        }
        Insert: {
          id: string
          role?: 'admin' | 'recruiter' | 'client' | 'candidate'
          created_at?: string
          full_name?: string | null
          company?: string | null
        }
        Update: {
          id?: string
          role?: 'admin' | 'recruiter' | 'client' | 'candidate'
          created_at?: string
          full_name?: string | null
          company?: string | null
        }
      }
      applications: {
        Row: {
          id: string
          candidate_id: string
          job_id: string
          status: 'applied' | 'screening' | 'interviewing' | 'offered' | 'rejected'
          resume_url: string
          skills_extracted: Json
          embedding: string // pgvector representation
        }
      }
    }
  }
}
