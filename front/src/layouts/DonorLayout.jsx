import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  HeartHandshake,
  LayoutDashboard,
  Plus,
  Package,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import useAuth from "../hooks/useAuth";
export default function DonorLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  async function signout() {
    await logout();
    nav("/");
  }
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <NavLink className="brand" to="/">
          <span className="brand-mark">
            <HeartHandshake size={20} />
          </span>
          KindBite
        </NavLink>
        <div className="side-label">DONOR SPACE</div>
        <nav className="side-nav">
          <NavLink end to="/donor">
            <LayoutDashboard size={18} /> Overview
          </NavLink>
          <NavLink to="/donor/donations">
            <Package size={18} /> My donations
          </NavLink>
          <NavLink to="/donor/create">
            <Plus size={18} /> Share a donation
          </NavLink>
        </nav>
        <div className="side-bottom">
          <div className="user-chip">
            <span className="avatar">
              {user?.username?.[0]?.toUpperCase() || "K"}
            </span>
            <div>
              <b>{user?.username}</b>
              <small>Donor</small>
            </div>
          </div>
          <button className="side-logout" onClick={signout}>
            <LogOut size={17} /> Log out
          </button>
        </div>
      </aside>
      <div className="workspace">
        <header className="workspace-top">
          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
          <span>Donor workspace</span>
          <span className="top-date">Making a difference, together</span>
        </header>
        <div className="page-wrap">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
