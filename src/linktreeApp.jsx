import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Linktree from './pages/linktree/Linktree'
import './index.css'
import './responsive.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'devicon/devicon.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Linktree />
  </StrictMode>
)