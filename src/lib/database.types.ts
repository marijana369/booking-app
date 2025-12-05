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
      services: {
        Row: {
          id: string
          name: string
          description: string | null
          duration_minutes: number
          price_text: string | null
          is_active: boolean
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          duration_minutes: number
          price_text?: string | null
          is_active?: boolean
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          duration_minutes?: number
          price_text?: string | null
          is_active?: boolean
        }
      }
      bookings: {
        Row: {
          id: string
          service_id: string | null
          date: string
          start_time: string
          end_time: string
          client_name: string
          client_email: string
          message: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          service_id?: string | null
          date: string
          start_time: string
          end_time: string
          client_name: string
          client_email: string
          message?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          service_id?: string | null
          date?: string
          start_time?: string
          end_time?: string
          client_name?: string
          client_email?: string
          message?: string | null
          status?: string
          created_at?: string
        }
      }
      users: {
        Row: {
          id: string
          email: string
          role: string
        }
        Insert: {
          id?: string
          email: string
          role?: string
        }
        Update: {
          id?: string
          email?: string
          role?: string
        }
      }
      availability_rules: {
        Row: {
          id: string
          weekday: number
          start_time: string
          end_time: string
          is_active: boolean
        }
        Insert: {
          id?: string
          weekday: number
          start_time: string
          end_time: string
          is_active?: boolean
        }
        Update: {
          id?: string
          weekday?: number
          start_time?: string
          end_time?: string
          is_active?: boolean
        }
      }
      blocked_slots: {
        Row: {
          id: string
          date: string
          start_time: string
          end_time: string
          reason: string | null
        }
        Insert: {
          id?: string
          date: string
          start_time: string
          end_time: string
          reason?: string | null
        }
        Update: {
          id?: string
          date?: string
          start_time?: string
          end_time?: string
          reason?: string | null
        }
      }
    }
  }
}
