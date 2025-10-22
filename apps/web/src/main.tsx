import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '@inkmeter/design-tokens/theme.css'
import AppLayout from './App.js'
import OverviewPage from './pages/Overview.js'
import DocumentDetailPage from './pages/DocumentDetail.js'
import SettingsPage from './pages/Settings.js'
import './styles/global.css'

if (typeof window !== 'undefined') {
  const html = document.documentElement
  const stored = window.localStorage.getItem('theme')
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? false
  const nextTheme = stored ?? (prefersDark ? 'dark' : 'light')
  html.setAttribute('data-theme', nextTheme)
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: 'document', element: <DocumentDetailPage /> },
      { path: 'settings', element: <SettingsPage /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
