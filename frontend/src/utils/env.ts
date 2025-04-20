interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_ENABLE_FEATURE_X: string
  readonly VITE_GOOGLE_MAPS_API_KEY: string
  readonly VITE_ANALYTICS_ID: string
  readonly VITE_ENV: 'development' | 'production' | 'staging'
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
}

// Helper function to get environment variables with type safety
export const getEnv = (key: keyof ImportMetaEnv): string => {
  const value = import.meta.env[key]
  if (!value) {
    throw new Error(`Environment variable ${key} is not defined`)
  }
  return value
}

// Example usage:
// const apiUrl = getEnv('VITE_API_URL')
// const isFeatureXEnabled = getEnv('VITE_ENABLE_FEATURE_X') === 'true' 