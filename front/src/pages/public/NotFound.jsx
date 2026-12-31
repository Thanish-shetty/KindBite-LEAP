import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="content-page not-found">
      <span className="eyebrow">404 · LOST ON THE WAY</span>
      <h1>Let’s find a brighter path.</h1>
      <p>This page doesn’t seem to be here.</p>
      <Link className="button button-primary" to="/">
        Back to home
      </Link>
    </section>
  );
}
