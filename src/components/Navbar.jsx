// 1. 从 props 中解构出 activeSection
function Navbar({ darkMode, toggleDarkMode, activeSection }) {
  return (
    <nav className="navbar">
      <h1 className="logo">Rayan Portfolio</h1>

      <ul className="nav-links">
        {/* 2. 根据 activeSection 的值动态添加 'active' class */}
        <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a></li>
        <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
        <li><a href="#portfolio" className={activeSection === 'portfolio' ? 'active' : ''}>Portfolio</a></li>
        <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
      </ul>

      <button className="dark-mode-toggle" onClick={toggleDarkMode}>
        <span className="icon">{darkMode ? "☀️" : "🌙"}</span>
        <span className="text">{darkMode ? "Light" : "Dark"}</span>
      </button>
    </nav>
  )
}

export default Navbar;