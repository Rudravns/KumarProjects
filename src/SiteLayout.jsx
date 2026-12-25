import { useEffect } from 'react'
import InteractiveBackground from './components/InteractiveBackground.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './site.css'

const SPOTLIGHT_SELECTOR = '.project-card, .h-card, .carousel-section'

function SiteLayout({ currentPage, children }) {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let activeCard = null

    const clearSpotlight = () => {
      if (activeCard) {
        activeCard.style.removeProperty('--mx')
        activeCard.style.removeProperty('--my')
        activeCard = null
      }
    }

    const handlePointerMove = (event) => {
      if (motionQuery.matches) {
        clearSpotlight()
        return
      }

      const target = event.target instanceof Element ? event.target.closest(SPOTLIGHT_SELECTOR) : null
      if (!target) {
        clearSpotlight()
        return
      }

      if (activeCard && activeCard !== target) {
        activeCard.style.removeProperty('--mx')
        activeCard.style.removeProperty('--my')
      }

      activeCard = target
      const rect = target.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      target.style.setProperty('--mx', `${x.toFixed(1)}px`)
      target.style.setProperty('--my', `${y.toFixed(1)}px`)
    }

    const handlePointerLeave = () => {
      clearSpotlight()
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)

    return () => {
      clearSpotlight()
      document.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('blur', handlePointerLeave)
    }
  }, [])

  return (
    <div className="site-shell">
      <InteractiveBackground />
      <header className="site-header">
        <a className="brand" href="index.html" aria-label="KumarProjects home">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
        </a>
        <div className="header-actions">
          <nav aria-label="Main navigation">
            <a href="index.html" aria-current={currentPage === 'home' ? 'page' : undefined}>Home</a>
            <a href="projects.html" aria-current={currentPage === 'projects' ? 'page' : undefined}>Projects</a>
            <a href="https://github.com/Rudravns" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://itch.io/profile/rudravns" target="_blank" rel="noopener noreferrer">Itch.io</a>
            <a href="https://discord.com/users/1330721360493674550" target="_blank" rel="noopener noreferrer">Discord</a>
            <a href="https://scratch.mit.edu/users/Darkgamerz10/" target="_blank" rel="noopener noreferrer">Scratch</a>
            <a href="https://code211.net" target="_blank" rel="noopener noreferrer" className="nav-link nav-link-external"> Code211 ↗ </a>
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">&copy; 2026 Kumar Projects. All rights reserved</footer>
    </div>
  )
}

export default SiteLayout
