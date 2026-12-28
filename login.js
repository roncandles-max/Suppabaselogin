import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://supabase.co'
const supabaseAnonKey = 'your-anon-public-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 1. Register a new user
async function signUpUser(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
  })

  if (error) {
    console.error('Signup error:', error.message)
    return null
  }
  
  // Note: By default, Supabase sends a confirmation email before allowing login
  console.log('User signed up:', data.user)
  return data.user
}

// 2. Log in an existing user
async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  })

  if (error) {
    console.error('Login error:', error.message)
    return null
  }

  console.log('Logged in! Session:', data.session)
  return data.user
}

// 3. Log out the current user
async function logoutUser() {
  const { error } = await supabase.auth.signOut()
  if (error) console.error('Logout error:', error.message)

}

// Listen for auth state changes (SIGNED_IN, SIGNED_OUT, etc.)
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN') {
    console.log('Active user:', session.user)
  } else if (event === 'SIGNED_OUT') {
    console.log('User signed out')
  }
})

