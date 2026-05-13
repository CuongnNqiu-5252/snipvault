import React, { useState } from 'react'
import { useKeywordSearch, useSemanticSearch } from '../../hooks/useSearch'
import SnippetCard from '../../components/snippet/SnippetCard'
import SnippetDrawer from '../../components/snippet/SnippetDrawer'
import SnippetForm from '../../components/snippet/SnippetForm'
import { AnimatePresence, motion } from 'framer-motion'
import Badge from '../../components/ui/Badge'

export default function Search() {
  const [q, setQ] = useState('')
  const [mode, setMode] = useState('keyword') // 'keyword' | 'semantic'
  
  const keywordQuery = useKeywordSearch(q, '')
  const semanticQuery = useSemanticSearch(q)

  const activeQuery = mode === 'keyword' ? keywordQuery : semanticQuery
  const { data: snippets, isLoading, isError } = activeQuery

  const [activeSnippet, setActiveSnippet] = useState(null)
  const [editSnippet, setEditSnippet] = useState(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
        <input 
          type="text" 
          placeholder="Search for concepts, languages, or code..." 
          value={q}
          onChange={e => setQ(e.target.value)}
          style={{ 
            width: '100%', 
            maxWidth: '600px',
            background: 'var(--bg-glass)', 
            border: '1px solid var(--border-glass-active)', 
            color: 'var(--text-primary)', 
            outline: 'none', 
            fontSize: '18px',
            padding: '16px 24px',
            borderRadius: '100px',
            boxShadow: 'var(--accent-cyan-glow)'
          }}
        />
        
        <div style={{ display: 'flex', gap: '8px', background: 'var(--bg-glass)', padding: '4px', borderRadius: '100px' }}>
          <button 
            onClick={() => setMode('keyword')}
            style={{ 
              padding: '8px 16px', 
              background: mode === 'keyword' ? 'var(--bg-glass-hover)' : 'transparent',
              color: mode === 'keyword' ? 'var(--text-primary)' : 'var(--text-secondary)',
              border: 'none',
              borderRadius: '100px',
              cursor: 'pointer'
            }}
          >
            ⌨ Keyword
          </button>
          <button 
            onClick={() => setMode('semantic')}
            style={{ 
              padding: '8px 16px', 
              background: mode === 'semantic' ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
              color: mode === 'semantic' ? 'var(--accent-violet)' : 'var(--text-secondary)',
              border: 'none',
              borderRadius: '100px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            ✦ Semantic <Badge type="status" style={{ fontSize: '10px', padding: '2px 6px' }}>Beta</Badge>
          </button>
        </div>
      </div>

      <div style={{ minHeight: '300px' }}>
        {q && isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '64px' }}>
            <div className="animate-pulse" style={{ color: 'var(--accent-cyan)' }}>Searching...</div>
          </div>
        ) : q && snippets?.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
            No snippets found. Try different keywords.
          </div>
        ) : q && isError ? (
          <div style={{ textAlign: 'center', padding: '64px', color: '#ef4444' }}>
            Search failed. Are embeddings ready?
          </div>
        ) : !q ? (
          <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
            Type above to start searching your vault.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '16px' }}>
            <AnimatePresence>
              {snippets?.map((snippet, i) => (
                <motion.div
                  key={snippet.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <SnippetCard snippet={snippet} onView={() => setActiveSnippet(snippet)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeSnippet && (
          <SnippetDrawer 
            snippet={activeSnippet} 
            onClose={() => setActiveSnippet(null)} 
            onEdit={() => {
              setEditSnippet(activeSnippet)
              setActiveSnippet(null)
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editSnippet && (
          <SnippetForm snippet={editSnippet} onClose={() => setEditSnippet(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
