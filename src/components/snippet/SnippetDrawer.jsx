import React from 'react'
import { motion } from 'framer-motion'
import Badge from '../ui/Badge'
import CodeBlock from '../ui/CodeBlock'
import GlassCard from '../ui/GlassCard'
import Button from '../ui/Button'
import ReactMarkdown from 'react-markdown'
import RelatedSnippets from './RelatedSnippets'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteSnippet } from '../../lib/api'

export default function SnippetDrawer({ snippet, onClose, onEdit }) {
  const queryClient = useQueryClient()
  const language = snippet.language || snippet.programming_language || 'text'

  const delMutation = useMutation({
    mutationFn: () => deleteSnippet(snippet.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['snippets'] })
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] })
      queryClient.invalidateQueries({ queryKey: ['recommendations'] })
      onClose()
    }
  })

  if (!snippet) return null

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 40,
          backdropFilter: 'blur(4px)'
        }}
        onClick={onClose}
      />
      
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '600px',
          background: 'var(--bg-void)',
          borderLeft: '1px solid var(--border-glass)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-10px 0 30px rgba(0,0,0,0.5)'
        }}
      >
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-glass)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Badge type="language" value={language}>{language}</Badge>
            <h2 style={{ margin: 0, fontSize: '20px' }}>{snippet.title}</h2>
          </div>
          <button 
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '24px', cursor: 'pointer' }}
          >
            ×
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <CodeBlock code={snippet.code} language={language} />

          <GlassCard style={{ padding: '16px', borderLeft: '3px solid var(--accent-violet)' }}>
            <div style={{ color: 'var(--accent-violet)', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>✦ AI Summary</div>
            {snippet.summary ? (
              <div style={{ fontSize: '15px', color: 'var(--text-primary)', lineHeight: 1.6 }} className="markdown-summary">
                <ReactMarkdown>{snippet.summary}</ReactMarkdown>
              </div>
            ) : (
              <span style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
                {snippet.status === 'pending' ? 'AI is analyzing this snippet...' : 'No summary available.'}
              </span>
            )}
          </GlassCard>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(snippet.tags || []).map(tag => (
              <Badge key={tag} type="tag">{tag}</Badge>
            ))}
          </div>

          <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', gap: '16px' }}>
            <span>Visibility: <strong style={{ color: 'var(--text-primary)' }}>{snippet.is_public ? 'Public' : 'Private'}</strong></span>
            <span>Created: <strong style={{ color: 'var(--text-primary)' }}>{new Date(snippet.created_at || Date.now()).toLocaleDateString()}</strong></span>
          </div>

          <div style={{ marginTop: '16px' }}>
            <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Related snippets</h3>
            <RelatedSnippets snippetId={snippet.id} />
          </div>
        </div>

        <div style={{ padding: '24px', borderTop: '1px solid var(--border-glass)', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <Button variant="danger" onClick={() => {
            if (confirm('Are you sure you want to delete this snippet?')) delMutation.mutate()
          }}>
            Delete
          </Button>
          <Button variant="ghost" onClick={onEdit}>
            Edit
          </Button>
        </div>
      </motion.div>
    </>
  )
}
