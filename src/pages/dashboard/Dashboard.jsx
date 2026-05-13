import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/layout/Sidebar'
import TopBar from '../../components/layout/TopBar'
import SnippetForm from '../../components/snippet/SnippetForm'
import { AnimatePresence } from 'framer-motion'

export default function Dashboard() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      <Sidebar />
      <div style={{ flex: 1, marginLeft: '240px', display: 'flex', flexDirection: 'column' }}>
        <TopBar onNewSnippet={() => setIsFormOpen(true)} />
        <main style={{ padding: '32px', flex: 1, position: 'relative' }}>
          <Outlet />
        </main>
      </div>

      <AnimatePresence>
        {isFormOpen && (
          <SnippetForm onClose={() => setIsFormOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}
