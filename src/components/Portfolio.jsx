import FadeInSection from './FadeInSection';

function Portfolio() {
  const projects = [
    { title: 'Timetable/Calendar System', desc: 'Python CLI project for timetable management.' },
    { title: 'Job Application Web Development', desc: 'Full-stack web application for job applications using ASP.NET Core.' },
    { title: 'Library Management System', desc: 'Java project for managing library operations.' },
  ]

  return (
    <FadeInSection>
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
    </FadeInSection>
  )
}

export default Portfolio
