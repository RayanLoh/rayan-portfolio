function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="navbar">
      <h1 className="logo">Rayan Portfolio</h1>

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button className="theme-toggle" onClick={toggleDarkMode}>
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  )
}

export default Navbar
