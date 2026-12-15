import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

function loadPortfolio() {
  const query = new URLSearchParams(window.location.search)
  if (query.has('muji')) return import('./AppMuji.jsx')
  if (query.has('classic')) return import('./App.jsx')
  return import('../korea-circuit/Portfolio.jsx')
}

loadPortfolio().then((module) => {
  const Portfolio = module.default
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Portfolio />
    </StrictMode>,
  )
})
