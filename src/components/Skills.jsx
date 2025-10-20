import FadeInSection from './FadeInSection';
import { useState } from 'react';

function Skills() {
  const [openIndex, setOpenIndex] = useState(null);

  const skills = [
    { 
      name: "HTML / CSS", 
      level: "85%", 
      details: "Proficient in semantic HTML5 and responsive CSS3 design. Experienced with Flexbox, Grid, and animations to create clean UI layouts."
    },
    { 
      name: "JavaScript", 
      level: "75%", 
      details: "Familiar with ES6+, DOM manipulation, and asynchronous programming (Promises, Basic Fetch API). Built interactive front-end projects."
    },
    { 
      name: "React", 
      level: "70%", 
      details: "Built multiple component-based web apps using React hooks, props, and state. Experience with JSX and conditional rendering."
    },
    { 
      name: "Python", 
      level: "80%", 
      details: "Experienced in Python scripting, file handling, and object-oriented programming. Built CLI tools and Timetable or Calendar app."
    },
    { 
      name: "C++ / Java", 
      level: "65%", 
      details: "Strong understanding of OOP principles, data structures, and algorithmic logic in both C++ and Java."
    },
    { 
      name: "SQL / Database", 
      level: "70%", 
      details: "Designed relational databases and wrote SQL queries for CRUD operations. Used MySQL in several system projects."
    },
    { 
      name: "Networking Basics", 
      level: "60%", 
      details: "Learned TCP/IP, subnetting, routing, and basic network configuration using Cisco Packet Tracer."
    },
  ];

  const toggleDetail = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <FadeInSection>
      <section id="skills">
        <h2>Technical Skills</h2>
        <p>Click on each skill to see more details.</p>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className={`skill-bar ${openIndex === index ? "active" : ""}`} 
              onClick={() => toggleDetail(index)}
            >
              <span className="skill-name">{skill.name}</span>
              <div className="bar">
                <div className="fill" style={{ width: skill.level }}></div>
              </div>
              <span className="skill-level">{skill.level}</span>

              <div 
                className={`skill-details ${openIndex === index ? "show" : ""}`}
              >
                {skill.details}
              </div>
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
}

export default Skills;