import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import App from './App'
import { CartProvider } from './store/cart'
import { runPreloader } from './lib/preloader'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CartProvider><App /></CartProvider>
    </BrowserRouter>
  </StrictMode>,
)

void runPreloader()
