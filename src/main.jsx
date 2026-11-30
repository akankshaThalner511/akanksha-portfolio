import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// v2 — clean light editorial redesign. The previous design is still in ./Portfolio.jsx.
import App from './v2/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
