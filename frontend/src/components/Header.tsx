
import React from "react";
import "../styles/header.css";

const Header: React.FC = () => {
  return (
    <header className="amazon-header">
      <div className="header-inner">
        <div className="header-left">
          <h1 className="amazon-title">PRODUCT</h1>
          <p className="amazon-subtitle">Review Analysis</p>
        </div>
        <div className="header-right" />
      </div>
    </header>
  );
};

export default Header;
