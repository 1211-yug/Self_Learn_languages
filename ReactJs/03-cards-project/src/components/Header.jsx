const Header = () => {
  return (
    <header className="site-header">
      <a className="site-brand" href="#jobs">careerly<span>.</span></a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#jobs">Find jobs</a>
        <a href="#footer">About</a>
      </nav>
      <a className="header-cta" href="#jobs">Explore jobs</a>
    </header>
  )
}

export default Header
