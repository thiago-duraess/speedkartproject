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
      reservations: {
        Row: {
          id: string
          created_at: string
          customer_name: string
          customer_phone: string
          date: string
          duration: string
          people: number
          status: 'active' | 'cancelled'
          time: string
          updated_at: string
        }
        Insert: {
          id?: string
          created_at?: string
          customer_name: string
          customer_phone: string
          date: string
          duration: string
          people: number
          status?: 'active' | 'cancelled'
          time: string
          updated_at?: string
        }
        Update: {
          id?: string
          created_at?: string
          customer_name?: string
          customer_phone?: string
          date?: string
          duration?: string
          people?: number
          status?: 'active' | 'cancelled'
          time?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}