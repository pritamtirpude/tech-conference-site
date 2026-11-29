import { QueryClient } from '@tanstack/react-query'

export function getContext() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // Conference content changes rarely: reuse cached data for a minute
        // instead of refetching on every preload/navigation.
        staleTime: 60 * 1000,
      },
    },
  })

  return {
    queryClient,
  }
}
export default function TanstackQueryProvider() {}
