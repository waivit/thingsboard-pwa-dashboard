import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Sarabun, self-hosted so it works offline: only the weights the styles use. Each file
// declares every subset with a unicode-range, so browsers fetch just Thai + Latin.
import '@fontsource/sarabun/400.css'
import '@fontsource/sarabun/600.css'
import '@fontsource/sarabun/700.css'
import '@fontsource/sarabun/800.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
