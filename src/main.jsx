import { createRoot } from 'react-dom/client'
import '@fontsource/baloo-thambi-2/latin-600.css'
import '@fontsource/baloo-thambi-2/latin-700.css'
import '@fontsource/mukta-malar/latin-400.css'
import '@fontsource/mukta-malar/latin-600.css'
import './styles.css'
import { LangProvider } from './i18n.jsx'
import { App } from './App.jsx'

createRoot(document.getElementById('root')).render(<LangProvider><App /></LangProvider>)
