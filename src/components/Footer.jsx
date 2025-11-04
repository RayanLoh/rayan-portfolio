// 导入你需要的图标
import { FaFacebook, FaInstagram, FaWhatsapp, FaGithub, FaLinkedin} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="fade-in">
      {/* 社交媒体图标容器 */}
      <div className="footer-socials">
        <a href="https://web.facebook.com/xiangxiang.loh.3/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FaFacebook />
        </a>
        <a href="https://www.instagram.com/rayan_xiang5353/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram />
        </a>
        <a href="https://wa.me/0147389808" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <FaWhatsapp />
        </a>
        <a href="https://github.com/Rayan-Loh" target="_blank" rel="noopener noreferrer" aria-label="Github">
          <FaGithub />
        </a>
        <a href="https://linkedin.com/in/rayanloveai" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
      </div>

      {/* 版权信息 */}
      <div className="footer-copyright">
        © {new Date().getFullYear()} Rayan. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer;