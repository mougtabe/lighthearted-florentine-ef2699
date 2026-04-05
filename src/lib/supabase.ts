import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
})

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          full_name: string
          avatar_url: string | null
          bio: string | null
          role: 'student' | 'mentor' | 'admin'
          xp: number
          badges: string[]
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      posts: {
        Row: {
          id: string
          user_id: string
          content: string
          type: 'lesson' | 'project' | 'question' | 'announcement'
          likes: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['posts']['Row'], 'id' | 'likes' | 'created_at'>
        Update: Partial<Database['public']['Tables']['posts']['Insert']>
      }
      comments: {
        Row: {
          id: string
          post_id: string
          user_id: string
          content: string
          likes: number
          parent_id: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['comments']['Row'], 'id' | 'likes' | 'created_at'>
        Update: Partial<Database['public']['Tables']['comments']['Insert']>
      }
      messages: {
        Row: {
          id: string
          user_id: string
          content: string
          type: 'user' | 'bot'
          room: 'global' | string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['messages']['Insert']>
      }
      projects: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string
          demo_url: string | null
          repo_url: string | null
          thumbnail_url: string | null
          tags: string[]
          likes: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['projects']['Row'], 'id' | 'likes' | 'created_at'>
        Update: Partial<Database['public']['Tables']['projects']['Insert']>
      }
      mentorship_requests: {
        Row: {
          id: string
          student_id: string
          mentor_id: string
          message: string
          status: 'pending' | 'accepted' | 'rejected'
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['mentorship_requests']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['mentorship_requests']['Insert']>
      }
      progress: {
        Row: {
          id: string
          user_id: string
          course_id: string
          lesson_id: string
          completed: boolean
          score: number | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['progress']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['progress']['Insert']>
      }
    }
  }
}
