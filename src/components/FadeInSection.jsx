import { useEffect } from "react";

function FadeInSection({ children }) {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in-section");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    });
    elements.forEach(el => observer.observe(el));

    // 清理函数：避免内存泄漏
    return () => observer.disconnect();
  }, []);

  return <div className="fade-in-section">{children}</div>;
}

export default FadeInSection;
