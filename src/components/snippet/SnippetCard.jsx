import React from 'react'
import GlassCard from '../ui/GlassCard'
import Badge from '../ui/Badge'
import ReactMarkdown from 'react-markdown'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toggleBookmark } from '../../lib/api'
import { useSnippet } from '../../hooks/useSnippets'

// Added Markdown support for AI summaries based on prior conversation history
function MarkdownSummary({ content }) {
  return (
    <div className="markdown-summary" style={{
      fontFamily: 'var(--font-outfit)',
      fontSize: '14px',
      color: 'var(--text-secondary)',
      lineHeight: '1.5'
    }}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  )
}

export default function SnippetCard({ snippet: initialSnippet, onView }) {
  const queryClient = useQueryClient()
  
  // If the snippet is pending, this will poll every 3 seconds
  const isInitiallyPending = initialSnippet.status === 'pending'
  const { data: fetchedSnippet } = useSnippet(isInitiallyPending ? initialSnippet.id : null, isInitiallyPending)
  const snippet = fetchedSnippet || initialSnippet

  const isPending = snippet.status === 'pending'
  const language = snippet.language || snippet.programming_language || 'text'

  const bookmarkMutation = useMutation({
    mutationFn: () => toggleBookmark(snippet.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['snippets'] })
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] })
      queryClient.invalidateQueries({ queryKey: ['recommendations'] })
    }
  })

  const codePreview = snippet.code ? snippet.code.split('\n').slice(0, 3).join('\n') : ''

  return (
    <GlassCard 
      hover 
      style={{ display: 'flex', flexDirection: 'column', padding: '16px', gap: '12px' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Badge type="language" value={language}>{language}</Badge>
          <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>{snippet.title}</h3>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={(e) => { e.stopPropagation(); bookmarkMutation.mutate() }}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: snippet.is_bookmarked ? 'var(--accent-cyan)' : 'var(--text-muted)',
              fontSize: '18px'
            }}
          >
            {snippet.is_bookmarked ? '★' : '☆'}
          </button>
        </div>
      </div>

      <div style={{ background: '#0d0d16', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-glass)' }}>
        <pre style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)', fontFamily: "'Fira Code', monospace", overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {codePreview}
          {snippet.code?.split('\n').length > 3 && '\n...'}
        </pre>
      </div>

      {isPending ? (
        <div style={{ padding: '8px 12px', borderLeft: '2px solid var(--accent-violet)', background: 'rgba(139, 92, 246, 0.05)' }}>
          <span className="animate-pulse" style={{ color: 'var(--accent-violet)', fontSize: '13px', fontStyle: 'italic' }}>
            ⟳ AI analyzing...
          </span>
        </div>
      ) : (
        <div style={{ padding: '8px 12px', borderLeft: '2px solid var(--accent-violet)', background: 'rgba(139, 92, 246, 0.05)' }}>
          <div style={{ color: 'var(--accent-violet)', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>✦ AI Summary</div>
          {snippet.summary ? (
            <MarkdownSummary content={snippet.summary} />
          ) : (
            <span style={{ fontSize: '14px', fontStyle: 'italic', color: 'var(--text-muted)' }}>No summary available</span>
          )}
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {(snippet.tags || []).map(tag => (
          <Badge key={tag} type="tag">{tag}</Badge>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-glass)', fontSize: '12px', color: 'var(--text-muted)' }}>
        <span>{snippet.is_public ? 'Public' : 'Private'} · {new Date(snippet.created_at || Date.now()).toLocaleDateString()}</span>
        <button 
          onClick={onView}
          style={{ background: 'transparent', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontWeight: 500 }}
        >
          View
        </button>
      </div>
    </GlassCard>
  )
}
