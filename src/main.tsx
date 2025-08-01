import React from 'react'
import ReactDOM from 'react-dom/client'
import { Sidebar } from './components/organisms'
import { DrawerProvider } from './providers/DrawerProvider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DrawerProvider>
      <Sidebar menuEndpoint="http://localhost:3003/api/menu" />
    </DrawerProvider>
  </React.StrictMode>
)
