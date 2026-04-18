import React from "react";

const Logo = () => {
  return (
    <svg
      className="logo"
      xmlns="http://www.w3.org/2000/svg"
      width="25"
      height="25"
      fill="none"
    >
      <g>
        <path d="M 0 20 C 0 17.642 0 16.465 0.733 15.733 C 1.465 15 2.643 15 5 15 C 7.357 15 8.535 15 9.267 15.733 C 10 16.465 10 17.642 10 20 C 10 22.358 10 23.535 9.267 24.267 C 8.535 25 7.357 25 5 25 C 2.643 25 1.465 25 0.733 24.267 C 0 23.535 0 22.358 0 20 Z" fill="white"/>
        <path d="M 12.5 0 C 18.391 0 21.338 0 23.17 1.83 C 25 3.661 25 6.608 25 12.5 C 25 18.391 25 21.337 23.17 23.17 C 21.339 25 18.392 25 12.5 25 L 11.079 24.999 C 11.494 24.364 11.676 23.664 11.766 22.993 C 11.875 22.186 11.875 21.194 11.875 20.112 L 11.875 19.888 C 11.875 18.806 11.875 17.814 11.767 17.006 C 11.647 16.119 11.366 15.179 10.593 14.406 C 9.821 13.634 8.881 13.353 7.993 13.234 C 7.186 13.125 6.194 13.125 5.113 13.125 L 4.889 13.125 C 3.806 13.125 2.814 13.125 2.007 13.234 C 1.336 13.323 0.636 13.506 0 13.922 L 0 12.5 C 0 6.608 0 3.663 1.83 1.83 C 3.661 0 6.607 0 12.5 0 Z M 17.188 13.438 C 17.705 13.438 18.125 13.018 18.125 12.5 C 18.125 11.982 17.705 11.563 17.188 11.563 L 14.762 11.563 L 19.412 6.913 C 19.757 6.543 19.747 5.967 19.39 5.61 C 19.033 5.253 18.457 5.243 18.088 5.588 L 13.438 10.238 L 13.438 7.813 C 13.438 7.295 13.018 6.875 12.5 6.875 C 11.982 6.875 11.563 7.295 11.563 7.813 L 11.563 12.5 C 11.563 13.018 11.983 13.438 12.5 13.438 Z" fill="white"/>
      </g>
    </svg>
  );
};

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* Left */}
        <div className="footer-left">

          <div className="logo-box">
            <Logo />
            <h2>XTRACT</h2>
          </div>

          <p>
            Xtract — Automate Smarter, Optimize Faster, and Grow Stronger.
          </p>
           <h1>Join our newsletter</h1>
          <div className="newsletter">
            <input type="email" placeholder="name@email.com" />
            <button>Subscribe</button>
          </div>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>Links</h4>
          <p>Services</p>
          <p>Process</p>
          <p>Case Studies</p>
          <p>Benefits</p>
          <p>Pricing</p>
        </div>

        {/* Pages */}
        <div className="footer-links">
          <h4>Pages</h4>
          <p>Home</p>
          <p>About</p>
          <p>Blog</p>
          <p>Contact</p>
          <p>404</p>
        </div>

        {/* Social */}
        <div className="footer-links">
          <h4>Socials</h4>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>LinkedIn</p>
          <p>Twitter</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="logo-box">
          <Logo />
          <h3>XTRACT</h3>
        </div>
        <p>© All rights reserved</p>
      </div>

    </footer>
  );
};

export default Footer;