import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import Icon from '../components/Icon';

const FEATURES = [
  { icon: 'sparkles', tone: 'tone-red', title: 'AI Fitness Coach', text: 'Ask anything about training, nutrition and recovery and get answers based on your own profile.' },
  { icon: 'dumbbell', tone: 'tone-blue', title: 'Personalised Workouts', text: 'Generate weekly plans that match your goal, experience, equipment and available days.' },
  { icon: 'apple', tone: 'tone-green', title: 'Smart Diet Plans', text: 'Daily calorie and macro targets with practical meal suggestions you can actually cook.' },
  { icon: 'utensils', tone: 'tone-amber', title: 'Nutrition Tracking', text: 'Log breakfast, lunch, dinner and snacks, plus water, and see your macros at a glance.' },
  { icon: 'trending', tone: 'tone-purple', title: 'Progress Analytics', text: 'Charts for weight, strength, workouts and body measurements, plus achievements.' },
  { icon: 'stethoscope', tone: 'tone-blue', title: 'Health Guidance', text: 'Know which specialist to see for common exercise-related concerns, and when to seek urgent help.' },
];

const STEPS = [
  { title: 'Create your account', text: 'Sign up in under a minute with just your name, email and a password.' },
  { title: 'Build your profile', text: 'Tell us your goal, experience, equipment and how often you can train.' },
  { title: 'Get your AI plans', text: 'Generate a workout plan and a diet plan made for you, and save them.' },
  { title: 'Track & improve', text: 'Log workouts, meals and weight, and watch your progress charts grow.' },
];

const BENEFITS = [
  { emoji: '💪', title: 'Build strength', text: 'Progressive plans help you lift more, safely, week after week.' },
  { emoji: '❤️', title: 'Better heart health', text: 'Regular exercise supports cardiovascular fitness and endurance.' },
  { emoji: '😴', title: 'Sleep & mood', text: 'Training consistently is linked to better sleep and lower stress.' },
  { emoji: '🔥', title: 'Healthy body composition', text: 'Combine training and nutrition to lose fat or build lean muscle.' },
];

const TESTIMONIALS = [
  { name: 'Ali R.', role: 'Beginner, 3 months', text: 'I had no idea where to start in the gym. The generated plan told me exactly what to do each day.' },
  { name: 'Sara K.', role: 'Home workouts', text: 'I only have dumbbells and bands at home, and my plan only uses what I have. Tracking meals is quick too.' },
  { name: 'Hamza M.', role: 'Intermediate lifter', text: 'Seeing my strength chart go up every week keeps me motivated. The AI coach answers my questions instantly.' },
];

function Landing() {
  const { user } = useAuth();

  return (
    <div className="landing">
      {/* Navigation bar */}
      <nav className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" aria-label="IronPulse home">
            <Logo />
          </Link>
          <div className="landing-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#coach">AI Coach</a>
            <a href="#testimonials">Testimonials</a>
          </div>
          <div className="flex">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary">
                Go to dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="eyebrow">AI-powered fitness & health coach</span>
            <h1>
              Train smarter. Eat better. <span>Progress faster.</span>
            </h1>
            <p className="lead">
              IronPulse builds personalised workout and diet plans around your goals, tracks every rep and meal, and gives you an AI coach
              that is available 24/7.
            </p>
            <div className="hero-actions">
              <Link to={user ? '/dashboard' : '/register'} className="btn btn-primary btn-lg">
                Get Started Free <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Login
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <strong>40+</strong>
                <span>Guided exercises</span>
              </div>
              <div>
                <strong>14</strong>
                <span>Modules in one app</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>AI coach</span>
              </div>
            </div>
          </div>

          {/* Decorative dashboard preview */}
          <div className="hero-visual" aria-hidden="true">
            <div className="mock-card">
              <div className="flex-between">
                <div>
                  <p className="muted small mb-0">This week</p>
                  <h3 className="mb-0">Workout minutes</h3>
                </div>
                <span className="badge badge-green">+18%</span>
              </div>
              <div className="mock-bars">
                <div style={{ height: '45%' }} />
                <div style={{ height: '70%' }} />
                <div className="off" style={{ height: '15%' }} />
                <div style={{ height: '85%' }} />
                <div style={{ height: '60%' }} />
                <div style={{ height: '95%' }} />
                <div className="off" style={{ height: '20%' }} />
              </div>
            </div>
            <div className="mock-float" style={{ top: -22, left: -28 }}>
              <span className="stat-icon tone-red">
                <Icon name="flame" size={18} />
              </span>
              <div>
                <strong>1,840 kcal</strong>
                <span className="muted">of 2,300 today</span>
              </div>
            </div>
            <div className="mock-float" style={{ bottom: -26, right: -14 }}>
              <span className="stat-icon tone-amber">
                <Icon name="zap" size={18} />
              </span>
              <div>
                <strong>12-day streak</strong>
                <span className="muted">Keep it going!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section">
        <div className="section-head">
          <span className="eyebrow">Features</span>
          <h2>Everything you need in one platform</h2>
          <p>No more juggling separate apps for workouts, meals and progress.</p>
        </div>
        <div className="grid grid-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card feature-card">
              <div className={`feature-icon ${f.tone}`}>
                <Icon name={f.icon} size={24} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <div className="section-alt">
        <section id="how" className="section">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>From sign-up to results in four steps</h2>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div key={s.title} className="card step">
                <div className="step-num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* AI coach introduction */}
      <section id="coach" className="section">
        <div className="ai-intro">
          <div>
            <span className="eyebrow">Meet your AI coach</span>
            <h2 style={{ fontSize: '2rem' }}>A personal trainer and nutrition guide in your pocket</h2>
            <p className="muted">
              The IronPulse coach knows your goal, experience level and equipment, so its answers are made for you, not for everyone.
            </p>
            <ul className="check-list">
              {[
                'Explains exercises and correct technique',
                'Suggests meals that hit your protein target',
                'Gives recovery and rest-day advice',
                'Generates full workout and diet plans',
              ].map((item) => (
                <li key={item}>
                  <Icon name="check" size={18} /> {item}
                </li>
              ))}
            </ul>
            <Link to={user ? '/coach' : '/register'} className="btn btn-primary">
              Try the AI coach <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <div className="card chat-preview" aria-hidden="true">
            <div className="chat-bubble user">How much protein should I eat to build muscle? I weigh 70 kg.</div>
            <div className="chat-bubble assistant">
              <div className="bot-label">
                <Icon name="sparkles" size={14} /> IronPulse Coach
              </div>
              A common evidence-based range is about <strong>1.6–2.2 g per kg</strong>, so roughly <strong>110–155 g a day</strong> for you.
              Spread it over 3–5 meals, for example eggs at breakfast, chicken or daal at lunch, and yogurt as a snack.
            </div>
            <div className="chat-bubble user">Great, what about on rest days?</div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <div className="section-alt">
        <section className="section">
          <div className="section-head">
            <span className="eyebrow">Why train</span>
            <h2>The benefits of staying consistent</h2>
          </div>
          <div className="grid grid-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card">
                <div style={{ fontSize: '2rem' }}>{b.emoji}</div>
                <h3 className="mt-1">{b.title}</h3>
                <p className="muted mb-0">{b.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Testimonials */}
      <section id="testimonials" className="section">
        <div className="section-head">
          <span className="eyebrow">Testimonials</span>
          <h2>What our users say</h2>
          <p className="small">Illustrative feedback from early testers.</p>
        </div>
        <div className="grid grid-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card testimonial">
              <div className="stars">★★★★★</div>
              <p>“{t.text}”</p>
              <div className="testimonial-author">
                <span className="avatar avatar-initials" style={{ width: 40, height: 40 }}>
                  {t.name[0]}
                </span>
                <div>
                  <strong>{t.name}</strong>
                  <div className="muted small">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cta-band mt-3">
          <h2>Ready to start your journey?</h2>
          <p>Create your free account and get your first AI plan today.</p>
          <Link to={user ? '/dashboard' : '/register'} className="btn btn-primary btn-lg mt-1">
            Get Started <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <Logo />
            <p className="mt-2 small">AI-powered fitness & health coach. A Web Technologies semester project, Institute of Space Technology.</p>
          </div>
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#coach">AI Coach</a>
          </div>
          <div>
            <h4>Training & Nutrition</h4>
            <Link to="/workouts">Workout Planner</Link>
            <Link to="/nutrition">Nutrition Tracker</Link>
            <Link to="/supplements">Supplements Guide</Link>
          </div>
          <div>
            <h4>Account</h4>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/help">Help & FAQ</Link>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} IronPulse. General fitness guidance only, not medical advice.
        </div>
      </footer>
    </div>
  );
}

export default Landing;
