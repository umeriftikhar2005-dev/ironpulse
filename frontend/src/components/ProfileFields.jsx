// Form fields for the fitness profile. Used by the Onboarding steps and by Profile & Settings.
import { GOALS, EXPERIENCE, EQUIPMENT, ACTIVITY } from '../utils';

// Checks the values and returns an object of error messages.
// "part" limits the check to one onboarding step: 'personal', 'goals', 'training' or 'all'.
export function validateProfile(v, part = 'all') {
  const errs = {};
  if (part === 'personal' || part === 'all') {
    if (!v.fullName || v.fullName.trim().length < 2) errs.fullName = 'Please enter your full name';
    if (!v.age || v.age < 13 || v.age > 100) errs.age = 'Age must be between 13 and 100';
    if (!v.gender) errs.gender = 'Please choose an option';
    if (!v.height || v.height < 100 || v.height > 250) errs.height = 'Height must be between 100 and 250 cm';
    const kg = v.units === 'lbs' ? v.weight * 0.4536 : v.weight;
    if (!v.weight || kg < 30 || kg > 300) errs.weight = v.units === 'lbs' ? 'Weight must be between 66 and 660 lbs' : 'Weight must be between 30 and 300 kg';
  }
  if (part === 'goals' || part === 'all') {
    if (!v.goal) errs.goal = 'Please choose a goal';
    if (!v.experience) errs.experience = 'Please choose your experience level';
    if (!v.activityLevel) errs.activityLevel = 'Please choose your activity level';
  }
  if (part === 'training' || part === 'all') {
    if (!v.equipment || v.equipment.length === 0) errs.equipment = 'Choose at least one option';
    if (!v.daysPerWeek) errs.daysPerWeek = 'Choose how many days you can train';
  }
  return errs;
}

function ChoiceGrid({ options, value, onSelect }) {
  return (
    <div className="choice-grid">
      {options.map((o) => (
        <button
          type="button"
          key={o.value}
          className={`choice ${value === o.value ? 'selected' : ''}`}
          onClick={() => onSelect(o.value)}
        >
          <strong>{o.label}</strong>
          {o.hint && <span>{o.hint}</span>}
        </button>
      ))}
    </div>
  );
}

const Error = ({ text }) => (text ? <span className="field-error">{text}</span> : null);

export function PersonalFields({ values, onChange, errors }) {
  const set = (e) => onChange(e.target.name, e.target.value);
  return (
    <>
      <div className="form-group">
        <label htmlFor="fullName">Full name</label>
        <input id="fullName" name="fullName" className={`input ${errors.fullName ? 'invalid' : ''}`} value={values.fullName} onChange={set} />
        <Error text={errors.fullName} />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input id="age" name="age" type="number" min="13" max="100" className={`input ${errors.age ? 'invalid' : ''}`} value={values.age} onChange={set} />
          <Error text={errors.age} />
        </div>
        <div className="form-group">
          <label htmlFor="gender">Gender</label>
          <select id="gender" name="gender" className={`input ${errors.gender ? 'invalid' : ''}`} value={values.gender} onChange={set}>
            <option value="">Select…</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Prefer not to say / other</option>
          </select>
          <Error text={errors.gender} />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="height">
            Height <span className="label-hint">(cm)</span>
          </label>
          <input id="height" name="height" type="number" className={`input ${errors.height ? 'invalid' : ''}`} value={values.height} onChange={set} />
          <Error text={errors.height} />
        </div>
        <div className="form-group">
          <label htmlFor="weight">
            Current weight <span className="label-hint">({values.units})</span>
          </label>
          <input id="weight" name="weight" type="number" step="0.1" className={`input ${errors.weight ? 'invalid' : ''}`} value={values.weight} onChange={set} />
          <Error text={errors.weight} />
        </div>
      </div>
    </>
  );
}

export function GoalFields({ values, onChange, errors }) {
  return (
    <>
      <div className="form-group">
        <label>Fitness goal</label>
        <ChoiceGrid options={GOALS} value={values.goal} onSelect={(v) => onChange('goal', v)} />
        <Error text={errors.goal} />
      </div>
      <div className="form-group">
        <label>Experience level</label>
        <ChoiceGrid options={EXPERIENCE} value={values.experience} onSelect={(v) => onChange('experience', v)} />
        <Error text={errors.experience} />
      </div>
      <div className="form-group">
        <label>Daily activity level</label>
        <ChoiceGrid options={ACTIVITY} value={values.activityLevel} onSelect={(v) => onChange('activityLevel', v)} />
        <Error text={errors.activityLevel} />
      </div>
    </>
  );
}

export function TrainingFields({ values, onChange, errors }) {
  function toggleEquipment(item) {
    const list = values.equipment.includes(item) ? values.equipment.filter((e) => e !== item) : [...values.equipment, item];
    onChange('equipment', list);
  }
  return (
    <>
      <div className="form-group">
        <label>Available workout equipment</label>
        <div className="chips">
          {EQUIPMENT.map((e) => (
            <button type="button" key={e.value} className={`chip ${values.equipment.includes(e.value) ? 'active' : ''}`} onClick={() => toggleEquipment(e.value)}>
              {e.label}
            </button>
          ))}
        </div>
        <Error text={errors.equipment} />
      </div>
      <div className="form-group">
        <label>Workout days per week</label>
        <div className="chips">
          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
            <button type="button" key={d} className={`chip ${Number(values.daysPerWeek) === d ? 'active' : ''}`} onClick={() => onChange('daysPerWeek', d)}>
              {d} {d === 1 ? 'day' : 'days'}
            </button>
          ))}
        </div>
        <Error text={errors.daysPerWeek} />
      </div>
    </>
  );
}
