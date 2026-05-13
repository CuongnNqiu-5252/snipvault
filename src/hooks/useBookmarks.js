import { useQuery } from '@tanstack/react-query'
import { getBookmarks } from '../lib/api'

export function useBookmarks() {
  return useQuery({
    queryKey: ['bookmarks'],
    queryFn: () => getBookmarks(),
  })
}
