import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard'
import Button from '../ui/Button'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createSnippet, updateSnippet } from '../../lib/api'

export default function SnippetForm({ snippet, onClose }) {
  const isEdit = !!snippet
  const queryClient = useQueryClient()
  
  const [title, setTitle] = useState(snippet?.title || '')
  const [language, setLanguage] = useState(snippet?.language || snippet?.programming_language || 'python')
  const [tags, setTags] = useState(snippet?.tags || [])
  const [tagInput, setTagInput] = useState('')
  const [code, setCode] = useState(snippet?.code || '')
  const [isPublic, setIsPublic] = useState(snippet?.is_public ?? false)

  const mutation = useMutation({
    mutationFn: (data) => isEdit ? updateSnippet(snippet.id, data) : createSnippet(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['snippets'] })
      queryClient.invalidateQueries({ queryKey: ['recommendations'] })
      onClose()
    }
  })

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()])
      }
      setTagInput('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const start = e.target.selectionStart
      const end = e.target.selectionEnd
      setCode(code.substring(0, start) + '  ' + code.substring(end))
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2
      }, 0)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aligning to prompt standard (FastAPI backend needs language or programming_language based on previous instructions)
    mutation.mutate({
      title,
      language,
      programming_language: language,
      code,
      tags,
      is_public: isPublic
    })
  }

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.7)',
          zIndex: 60,
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          style={{ width: '100%', maxWidth: '640px' }}
        >
          <GlassCard style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0 }}>{isEdit ? 'Edit Snippet' : 'New Snippet'}</h2>
              <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '24px', cursor: 'pointer' }}>×</button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input 
                autoFocus
                type="text" 
                placeholder="Snippet title..." 
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid var(--border-glass)',
                  padding: '8px 0',
                  fontSize: '20px',
                  color: 'var(--text-primary)',
                  outline: 'none'
                }}
              />

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>Language</label>
                  <select 
                    value={language}
                    onChange={e => setLanguage(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-glass)',
                      color: 'var(--text-primary)',
                      padding: '10px',
                      borderRadius: 'var(--radius-sm)',
                      outline: 'none',
                      appearance: 'none'
                    }}
                  >
                    <option value="python">Python</option>
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="rust">Rust</option>
                    <option value="go">Go</option>
                    <option value="sql">SQL</option>
                    <option value="bash">Bash</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>Visibility</label>
                  <div style={{ display: 'flex', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', padding: '4px' }}>
                    <button type="button" onClick={() => setIsPublic(true)} style={{ flex: 1, padding: '6px', background: isPublic ? 'var(--accent-cyan)' : 'transparent', color: isPublic ? 'var(--bg-void)' : 'var(--text-secondary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Public</button>
                    <button type="button" onClick={() => setIsPublic(false)} style={{ flex: 1, padding: '6px', background: !isPublic ? 'var(--bg-glass-hover)' : 'transparent', color: !isPublic ? 'var(--text-primary)' : 'var(--text-secondary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Private</button>
                  </div>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>Tags (Press Enter)</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', background: 'var(--bg-glass)', padding: '8px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-glass)' }}>
                  {tags.map(tag => (
                    <span key={tag} style={{ background: 'var(--bg-void)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {tag}
                      <button type="button" onClick={() => setTags(tags.filter(t => t !== tag))} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>×</button>
                    </span>
                  ))}
                  <input 
                    type="text" 
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder="add tag..."
                    style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', flex: 1, minWidth: '80px' }}
                  />
                </div>
              </div>

              <div>
                <textarea 
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  required
                  placeholder="# Paste your code here..."
                  style={{
                    width: '100%',
                    minHeight: '200px',
                    background: '#0a0a12',
                    border: '1px solid var(--border-glass)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '16px',
                    color: 'var(--text-primary)',
                    fontFamily: "'Fira Code', monospace",
                    fontSize: '14px',
                    lineHeight: 1.5,
                    resize: 'vertical',
                    outline: 'none'
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--border-glass-active)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-glass)'}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                <Button type="submit" variant="primary" loading={mutation.isPending}>Save Snippet</Button>
              </div>
            </form>
          </GlassCard>
        </motion.div>
      </motion.div>
    </>
  )
}
