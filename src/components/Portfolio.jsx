import FadeInSection from './FadeInSection'
import { useState } from "react"

function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(null)
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [currentPreviewImage, setCurrentPreviewImage] = useState('');

  const projects = [
    {
      title: 'Timetable/Calendar System',
      desc: 'Python CLI project for timetable management.',
      img: '/images/PythonTimetable.png',
      details: 'Developed a command-line interface application in Python to manage and organize timetables and calendars. Features include adding, editing, and deleting events, as well as viewing schedules in various formats.'
    },
    {
      title: 'Job Application Web Development',
      desc: 'Full-stack web application for job applications using ASP.NET Core.',
      img: '/images/JobRecriurementSystem.png',
      details: 'Created a full-stack web application using ASP.NET Core for managing job applications. Implemented features such as user authentication, application tracking, and a responsive UI.'
    },
    {
      title: 'Library Management System',
      desc: 'Java project for managing library operations.',
      img: '/images/LibraryManagementSystem.png',
      details: 'Developed a library management system in Java to handle book inventory, user registrations, and borrowing processes. Utilized JavaFX for the user interface.'
    },
  ]

  const toggleExpand = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  const openImagePreview = (imageUrl) => {
    setCurrentPreviewImage(imageUrl);
    setIsPreviewModalOpen(true);
  };

  const closeImagePreview = () => {
    setIsPreviewModalOpen(false);
    setCurrentPreviewImage(''); // 清空图片URL
  };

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

              {/* 展开内容 */}
              {activeIndex === i && (
                <div className="project-details">
                  {/* 点击图片时调用 openImagePreview */}
                  <img
                    src={p.img}
                    alt={p.title}
                    onClick={(e) => {
                      e.stopPropagation(); // 阻止事件冒泡到 project-card，避免关闭详情
                      openImagePreview(p.img);
                    }}
                  />
                  <p>{p.details}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 图片预览模态框 */}
      {isPreviewModalOpen && (
        <div className="image-preview-modal-overlay" onClick={closeImagePreview}>
          <div className="image-preview-modal-content" onClick={(e) => e.stopPropagation()}> {/* 阻止点击内容区域关闭模态框 */}
            <span className="close-button" onClick={closeImagePreview}>&times;</span>
            <img src={currentPreviewImage} alt="Preview" />
          </div>
        </div>
      )}
    </FadeInSection>
  );
}

export default Portfolio