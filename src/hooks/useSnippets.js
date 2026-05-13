import { useQuery } from '@tanstack/react-query'
import { getSnippets, getSnippet } from '../lib/api'

export function useSnippets(params) {
  return useQuery({
    queryKey: ['snippets', params],
    queryFn: () => getSnippets(params),
  })
}

export function useSnippet(id, isCurrentlyPending = false) {
  return useQuery({
    queryKey: ['snippets', id],
    queryFn: () => getSnippet(id),
    enabled: !!id,
    refetchInterval: (query) => {
      // Poll every 3 seconds if status is pending
      const status = query.state?.data?.status
      if (status === 'pending') return 3000;
      if (status === undefined && isCurrentlyPending) return 3000;
      return false;
    }
  })
}
