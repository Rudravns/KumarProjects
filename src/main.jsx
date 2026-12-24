import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SiteLayout from './SiteLayout.jsx'

export function HomePage() {
  return (
    <SiteLayout currentPage="home">
      <section className="hero">
        <p className="eyebrow">Vite + React starter</p>
        <h1>A clean start for your next project.</h1>
        <p className="intro">
          Build fast, responsive pages with React components and publish them as static files.
        </p>
        <a className="button" href="about.html">Explore the about page</a>
      </section>
    </SiteLayout>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HomePage />
  </StrictMode>,
)
