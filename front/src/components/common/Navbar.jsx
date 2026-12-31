import { HeartHandshake, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import Button from "./Button";
export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <Link className="brand" to="/">
        <span className="brand-mark">
          <HeartHandshake size={21} />
        </span>
        KindBite
      </Link>
      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links nav-open" : "nav-links"}>
        <Link to="/about" onClick={() => setOpen(false)}>
          Our mission
        </Link>
        {user ? (
          <>
            <Link to={user.role === "donor" ? "/donor" : "/volunteer"}>
              Dashboard
            </Link>
            <button className="nav-logout" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">
              <Button>Join the community</Button>
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
