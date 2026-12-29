
import React from "react";

function Header({ theme, onToggleTheme }) {
  return (
    <header className="header">

      <h1>Product Recommendation AI</h1>

      <button
        className="theme-button"
        type="button"
        onClick={onToggleTheme}
      >
        {theme === "light" ? "Dark 🌙" : "Light ☀"}
      </button>

    </header>
  );
}

export default Header;
