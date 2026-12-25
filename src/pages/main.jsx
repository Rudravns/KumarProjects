import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SiteLayout from '../SiteLayout.jsx'
import { LanguageCarousel } from "../components/LanguageCarousel.jsx"
import { ProjectCarousel } from "../components/projectCarousel.jsx"
import HorizontalTimeline from "../components/Timeline.jsx"

export function HomePage() {
  return (
    <SiteLayout currentPage="home">
      <section className="hero">
        <p className="eyebrow">COMPUTER SCIENCE PROJECTS</p>
        <h1>Kumar Projects</h1>
        <p className="intro">
          Explore the journey of all the fun and passionate projects created by Rudransh
        </p>
        <a className="button" href="projects.html">View all Projects</a>
      </section>

      <LanguageCarousel />

      <ProjectCarousel />

      <section className="hero timeline-section">
        <h2>Timeline</h2>
        <p className="intro">
          My Coding journey from starting to now
        </p>

        <HorizontalTimeline/>
      </section>
    </SiteLayout>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HomePage />
  </StrictMode>,
)