import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../layouts/AuthLayout';
import { Spinner } from '../components/Loader';

function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  }

  function validate() {
    const errs = {};
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const loggedIn = await login(form.email.trim(), form.password);
      const from = location.state && location.state.from;
      navigate(loggedIn.onboarded ? from || '/dashboard' : '/onboarding', { replace: true });
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <h1>Welcome back</h1>
      <p className="muted">Log in to continue your training.</p>

      {serverError && <div className="alert alert-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className={`input ${errors.email ? 'invalid' : ''}`}
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="you@example.com"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className={`input ${errors.password ? 'invalid' : ''}`}
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            placeholder="Your password"
          />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>
        <button className="btn btn-primary btn-block btn-lg" disabled={submitting}>
          {submitting ? <Spinner small /> : 'Log in'}
        </button>
      </form>

      <p className="text-center mt-3">
        New to IronPulse? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
