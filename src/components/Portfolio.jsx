function Portfolio() {
  const projects = [
    { title: 'GPA Calculator', desc: 'Python CLI project for GPA calculation.' },
    { title: 'Library System', desc: 'Java + MySQL book management system.' },
    { title: 'React Portfolio', desc: 'This portfolio website built with React.' },
  ]

  return (
    <section id="portfolio" className="fade-in">
      <h2>Portfolio</h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Portfolio
