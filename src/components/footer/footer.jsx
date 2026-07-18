import "./footer.css";

import { HiArrowUp } from "react-icons/hi";

function Footer() {
    const backToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
  return (
    <footer className="footer">
      <div className="footer-line"></div>
      <p className="footer-quote">
        Created with passion,<br />
        captured with love.
      </p>

      <button
        className="back-to-top"
        onClick={backToTop}
      >
        ↑ Back to Top
      </button>
      
      <p className="footer-copy">
        © 2026 Lenswork.id By Torzonesta. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
