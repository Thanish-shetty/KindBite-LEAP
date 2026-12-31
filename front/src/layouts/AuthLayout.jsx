import { Outlet, Link } from "react-router-dom";
import { HeartHandshake, Leaf, PackageCheck } from "lucide-react";
export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <aside className="auth-aside">
        <Link className="brand brand-light" to="/">
          <span className="brand-mark">
            <HeartHandshake size={21} />
          </span>
          KindBite
        </Link>
        <div className="auth-message">
          <span className="eyebrow eyebrow-light">
            <Leaf size={15} /> GOOD THINGS GROW WHEN SHARED
          </span>
          <h1>Make room for more good.</h1>
          <p>
            Join neighbors and local volunteers giving food and essentials a
            brighter next chapter.
          </p>
          <div className="auth-proof">
            <PackageCheck size={19} /> One small act can brighten someone’s day.
          </div>
        </div>
        <span className="auth-aside-foot">Kindness, passed along.</span>
      </aside>
      <section className="auth-content">
        <Outlet />
      </section>
    </div>
  );
}
