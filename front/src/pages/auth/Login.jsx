import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../api/axios";
import { roleHome } from "../../utils/constants";
import Button from "../../components/common/Button";
export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const location = useLocation();
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const user = await login({
        [identity.includes("@") ? "email" : "username"]: identity,
        password,
      });
      nav(location.state?.from?.pathname || roleHome(user.role), {
        replace: true,
      });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-form-wrap">
      <Link className="back-link" to="/">
        <ArrowLeft size={16} /> Back to KindBite
      </Link>
      <span className="eyebrow">WELCOME BACK</span>
      <h1>Good to see you.</h1>
      <p className="auth-subtitle">
        Sign in to pick up where the good left off.
      </p>
      <form className="auth-form" onSubmit={submit}>
        {error && <div className="alert-error">{error}</div>}
        <label className="field">
          Email or username
          <input
            autoComplete="username"
            value={identity}
            onChange={(e) => setIdentity(e.target.value)}
            required
            placeholder="you@example.com"
          />
        </label>
        <label className="field">
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Your password"
          />
        </label>
        <Button disabled={busy}>
          {busy ? "Signing in…" : "Sign in"} <ArrowRight size={16} />
        </Button>
      </form>
      <p className="auth-switch">
        New to the community? <Link to="/register">Create an account</Link>
      </p>
    </div>
  );
}
