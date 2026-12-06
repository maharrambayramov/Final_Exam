import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <nav>
        <div className="navbar">
          <img
            src="https://preview.colorlib.com/theme/robotics/img/logo.png"
            alt="Robotics logo"
          />
          <ul className="navlist">
            <li>
              <Link to="/">HOME</Link>
            </li>
            <li>
              <Link to="/add">ADD ROBOT</Link>
            </li>
            <li>ABOUT US</li>
            <li>SERVICES</li>
            <li>PRODUCTS</li>
            <li>BLOG</li>
            <li>CONTACT</li>
            <li>DROPDOWN</li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Header;
