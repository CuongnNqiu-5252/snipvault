import { useQuery } from '@tanstack/react-query'
import { keywordSearch, semanticSearch } from '../lib/api'

export function useKeywordSearch(q, language) {
  return useQuery({
    queryKey: ['search', 'keyword', q, language],
    queryFn: () => keywordSearch(q, language),
    enabled: !!q,
  })
}

export function useSemanticSearch(q) {
  return useQuery({
    queryKey: ['search', 'semantic', q],
    queryFn: () => semanticSearch(q),
    enabled: !!q,
  })
}
