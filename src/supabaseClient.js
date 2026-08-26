import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hvwhwbmjdrnrehwbsnzr.supabase.co'  
const supabaseAnonKey = 'sb_publishable_Njx3US3VozJLdPRM4F49wA_9B64lY_N' 

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
