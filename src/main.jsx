import { StrictMode } from 'react' //finding msitakes
import { createRoot } from 'react-dom/client'   //html div root
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
