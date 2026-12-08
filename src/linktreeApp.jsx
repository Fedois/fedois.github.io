import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Linktree from './pages/linktree/Linktree'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Linktree />
  </StrictMode>
)