import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Accordion from '../components/Accordion';
import Icon from '../components/Icon';

const FAQS = [
  {
    group: 'Getting started',
    items: [
      ['How do I get my first workout plan?', 'Open Workout Planner and either generate an AI plan or choose a ready-made programme. The saved plan becomes your active plan and its next session appears on your dashboard as "Today\'s workout".'],
      ['How are my calorie and macro targets calculated?', 'Without a diet plan we estimate them from your profile using the Mifflin–St Jeor equation, your activity level and your goal. When you save an AI diet plan, its targets are used instead.'],
      ['Can I change my goal or equipment later?', 'Yes. Go to Profile & Settings and update your fitness profile. New AI plans will use the updated information.'],
    ],
  },
  {
    group: 'Tracking',
    items: [
      ['How do I log a workout?', 'Press "Start" on a day of your active plan, or use "Log workout" on the dashboard, Workout Planner or Track Record. Enter sets, reps and the weight you lifted, then press Complete workout.'],
      ['How is my workout streak counted?', 'Your streak is the number of days in a row, ending today or yesterday, on which you logged at least one workout.'],
      ['Where can I edit or delete a meal?', 'In the Nutrition Tracker, every food has edit and delete buttons. Use the arrows next to the date to move between days.'],
      ['Why is my weight chart empty?', 'Charts need at least two weigh-ins on different days. Use "Log weight" on the dashboard or Track Record.'],
    ],
  },
  {
    group: 'AI coach',
    items: [
      ['Is the AI coach a doctor?', 'No. It gives general fitness and nutrition education only. For pain, injuries or medical conditions, see the Medical Guidance page and speak to a healthcare professional.'],
      ['Does the coach remember our conversation?', 'Yes. Your chat history is saved to your account so you can continue later. Use "Clear chat" to start fresh.'],
      ['Why did plan generation fail?', 'The AI service can occasionally time out or return an incomplete answer. Wait a moment and try again.'],
    ],
  },
  {
    group: 'Account & privacy',
    items: [
      ['Who can see my data?', 'Only you. Every request is checked against your login, and the server only returns your own records.'],
      ['How do I switch to pounds or dark mode?', 'Open Profile & Settings and use the Preferences section.'],
      ['How do I delete my account?', 'Profile & Settings → Delete account. This permanently removes your account and all your records.'],
    ],
  },
];

function HelpFAQ() {
  return (
    <div className="stack">
      <PageHeader title="Help & FAQ" subtitle="Answers to common questions about using IronPulse." />

      {FAQS.map((section) => (
        <div key={section.group}>
          <h2>{section.group}</h2>
          {section.items.map(([q, a]) => (
            <Accordion key={q} title={q}>
              <p className="mt-2 mb-0">{a}</p>
            </Accordion>
          ))}
        </div>
      ))}

      <div className="card flex-between">
        <div>
          <h3 className="mb-0">Still have a question?</h3>
          <p className="muted mb-0">Ask the AI coach about training and nutrition, or check the medical guidance page for health concerns.</p>
        </div>
        <div className="flex">
          <Link to="/medical" className="btn btn-outline">
            <Icon name="stethoscope" size={16} /> Medical Guidance
          </Link>
          <Link to="/coach" className="btn btn-primary">
            <Icon name="sparkles" size={16} /> Ask AI Coach
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HelpFAQ;
