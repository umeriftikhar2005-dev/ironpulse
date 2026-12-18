// Shows the content of a workout plan or a diet plan (AI-generated or saved).
import Icon from './Icon';

export function WorkoutPlanView({ plan, onStartDay }) {
  return (
    <div className="stack" style={{ gap: 14 }}>
      {plan.summary && <p className="muted mb-0">{plan.summary}</p>}
      <div className="grid grid-2" style={{ gap: 14 }}>
        {plan.days.map((day, index) => (
          <div className="plan-day" key={index}>
            <div className="plan-day-head">
              <div>
                <p className="muted small mb-0">{day.day}</p>
                <h3>{day.focus}</h3>
              </div>
              {onStartDay && (
                <button className="btn btn-sm btn-primary" onClick={() => onStartDay(day, index)}>
                  <Icon name="play" size={14} /> Start
                </button>
              )}
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Exercise</th>
                    <th>Sets</th>
                    <th>Reps</th>
                    <th>Rest</th>
                  </tr>
                </thead>
                <tbody>
                  {day.exercises.map((e, i) => (
                    <tr key={i}>
                      <td>
                        <strong>{e.name}</strong>
                        {e.notes && <div className="muted small">{e.notes}</div>}
                      </td>
                      <td>{e.sets}</td>
                      <td>{e.reps}</td>
                      <td>{e.rest}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
      {plan.tips && plan.tips.length > 0 && (
        <div className="alert alert-info" style={{ display: 'block' }}>
          <strong>Coach tips</strong>
          <ul style={{ margin: '6px 0 0', paddingLeft: '1.2em' }}>
            {plan.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function MacroTiles({ calories, protein, carbs, fat }) {
  return (
    <div className="macro-tiles">
      <div className="macro-tile tone-red">
        <strong>{calories}</strong>
        <span>kcal / day</span>
      </div>
      <div className="macro-tile tone-purple">
        <strong>{protein} g</strong>
        <span>Protein</span>
      </div>
      <div className="macro-tile tone-amber">
        <strong>{carbs} g</strong>
        <span>Carbohydrates</span>
      </div>
      <div className="macro-tile tone-green">
        <strong>{fat} g</strong>
        <span>Fat</span>
      </div>
    </div>
  );
}

export function DietPlanView({ plan }) {
  return (
    <div className="stack" style={{ gap: 16 }}>
      {plan.summary && <p className="muted mb-0">{plan.summary}</p>}
      <MacroTiles calories={plan.calories} protein={plan.protein} carbs={plan.carbs} fat={plan.fat} />
      <div className="grid grid-2" style={{ gap: 14 }}>
        {plan.meals.map((meal, i) => (
          <div className="meal-card" key={i}>
            <div className="flex-between">
              <span className="badge badge-primary">{meal.type}</span>
              <strong>{meal.calories} kcal</strong>
            </div>
            <h3 className="mt-1 mb-0">{meal.name}</h3>
            <ul>
              {meal.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
            <div className="macro-line">
              <span>P {meal.protein} g</span>
              <span>C {meal.carbs} g</span>
              <span>F {meal.fat} g</span>
            </div>
          </div>
        ))}
      </div>
      {plan.tips && plan.tips.length > 0 && (
        <div className="alert alert-info" style={{ display: 'block' }}>
          <strong>Nutrition tips</strong>
          <ul style={{ margin: '6px 0 0', paddingLeft: '1.2em' }}>
            {plan.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
