import { useEffect, useRef, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import FormattedText from '../components/FormattedText';
import { PageLoader } from '../components/Loader';

const SUGGESTED = [
  'What should I eat before and after a workout?',
  'How do I do a proper squat?',
  'How much protein do I need per day?',
  'I feel sore after leg day. How can I recover faster?',
  'Give me a 20-minute home workout.',
  'How many rest days should I take each week?',
];

function AICoach() {
  const { user } = useAuth();
  const [messages, setMessages] = useState(null);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  // Load the saved conversation
  useEffect(() => {
    api
      .get('/ai/chat')
      .then((data) => setMessages(data.messages))
      .catch((err) => {
        setMessages([]);
        setError(err.message);
      });
  }, []);

  // Scroll to the newest message
  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  async function send(text) {
    const message = text.trim();
    if (!message || sending) return;
    setError('');
    setInput('');
    setMessages([...messages, { role: 'user', content: message }]); // show it straight away
    setSending(true);
    try {
      const data = await api.post('/ai/chat', { message });
      setMessages(data.messages);
    } catch (err) {
      setError(err.message);
      setMessages(messages); // remove the unsent message
      setInput(message);
    }
    setSending(false);
  }

  async function clearChat() {
    if (!window.confirm('Clear the whole conversation?')) return;
    await api.del('/ai/chat');
    setMessages([]);
  }

  function handleKeyDown(e) {
    // Enter sends, Shift+Enter makes a new line
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  if (!messages) return <PageLoader />;

  return (
    <div>
      <PageHeader title="AI Fitness & Diet Coach" subtitle="Ask about workouts, exercises, nutrition and recovery. Answers are personalised to your profile.">
        {messages.length > 0 && (
          <button className="btn btn-outline" onClick={clearChat}>
            <Icon name="trash" size={16} /> Clear chat
          </button>
        )}
      </PageHeader>

      <div className="card chat-page">
        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="chat-bubble assistant">
              <div className="bot-label">
                <Icon name="sparkles" size={14} /> IronPulse Coach
              </div>
              Hi {user.name.split(' ')[0]}! I'm your AI fitness coach. Ask me anything about training, exercise technique, nutrition or recovery. Pick a suggestion
              below to get started.
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role}`}>
              {m.role === 'assistant' ? (
                <>
                  <div className="bot-label">
                    <Icon name="sparkles" size={14} /> IronPulse Coach
                  </div>
                  <FormattedText text={m.content} />
                </>
              ) : (
                m.content
              )}
            </div>
          ))}
          {sending && (
            <div className="chat-bubble assistant" aria-label="The coach is typing">
              <div className="typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {messages.length < 2 && (
          <div className="suggestions">
            {SUGGESTED.map((q) => (
              <button key={q} className="chip" onClick={() => send(q)} disabled={sending}>
                {q}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="alert alert-error" style={{ margin: '0 14px 10px' }}>
            {error}
          </div>
        )}

        <form
          className="chat-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <textarea
            className="input"
            placeholder="Ask your coach a question…"
            value={input}
            maxLength={1500}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Message"
            rows={1}
          />
          <button className="btn btn-primary" disabled={sending || !input.trim()} aria-label="Send message">
            <Icon name="send" size={18} />
            <span>Send</span>
          </button>
        </form>
      </div>
      <p className="muted small mt-1">The AI coach gives general guidance and can make mistakes. It is not a substitute for medical advice.</p>
    </div>
  );
}

export default AICoach;
