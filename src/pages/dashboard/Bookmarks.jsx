import React, { useState } from 'react'
import { useBookmarks } from '../../hooks/useBookmarks'
import SnippetCard from '../../components/snippet/SnippetCard'
import SnippetDrawer from '../../components/snippet/SnippetDrawer'
import SnippetForm from '../../components/snippet/SnippetForm'
import { AnimatePresence, motion } from 'framer-motion'

export default function Bookmarks() {
  const [activeSnippet, setActiveSnippet] = useState(null)
  const [editSnippet, setEditSnippet] = useState(null)

  const { data: snippets, isLoading } = useBookmarks()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {isLoading ? (
        <div className="text-muted">Loading bookmarks...</div>
      ) : snippets?.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          You have no bookmarks. Star a snippet to see it here!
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
