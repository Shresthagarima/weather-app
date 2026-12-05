import { NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <h2>🌤 Weatherly</h2>

      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <button onClick={onToggleTheme}>
        {theme === "light" ? "🌙 Dark" : "☀ Light"}
      </button>
    </header>
  );
}

export default Navbar;