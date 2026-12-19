import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/caveat/latin-600.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/sections.css'
import App from './App'

const root = document.getElementById('root')
if (root.hasChildNodes()) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
