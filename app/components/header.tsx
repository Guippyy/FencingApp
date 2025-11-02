import React from "react";
import Link from "next/link";
import "./styles/header.css";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="header-logo">LOGO</div>

        {/* Navigation links */}
        <nav className="header-nav">
          <Link href="/">Home</Link>
          <Link href="/scoreboard">Scoreboard</Link>
          <Link href="/about">About</Link>
        </nav>

        {/* Right-side button */}
        <div className="header-right">
          <button className="header-btn">Contact</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

