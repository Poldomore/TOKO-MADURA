import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://your-project-url.supabase.co'
const supabaseAnonKey = 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Comment {
  id: string
  product_id: number
  user_name: string
  comment: string
  rating: number
  created_at: string
}