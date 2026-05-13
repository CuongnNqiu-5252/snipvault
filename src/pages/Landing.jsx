import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import Badge from '../components/ui/Badge'

export default function Landing() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '0 24px' }}>
        <div style={{ 
          position: 'absolute', top: '-20%', left: '-10%', width: '600px', height: '600px', 
          background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, rgba(0,0,0,0) 70%)', 
          zIndex: 0, pointerEvents: 'none' 
        }} />
        <div style={{ 
          position: 'absolute', bottom: '-20%', right: '-10%', width: '600px', height: '600px', 
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(0,0,0,0) 70%)', 
          zIndex: 0, pointerEvents: 'none' 
        }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '64px', alignItems: 'center', zIndex: 1, position: 'relative', width: '100%' }}>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <span style={{ 
                display: 'inline-block', padding: '6px 12px', background: 'var(--bg-glass)', 
                border: '1px solid var(--border-glass)', borderRadius: '100px', fontSize: '13px', 
                color: 'var(--text-secondary)', marginBottom: '24px' 
              }}>
                ✦ AI-Powered · Open Source
              </span>
              <h1 style={{ fontFamily: 'var(--font-syne)', fontSize: '72px', lineHeight: 1.1, margin: 0, letterSpacing: '-0.02em' }}>
                Code once.<br/>
                <span style={{ color: 'var(--accent-cyan)' }}>Find it always.</span>
              </h1>
            </div>
            
            <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '480px', margin: 0 }}>
              SnipVault uses AI to summarize your code, generate semantic embeddings, and surface the right snippet exactly when you need it.
            </p>
            
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <Link to="/register">
                <Button variant="primary" size="lg">Start for free →</Button>
              </Link>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Button variant="ghost" size="lg">View on GitHub</Button>
              </a>
            </div>
            
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Built on FastAPI · MongoDB · OpenAI
            </div>
          </div>

          <div style={{ flex: 1, perspective: '1000px', display: 'flex', justifyContent: 'center' }}>
            <motion.div 
              className="animate-float"
              style={{ width: '100%', maxWidth: '480px', transform: 'rotateY(-5deg) rotateX(5deg)' }}
            >
              <GlassCard style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Badge type="language" value="python">Python</Badge>
                  <h3 style={{ margin: 0, fontSize: '18px' }}>Binary Search</h3>
                </div>
                
                <div style={{ background: '#0a0a12', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-glass)' }}>
                  <pre style={{ margin: 0, color: 'var(--text-primary)', fontFamily: "'Fira Code', monospace", fontSize: '14px', lineHeight: 1.5 }}>
                    <span style={{ color: '#c678dd' }}>def</span> <span style={{ color: '#61afef' }}>binary_search</span>(arr, x):<br/>
                    {'    '}lo, hi = <span style={{ color: '#d19a66' }}>0</span>, <span style={{ color: '#56b6c2' }}>len</span>(arr)-<span style={{ color: '#d19a66' }}>1</span><br/>
                    {'    '}<span style={{ color: '#c678dd' }}>while</span> lo &lt;= hi:
                  </pre>
                </div>
                
                <div style={{ padding: '12px', borderLeft: '2px solid var(--accent-violet)', background: 'rgba(139, 92, 246, 0.05)', fontSize: '14px', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                  Efficient O(log n) search algorithm for sorted arrays using divide and conquer...
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Badge type="tag">algorithm</Badge>
                    <Badge type="tag">search</Badge>
                  </div>
                  <span className="animate-pulse" style={{ color: 'var(--accent-violet)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    ● AI Analyzed
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          </div>
          
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '96px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-syne)', fontSize: '40px', marginBottom: '64px' }}>
          Everything you need to manage code
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          <GlassCard hover style={{ padding: '32px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0, 212, 255, 0.1)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', fontSize: '24px' }}>
              ⚡
            </div>
            <h3 style={{ fontFamily: 'var(--font-syne)', fontSize: '20px', marginBottom: '12px' }}>Instant AI Analysis</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, fontSize: '15px' }}>
              Paste code and instantly get an AI-generated summary and relevant tags in seconds.
            </p>
          </GlassCard>

          <GlassCard hover style={{ padding: '32px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0, 212, 255, 0.1)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', fontSize: '24px' }}>
              🔍
            </div>
            <h3 style={{ fontFamily: 'var(--font-syne)', fontSize: '20px', marginBottom: '12px' }}>Semantic Search</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, fontSize: '15px' }}>
              Find snippets by concept, not keyword. Searching for "fast sort" brings up quicksort automatically.
            </p>
          </GlassCard>

          <GlassCard hover style={{ padding: '32px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0, 212, 255, 0.1)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', fontSize: '24px' }}>
              📌
            </div>
            <h3 style={{ fontFamily: 'var(--font-syne)', fontSize: '20px', marginBottom: '12px' }}>Smart Organization</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, fontSize: '15px' }}>
              Filter by language, manage tags seamlessly, and bookmark your most-used logic.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '96px 24px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '24px', left: '10%', right: '10%', height: '2px', background: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(0,212,255,0.2) 10px, rgba(0,212,255,0.2) 20px)', zIndex: 0 }} />
          
          {[
            { n: 1, t: 'Paste Code', d: 'Drop in your raw snippets' },
            { n: 2, t: 'AI Processes', d: 'Extracts concepts & semantics' },
            { n: 3, t: 'Search & Reuse', d: 'Find them instantly forever' }
          ].map(step => (
            <div key={step.n} style={{ flex: 1, zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--bg-void)', border: '2px solid var(--accent-cyan)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '20px', marginBottom: '24px' }}>
                {step.n}
              </div>
              <h4 style={{ fontFamily: 'var(--font-syne)', fontSize: '18px', marginBottom: '8px' }}>{step.t}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '96px 24px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2))', padding: '1px', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ background: 'var(--bg-void)', padding: '64px 32px', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-syne)', fontSize: '40px', marginBottom: '16px' }}>Your snippets deserve better.</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', marginBottom: '32px' }}>Start organizing your code with AI today.</p>
            <Link to="/register">
              <Button variant="primary" size="lg">Create your vault →</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '32px 24px', borderTop: '1px solid var(--border-glass)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', color: 'var(--text-muted)', fontSize: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--accent-cyan)' }}>✦</span> SnipVault
        </div>
        <div>
          Built with FastAPI + OpenAI
        </div>
      </footer>
    </div>
  )
}
