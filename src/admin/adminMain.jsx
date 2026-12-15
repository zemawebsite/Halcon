import React from 'react'
import ReactDOM from 'react-dom/client'
import '../index.css'
import { SiteContentProvider } from '../context/SiteContentContext'
import AdminDashboard from './AdminDashboard'

ReactDOM.createRoot(document.getElementById('admin-root')).render(
  <React.StrictMode>
    <SiteContentProvider>
      <AdminDashboard />
    </SiteContentProvider>
  </React.StrictMode>,
)
