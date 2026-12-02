import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const count = useSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.qty, 0)
  );

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="logo">🛍️ React Shop</NavLink>

        <nav className={open ? "nav-links open" : "nav-links"} onClick={() => setOpen(false)}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart">Cart ({count})</NavLink>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
