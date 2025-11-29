import React from 'react'
import { PostHogProvider } from 'posthog-js/react'

interface PostHogIntegrationProviderProps {
  children: React.ReactNode
}

const PostHogIntegrationProvider: React.FC<PostHogIntegrationProviderProps> = ({ children }) => {
  return (
    <PostHogProvider
      apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY}
      options={{
        api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
        defaults: '2025-05-24',
        capture_exceptions: true, // This enables capturing exceptions using Error Tracking
        debug: import.meta.env.MODE === 'development',
      }}
    >
      {children}
    </PostHogProvider>
  )
}

export default PostHogIntegrationProvider
