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
      <p>
        When I'm not coding, I love singing, playing guitar, and exploring new places.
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

            <h4 className="course-title">📘 Relevant Courses & Grades:</h4>
            <ul className="course-list">
              <li>DATABASE DEVELOPMENT AND APPLICATIONS - <b>C+</b></li>
              <li>ENGLISH FOR TERTIARY STUDIES - <b>A-</b></li>
              <li>PROBLEM SOLVING AND PROGRAMMING - <b>B-</b></li>
              <li>SYSTEMS ANALYSIS AND DESIGN - <b>C</b></li>
              <li>INTEGRITY AND ANTI-CORRUPTION - <b>A</b></li>
              <li>FUNDAMENTALS OF COMPUTER NETWORKS - <b>C</b></li>
              <li>OBJECT-ORIENTED PROGRAMMING TECHNIQUES - <b>C</b></li>
              <li>INTRODUCTION TO INTERFACE DESIGN - <b>C</b></li>
              <li>ACADEMIC ENGLISH - <b>B+</b></li>
              <li>WEB-BASED INTEGRATED SYSTEMS - <b>B+</b></li>
              <li>DISCRETE MATHEMATICS - <b>C+</b></li>
              <li>PENGHAYATAN ETIKA DAN PERADABAN - <b>B-</b></li>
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
