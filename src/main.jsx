import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import CampaignDoor from './components/CampaignDoor.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CampaignDoor>
      <App />
    </CampaignDoor>
  </StrictMode>,
)
