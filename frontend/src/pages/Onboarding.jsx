import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Logo from '../components/Logo';
import { Spinner } from '../components/Loader';
import { PersonalFields, GoalFields, TrainingFields, validateProfile } from '../components/ProfileFields';
import { toKg, todayStr } from '../utils';

const STEPS = [
  { key: 'personal', title: 'About you', text: 'We use this to estimate your calorie needs.' },
  { key: 'goals', title: 'Your goals', text: 'This shapes your workout and diet plans.' },
  { key: 'training', title: 'Your training setup', text: 'Plans only use equipment you have.' },
];

function Onboarding() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);
  const [values, setValues] = useState({
    fullName: user.name,
    age: '',
    gender: '',
    height: '',
    weight: '',
    units: user.settings.units,
    goal: '',
    experience: '',
    activityLevel: 'moderate',
    equipment: [],
    daysPerWeek: 3,
  });

  function handleChange(name, value) {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  }

  function next() {
    const errs = validateProfile(values, STEPS[step].key);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep(step + 1);
  }

  async function finish() {
    const errs = validateProfile(values, 'training');
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    setServerError('');
    try {
      if (values.units !== user.settings.units) await api.put('/auth/me', { units: values.units });
      const data = await api.put(`/profile?today=${todayStr()}`, {
        fullName: values.fullName,
        age: Number(values.age),
        gender: values.gender,
        height: Number(values.height),
        weight: toKg(values.weight, values.units),
        goal: values.goal,
        experience: values.experience,
        activityLevel: values.activityLevel,
        equipment: values.equipment,
        daysPerWeek: Number(values.daysPerWeek),
      });
      setUser(data.user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  }

  const current = STEPS[step];

  return (
    <div className="onboarding">
      <div className="onboarding-card">
        <Logo />
        <div className="card mt-3">
          <p className="muted small mb-0">
            Step {step + 1} of {STEPS.length}
          </p>
          <h1>{current.title}</h1>
          <p className="muted">{current.text}</p>
          <div className="stepper">
            {STEPS.map((s, i) => (
              <div key={s.key} className={i <= step ? 'done' : ''} />
            ))}
          </div>

          {serverError && <div className="alert alert-error">{serverError}</div>}

          {step === 0 && (
            <>
              <div className="flex-between mb-2">
                <span className="small muted">Weight unit</span>
                <div className="segmented">
                  {['kg', 'lbs'].map((u) => (
                    <button type="button" key={u} className={values.units === u ? 'active' : ''} onClick={() => handleChange('units', u)}>
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <PersonalFields values={values} onChange={handleChange} errors={errors} />
            </>
          )}
          {step === 1 && <GoalFields values={values} onChange={handleChange} errors={errors} />}
          {step === 2 && <TrainingFields values={values} onChange={handleChange} errors={errors} />}

          <div className="flex-between mt-2">
            <button className="btn btn-ghost" onClick={() => setStep(step - 1)} disabled={step === 0 || saving}>
              Back
            </button>
            {step < STEPS.length - 1 ? (
              <button className="btn btn-primary" onClick={next}>
                Continue
              </button>
            ) : (
              <button className="btn btn-primary" onClick={finish} disabled={saving}>
                {saving ? <Spinner small /> : 'Finish & go to dashboard'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
