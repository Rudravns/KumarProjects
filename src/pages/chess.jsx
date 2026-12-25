import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SiteLayout from '../SiteLayout.jsx'

export function AboutPage() {
  return (
    <SiteLayout currentPage="about">
      <section className="content">
        <p className="eyebrow">About this starter</p>
        <h1>Each page is a real HTML entry point.</h1>
        <p className="intro">
          Add pages as HTML files, connect each one to a React entry module, and register it in
          <code> vite.config.js</code>. Vite builds every page into the static <code>dist</code> folder.
        </p>
        <a className="text-link" href="index.html">Back to home</a>
      </section>
    </SiteLayout>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AboutPage />
  </StrictMode>,
)
