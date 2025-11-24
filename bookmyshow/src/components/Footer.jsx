
import React from "react";

export default function Footer() {
  return (
    <footer className="app-footer" role="contentinfo">
      <div className="footer-inner">
        <p>
          🎭 <strong>Theatre Seat Builder</strong> &nbsp;|&nbsp; © {new Date().getFullYear()} 
        </p>
        <small>Made with ❤️ using React</small>
      </div>
    </footer>
  );
}
