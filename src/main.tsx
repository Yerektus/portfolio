import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App'

// No <StrictMode>: its double mount detaches drei's <Html> portal in dev,
// which leaves the monitor blank.
createRoot(document.getElementById('root')!).render(<App />)
