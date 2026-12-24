import './site.css'

function SiteLayout({ currentPage, children }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="index.html">KumarProjects</a>
        <nav aria-label="Main navigation">
          <a href="index.html" aria-current={currentPage === 'home' ? 'page' : undefined}>Home</a>
          <a href="about.html" aria-current={currentPage === 'about' ? 'page' : undefined}>About</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">A static multi-page React site powered by Vite.</footer>
    </div>
  )
}

export default SiteLayout
