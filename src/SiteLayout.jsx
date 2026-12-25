import './site.css'

function SiteLayout({ currentPage, children }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="index.html">KumarProjects</a>
        <nav aria-label="Main navigation">
          <a href="index.html" aria-current={currentPage === 'home' ? 'page' : undefined}>Home</a>
          <a href="https://github.com/Rudravns" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://itch.io/profile/rudravns" target="_blank" rel="noopener noreferrer">Itch.io</a>
          <a href="https://discord.com/users/1330721360493674550" target="_blank" rel="noopener noreferrer">Discord</a>
          <a href="https://scratch.mit.edu/users/Darkgamerz10/" target="_blank" rel="noopener noreferrer">Scratch</a>
          <a href="about.html" aria-current={currentPage === 'about' ? 'page' : undefined}>About</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">&copy; 2026 Kumar Projects. All rights reserved</footer>
    </div>
  )
}

export default SiteLayout