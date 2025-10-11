import FadeInSection from './FadeInSection';

function Skills() {
  const skills = [
    { name: "HTML / CSS", level: "85%" },
    { name: "JavaScript", level: "75%" },
    { name: "React.js", level: "70%" },
    { name: "Python", level: "80%" },
    { name: "C++ / Java", level: "65%" },
    { name: "SQL / Database", level: "70%" },
    { name: "Networking Basics", level: "60%" },
  ];

  return (
    <FadeInSection>
      <section id="skills">
        <h2>Technical Skills</h2>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div key={index} className="skill-bar">
              <span className="skill-name">{skill.name}</span>
              <div className="bar">
                <div className="fill" style={{ width: skill.level }}></div>
              </div>
              <span className="skill-level">{skill.level}</span>
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
}

export default Skills;
