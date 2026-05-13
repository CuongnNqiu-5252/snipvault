import React, { useState } from 'react'
import { useSnippets } from '../../hooks/useSnippets'
import SnippetCard from '../../components/snippet/SnippetCard'
import SnippetDrawer from '../../components/snippet/SnippetDrawer'
import SnippetForm from '../../components/snippet/SnippetForm'
import { AnimatePresence, motion } from 'framer-motion'

export default function AllSnippets() {
  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('')
  const [activeSnippet, setActiveSnippet] = useState(null)
  const [editSnippet, setEditSnippet] = useState(null)

  const { data: snippets, isLoading } = useSnippets({ q: search, language })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', gap: '16px', background: 'var(--bg-glass)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
        <input 
          type="text" 
          placeholder="Search snippets..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', fontSize: '15px' }}
        />
        <select 
          value={language}
          onChange={e => setLanguage(e.target.value)}
          style={{ background: 'var(--bg-void)', border: '1px solid var(--border-glass)', color: 'var(--text-primary)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', outline: 'none' }}
        >
          <option value="">All Languages</option>
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="rust">Rust</option>
          <option value="go">Go</option>
          <option value="sql">SQL</option>
          <option value="bash">Bash</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-muted">Loading snippets...</div>
      ) : snippets?.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          No snippets found. Create one to get started!
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '16px' }}>
          <AnimatePresence>
            {snippets?.map(snippet => (
              <motion.div
                key={snippet.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <SnippetCard snippet={snippet} onView={() => setActiveSnippet(snippet)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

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
