import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getRelated } from '../../lib/api'
import SnippetCard from './SnippetCard'

export default function RelatedSnippets({ snippetId }) {
  const { data, isLoading } = useQuery({
    queryKey: ['related', snippetId],
    queryFn: () => getRelated(snippetId),
    enabled: !!snippetId
  })

  if (isLoading) return <div className="text-muted">Loading related snippets...</div>
  if (!data || data.length === 0) return <div className="text-muted">No related snippets found.</div>

  return (
    <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '16px' }}>
      {data.map(snippet => (
        <div key={snippet.id} style={{ minWidth: '300px', maxWidth: '300px' }}>
          <SnippetCard snippet={snippet} onView={() => {}} />
        </div>
      ))}
    </div>
  )
}
