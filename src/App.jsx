import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  // 创建一个 state 来追踪当前活动的 section
  const [activeSection, setActiveSection] = useState('');

  // 2. 使用 useEffect 来监听滚动事件
  useEffect(() => {
    // 在 App.js 的 useEffect 钩子中，使用这个新函数

// 在 App.js 的 useEffect 中，使用这个新函数

const handleScroll = () => {
  const sections = ['about', 'skills', 'portfolio', 'contact'];
  const scrollPosition = window.scrollY + window.innerHeight / 2;

  for (const id of sections) {
    const sectionElement = document.getElementById(id);

    // 如果能找到 section 元素...
    if (sectionElement) {
      // ...就从它开始，找到外面那个负责布局的父容器 div
      // 这是最关键的修改！
      const layoutContainer = sectionElement.closest('.fade-in-section');

      if (layoutContainer) {
        // 使用这个 div 的位置和高度来进行计算
        const sectionTop = layoutContainer.offsetTop;
        const sectionHeight = layoutContainer.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(id);
          return;
        }
      }
    }
  }
  setActiveSection('');
};

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // 页面加载时也执行一次，以防页面刷新时不在顶部

    // 组件卸载时移除监听器，避免内存泄漏
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.body.classList.toggle("dark-mode")
  }

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} activeSection={activeSection}/>
      <main className="container">
        <About />
        <Skills />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App