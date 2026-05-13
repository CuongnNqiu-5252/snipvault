import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getRecommendations } from '../../lib/api'
import SnippetCard from '../../components/snippet/SnippetCard'
import SnippetDrawer from '../../components/snippet/SnippetDrawer'
import SnippetForm from '../../components/snippet/SnippetForm'
import { AnimatePresence, motion } from 'framer-motion'

export default function Recommendations() {
  const [activeSnippet, setActiveSnippet] = useState(null)
  const [editSnippet, setEditSnippet] = useState(null)

  const { data: snippets, isLoading } = useQuery({
    queryKey: ['recommendations'],
    queryFn: () => getRecommendations()
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ marginBottom: '16px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, margin: '0 0 8px 0', color: 'var(--accent-cyan)' }}>
          ✦ Based on your recent activity
        </h2>
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
          AI-curated snippets you might find useful right now.
        </p>
      </div>

      {isLoading ? (
        <div className="text-muted">Generating recommendations...</div>
      ) : snippets?.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          Browse some snippets first — we'll personalize your feed.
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
