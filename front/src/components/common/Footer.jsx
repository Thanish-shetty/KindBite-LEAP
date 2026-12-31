import { HeartHandshake, Instagram, Mail } from "lucide-react";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link className="brand brand-light" to="/">
            <span className="brand-mark">
              <HeartHandshake size={20} />
            </span>
            KindBite
          </Link>
          <p>
            Good food deserves a good home.
            <br />
            Together, we make every share count.
          </p>
        </div>
        <div>
          <b>Explore</b>
          <Link to="/about">Our mission</Link>
          <Link to="/register">Become a donor</Link>
          <Link to="/register">Volunteer with us</Link>
        </div>
        <div>
          <b>Say hello</b>
          <a href="mailto:hello@kindbite.org">
            <Mail size={16} /> hello@kindbite.org
          </a>
          <a href="#instagram">
            <Instagram size={16} /> Instagram
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} KindBite. Small acts, brighter days.
      </div>
    </footer>
  );
}
