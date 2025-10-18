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
  // 我们的“激活线”，距离屏幕顶部 150px
  const scrollPosition = window.scrollY + 150; 
  let foundSection = ''; // 用于临时存储找到的 section

  // 1. 正常循环，找出当前在哪一个 section
  for (const id of sections) {
    const sectionElement = document.getElementById(id);
    if (sectionElement) {
      const layoutContainer = sectionElement.closest('.fade-in-section');
      if (layoutContainer) {
        const sectionTop = layoutContainer.offsetTop;
        const sectionHeight = layoutContainer.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          foundSection = id;
          break; // 找到就跳出循环
        }
      }
    }
  }

  // 2. 添加特殊规则：检查是否滚动到了页面最底部
  // (window.innerHeight + window.scrollY) 是当前屏幕底部的位置
  // document.body.offsetHeight 是整个页面的总高度
  // 减去 5 是为了处理一些像素计算的微小误差
  const isAtBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 5;

  if (isAtBottom) {
    // 如果在底部，无论如何都强制激活最后一个 section
    setActiveSection(sections[sections.length - 1]); // sections[sections.length - 1] 就是 'contact'
  } else {
    // 如果不在底部，就使用我们正常循环找到的结果
    setActiveSection(foundSection);
  }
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