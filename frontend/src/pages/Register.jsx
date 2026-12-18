import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../layouts/AuthLayout';
import { Spinner } from '../components/Loader';

function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={user.onboarded ? '/dashboard' : '/onboarding'} replace />;

  const rules = {
    length: form.password.length >= 8,
    letter: /[A-Za-z]/.test(form.password),
    number: /\d/.test(form.password),
  };

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  }

  function validate() {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!rules.length || !rules.letter || !rules.number) errs.password = 'Password does not meet the requirements';
    if (form.confirm !== form.password) errs.confirm = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register(form.name.trim(), form.email.trim(), form.password);
      navigate('/onboarding', { replace: true });
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  const field = (name, label, type, autoComplete, placeholder) => (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        className={`input ${errors[name] ? 'invalid' : ''}`}
        value={form[name]}
        onChange={handleChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
      />
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </div>
  );

  return (
    <AuthLayout>
      <h1>Create your account</h1>
      <p className="muted">Start your personalised fitness journey.</p>

      {serverError && <div className="alert alert-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        {field('name', 'Full name', 'text', 'name', 'e.g. Ali Khan')}
        {field('email', 'Email', 'email', 'email', 'you@example.com')}
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className={`input ${errors.password ? 'invalid' : ''}`}
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />
          <div className="password-hints">
            <span className={rules.length ? 'ok' : ''}>✓ 8+ characters</span>
            <span className={rules.letter ? 'ok' : ''}>✓ a letter</span>
            <span className={rules.number ? 'ok' : ''}>✓ a number</span>
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>
        {field('confirm', 'Confirm password', 'password', 'new-password', 'Repeat your password')}

        <button className="btn btn-primary btn-block btn-lg" disabled={submitting}>
          {submitting ? <Spinner small /> : 'Create account'}
        </button>
      </form>

      <p className="text-center mt-3">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
