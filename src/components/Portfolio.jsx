import FadeInSection from './FadeInSection'
import { useState } from "react"

function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(null)
  const [previewVideoIndex, setPreviewVideoIndex] = useState(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const projects = [
    {
      title: 'Timetable/Calendar System',
      desc: 'Python CLI project for timetable management.',
      img: '/images/PythonTimetable.png',
      video: '/videos/Python_TimeTable_Or_Calendar_System.mp4',
      details: 'Developed a command-line interface application in Python to manage and organize timetables.',
    },
    {
      title: 'Job Application Web Development',
      desc: 'Full-stack web application using ASP.NET Core.',
      img: '/images/JobRecriurementSystem.png',
      video: '/videos/ROXYS_Job_Website.mp4',
      details: 'Created a full-stack web application with user authentication, application tracking, and a responsive UI.',
    },
    {
      title: 'Library Management System',
      desc: 'Java project for managing library operations.',
      img: '/images/LibraryManagementSystem.png',
      video: '/videos/Java_Library_System.mp4',
      details: 'Developed a library management system in JavaFX to handle books, users, and borrowing processes.',
    },
    {
      title: 'AI Chatbot',
      desc: 'Conversational AI application using NLP.',
      img: '/images/AI_Chatbot.png',
      video: '/videos/AI_Chatbot_Rayan.mp4',
      details: 'Built an AI chatbot using python language, ollama and react processing to assist users in various tasks.',
    }
  ]

  const toggleExpand = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
    setPreviewVideoIndex(null)
  }

  const toggleVideoPreview = (index) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setPreviewVideoIndex(previewVideoIndex === index ? null : index)
      setIsTransitioning(false)
    }, 300) // 动画过渡时间要与CSS匹配
  }

  return (
    <FadeInSection>
      <section id="portfolio" className="fade-in">
        <h2>Portfolio</h2>
        <div className="project-grid">
          {projects.map((p, i) => (
            <div
              className={`project-card ${activeIndex === i ? "active" : ""}`}
              key={i}
              onClick={() => toggleExpand(i)}
            >
              <h3>{p.title}</h3>
              <p>{p.desc}</p>

              {activeIndex === i && (
                <div className="project-details">
                  <div className={`media-wrapper ${isTransitioning ? "transitioning" : ""}`}>
                    {previewVideoIndex === i ? (
                      <video
                        controls
                        autoPlay
                        className="project-video fade-in"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <source src={p.video} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={p.img}
                        alt={p.title}
                        className="project-thumbnail fade-in"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleVideoPreview(i)
                        }}
                      />
                    )}
                  </div>
                  <p>{p.details}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  )
}

export default Portfolio