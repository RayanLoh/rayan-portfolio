import FadeInSection from './FadeInSection';

function About() {
  return (
    <>
    <FadeInSection>
      <section id="about" className="fade-in">
      <h2>About Me</h2>
      <img src="/images/profile.jpg" alt="Profile" />
      <p>
        Hi! I'm <b>Rayan Loh Kai Xiang</b>, a web developer passionate about building clean and responsive websites.
      </p>
      <p>
        I'm an Information Technology student with a strong interest in software and web development.
      </p>
      <p>--- ------ --- --- ------ ------ --- ------ --- ------ ---</p>
      <p>
        I enjoy learning new technologies and bringing creative ideas to life.
      </p>
    </section>

    <section id="education">
    <h2>Education</h2>

    <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>Tunku Abdul Rahman University of Management and Technology (KL Main Campus)</h3>
            <p>Diploma in Information Technology (2024-2026)</p>
            <p><b>Focus:</b> Software Development, Web Design, Database Systems, Network Administration</p>

            <h4 className="course-title">📘 Relevant Courses:</h4>
            <ul className="course-list">
              <li>DATABASE DEVELOPMENT AND APPLICATIONS</li>
              <li>PROBLEM SOLVING AND PROGRAMMING</li>
              <li>SYSTEMS ANALYSIS AND DESIGN</li>
              <li>FUNDAMENTALS OF COMPUTER NETWORKS</li>
              <li>OBJECT-ORIENTED PROGRAMMING TECHNIQUES</li>
              <li>INTRODUCTION TO INTERFACE DESIGN</li>
              <li>WEB-BASED INTEGRATED SYSTEMS</li>
              <li>DISCRETE MATHEMATICS</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    </FadeInSection>
    </>
  )
}

export default About
