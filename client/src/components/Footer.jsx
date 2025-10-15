import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>About Us</h2>
          <p>
            Because your planning is not always perfect, you need to be able to
            study whenever, wherever. Just read your notes one last time on your
            tablet or phone while you're on the go.
          </p>
        </div>

        <div className="footer-section">
          <h2>Quick Links</h2>
          <ul>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Contact Info</h2>
          <ul>
            <li><Link to="/about">+91 1234567890</Link></li>
            <li><Link to="/faq">+91 1234567890</Link></li>
            <li><Link to="/faq">findmynotes2022@gmail.com</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

