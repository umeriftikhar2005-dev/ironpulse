import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Avatar from '../components/Avatar';
import { PersonalFields, GoalFields, TrainingFields, validateProfile } from '../components/ProfileFields';
import { PageLoader, ErrorBox, Spinner } from '../components/Loader';
import { GOALS, EXPERIENCE, labelOf, formatDate, displayWeight, toKg, todayStr } from '../utils';

function ProfileSettings() {
  const { user, setUser, logout, units } = useAuth();
  const showToast = useToast();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [account, setAccount] = useState({ name: user.name, avatarUrl: user.avatarUrl || '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState('');

  function fillForm(p) {
    setProfile(p);
    setValues({
      fullName: user.name,
      age: p.age,
      gender: p.gender,
      height: p.height,
      weight: displayWeight(p.weight, units),
      units,
      goal: p.goal,
      experience: p.experience,
      activityLevel: p.activityLevel,
      equipment: p.equipment,
      daysPerWeek: p.daysPerWeek,
    });
  }

  function load() {
    api
      .get('/profile')
      .then((data) => (data.profile ? fillForm(data.profile) : navigate('/onboarding')))
      .catch((err) => setLoadError(err.message));
  }

  // Reload when the unit changes so the weight field shows the right unit
  useEffect(load, [units]);

  const handleChange = (name, value) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  async function saveProfile(e) {
    e.preventDefault();
    const errs = validateProfile(values, 'all');
    setErrors(errs);
    if (Object.keys(errs).length) return showToast('Please fix the highlighted fields', 'error');

    setSavingProfile(true);
    try {
      const data = await api.put(`/profile?today=${todayStr()}`, {
        ...values,
        age: Number(values.age),
        height: Number(values.height),
        weight: toKg(values.weight, units),
        daysPerWeek: Number(values.daysPerWeek),
      });
      setUser(data.user);
      fillForm(data.profile);
      showToast('Fitness profile updated');
    } catch (err) {
      showToast(err.message, 'error');
    }
    setSavingProfile(false);
  }

  async function updateSettings(changes) {
    try {
      const data = await api.put('/auth/me', changes);
      setUser(data.user);
      showToast('Settings saved');
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function saveAccount(e) {
    e.preventDefault();
    if (account.name.trim().length < 2) return showToast('Please enter your name', 'error');
    if (account.avatarUrl && !/^https?:\/\//.test(account.avatarUrl)) return showToast('Picture URL must start with http:// or https://', 'error');
    updateSettings({ name: account.name, avatarUrl: account.avatarUrl });
  }

  async function changePassword(e) {
    e.preventDefault();
    setPasswordMsg({ type: '', text: '' });
    const { newPassword, confirm } = passwords;
    if (newPassword.length < 8 || !/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
      return setPasswordMsg({ type: 'error', text: 'New password must be at least 8 characters with a letter and a number' });
    }
    if (newPassword !== confirm) return setPasswordMsg({ type: 'error', text: 'New passwords do not match' });
    try {
      await api.put('/auth/password', { currentPassword: passwords.currentPassword, newPassword });
      setPasswords({ currentPassword: '', newPassword: '', confirm: '' });
      setPasswordMsg({ type: 'success', text: 'Password changed successfully' });
    } catch (err) {
      setPasswordMsg({ type: 'error', text: err.message });
    }
  }

  async function deleteAccount(e) {
    e.preventDefault();
    if (!window.confirm('This permanently deletes your account and all your data. This cannot be undone. Continue?')) return;
    try {
      await api.del('/auth/me', { password: deletePassword });
      logout();
      navigate('/');
    } catch (err) {
      setDeleteError(err.message);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  if (loadError) return <ErrorBox message={loadError} onRetry={load} />;
  if (!values) return <PageLoader />;

  return (
    <div className="stack">
      <PageHeader title="Profile & Settings" subtitle="Manage your personal information, fitness goals, preferences and account." />

      {/* Profile overview */}
      <div className="card profile-summary">
        <Avatar user={user} size={72} />
        <div className="grow">
          <h2 className="mb-0">{user.name}</h2>
          <p className="muted mb-0">
            {user.email} · Member since {formatDate(user.createdAt, { month: 'long', year: 'numeric' })}
          </p>
          <div className="chips mt-1">
            <span className="badge badge-primary">{labelOf(GOALS, profile.goal)}</span>
            <span className="badge">{labelOf(EXPERIENCE, profile.experience)}</span>
            <span className="badge">{profile.daysPerWeek} days / week</span>
            {user.role === 'admin' && <span className="badge badge-purple">Admin</span>}
          </div>
        </div>
        <button className="btn btn-outline" onClick={handleLogout}>
          <Icon name="logout" size={16} /> Log out
        </button>
      </div>

      <div className="grid grid-2">
        {/* Personal info */}
        <form className="card settings-section" onSubmit={saveAccount}>
          <h2>Account details</h2>
          <div className="form-group">
            <label htmlFor="s-name">Display name</label>
            <input id="s-name" className="input" value={account.name} onChange={(e) => setAccount({ ...account, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label htmlFor="s-email">Email</label>
            <input id="s-email" className="input" value={user.email} disabled />
          </div>
          <div className="form-group">
            <label htmlFor="s-avatar">
              Profile picture URL <span className="label-hint">(optional)</span>
            </label>
            <input id="s-avatar" className="input" placeholder="https://…" value={account.avatarUrl} onChange={(e) => setAccount({ ...account, avatarUrl: e.target.value })} />
          </div>
          <button className="btn btn-primary">Save details</button>
        </form>

        {/* Preferences */}
        <div className="card settings-section">
          <h2>Preferences</h2>
          <div className="toggle-row">
            <div>
              <strong>Theme</strong>
              <p className="muted small mb-0">Choose light or dark mode</p>
            </div>
            <div className="segmented">
              <button className={user.settings.theme === 'light' ? 'active' : ''} onClick={() => updateSettings({ theme: 'light' })}>
                <Icon name="sun" size={15} /> Light
              </button>
              <button className={user.settings.theme === 'dark' ? 'active' : ''} onClick={() => updateSettings({ theme: 'dark' })}>
                <Icon name="moon" size={15} /> Dark
              </button>
            </div>
          </div>
          <div className="toggle-row">
            <div>
              <strong>Weight units</strong>
              <p className="muted small mb-0">Used across the whole app</p>
            </div>
            <div className="segmented">
              {['kg', 'lbs'].map((u) => (
                <button key={u} className={units === u ? 'active' : ''} onClick={() => updateSettings({ units: u })}>
                  {u}
                </button>
              ))}
            </div>
          </div>
          <div className="toggle-row">
            <div>
              <strong>Height units</strong>
              <p className="muted small mb-0">Heights and measurements are recorded in centimetres</p>
            </div>
            <span className="badge">cm</span>
          </div>
        </div>
      </div>

      {/* Fitness profile */}
      <form className="card settings-section" onSubmit={saveProfile}>
        <div className="card-title">
          <div>
            <h2>Fitness profile & goals</h2>
            <p className="card-subtitle">Used to personalise your AI plans, calorie targets and coach answers.</p>
          </div>
        </div>
        <PersonalFields values={values} onChange={handleChange} errors={errors} />
        <GoalFields values={values} onChange={handleChange} errors={errors} />
        <TrainingFields values={values} onChange={handleChange} errors={errors} />
        <button className="btn btn-primary" disabled={savingProfile}>
          {savingProfile ? <Spinner small /> : 'Save fitness profile'}
        </button>
      </form>

      <div className="grid grid-2">
        {/* Change password */}
        <form className="card settings-section" onSubmit={changePassword}>
          <h2>Change password</h2>
          {passwordMsg.text && <div className={`alert alert-${passwordMsg.type}`}>{passwordMsg.text}</div>}
          {[
            ['currentPassword', 'Current password', 'current-password'],
            ['newPassword', 'New password', 'new-password'],
            ['confirm', 'Confirm new password', 'new-password'],
          ].map(([key, label, auto]) => (
            <div className="form-group" key={key}>
              <label htmlFor={`p-${key}`}>{label}</label>
              <input
                id={`p-${key}`}
                type="password"
                className="input"
                autoComplete={auto}
                value={passwords[key]}
                onChange={(e) => setPasswords({ ...passwords, [key]: e.target.value })}
              />
            </div>
          ))}
          <button className="btn btn-primary" disabled={!passwords.currentPassword || !passwords.newPassword}>
            Update password
          </button>
        </form>

        {/* Danger zone */}
        <form className="card settings-section danger-zone" onSubmit={deleteAccount}>
          <h2>Delete account</h2>
          <p className="muted small">
            Permanently deletes your account, fitness profile, workouts, meals, progress records, saved plans and chat history. This cannot be undone.
          </p>
          {deleteError && <div className="alert alert-error">{deleteError}</div>}
          <div className="form-group">
            <label htmlFor="del-password">Enter your password to confirm</label>
            <input id="del-password" type="password" className="input" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} autoComplete="current-password" />
          </div>
          <button className="btn btn-danger" disabled={!deletePassword}>
            <Icon name="trash" size={16} /> Delete my account
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfileSettings;
