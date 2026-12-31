import { useState } from "react";
import { ArrowLeft, ArrowRight, HandHeart, HeartHandshake } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../api/axios";
import { roleHome } from "../../utils/constants";
import Button from "../../components/common/Button";
export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "donor",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const user = await register(form);
      nav(roleHome(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-form-wrap auth-register">
      <Link className="back-link" to="/">
        <ArrowLeft size={16} /> Back to KindBite
      </Link>
      <span className="eyebrow">LET’S MAKE GOOD HAPPEN</span>
      <h1>Find your kind of good.</h1>
      <p className="auth-subtitle">
        Create an account and make a little more room for care.
      </p>
      <form className="auth-form" onSubmit={submit}>
        {error && <div className="alert-error">{error}</div>}
        <label className="field">
          Your name
          <input
            autoComplete="username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
            minLength={2}
            placeholder="How people know you"
          />
        </label>
        <label className="field">
          Email address
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            placeholder="you@example.com"
          />
        </label>
        <label className="field">
          Password
          <input
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            minLength={6}
            placeholder="At least 6 characters"
          />
        </label>
        <div className="field">
          <span>I’m here as a…</span>
          <div className="role-select">
            <button
              type="button"
              className={
                form.role === "donor" ? "role-choice selected" : "role-choice"
              }
              onClick={() => setForm({ ...form, role: "donor" })}
            >
              <HeartHandshake size={19} />
              <span>
                <b>Donor</b>
                <small>Share food or essentials</small>
              </span>
            </button>
            <button
              type="button"
              className={
                form.role === "volunteer"
                  ? "role-choice selected"
                  : "role-choice"
              }
              onClick={() => setForm({ ...form, role: "volunteer" })}
            >
              <HandHeart size={19} />
              <span>
                <b>Volunteer</b>
                <small>Help make deliveries</small>
              </span>
            </button>
          </div>
        </div>
        <Button disabled={busy}>
          {busy ? "Creating account…" : "Create account"}{" "}
          <ArrowRight size={16} />
        </Button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
