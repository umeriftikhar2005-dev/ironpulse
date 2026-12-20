// Small helper that sends messages to the OpenAI Chat Completions API
// (or any OpenAI-compatible API) using the built-in fetch of Node 18+.
// The API key stays on the server and comes from environment variables.

const BASE_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

async function askAI(messages, { json = false, maxTokens = 900, retries = 1 } = {}) {
  if (!process.env.OPENAI_API_KEY) {
    const err = new Error('The AI coach is not configured yet. Add OPENAI_API_KEY to the server environment variables.');
    err.status = 503;
    throw err;
  }

  const body = {
    model: MODEL,
    messages,
    max_tokens: maxTokens,
    temperature: 0.6,
  };
  if (json) body.response_format = { type: 'json_object' };
  // gpt-oss models "think" before answering, and that thinking also uses up max_tokens.
  // Low effort leaves enough tokens for the real answer.
  if (MODEL.includes('gpt-oss')) body.reasoning_effort = 'low';

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    // Groq sends this code when the model's JSON was cut off or broken: try once more
    if (data.error && data.error.code === 'json_validate_failed') {
      console.error('AI JSON failed. failed_generation:', data.error.failed_generation);
      if (retries > 0) return askAI(messages, { json, maxTokens, retries: retries - 1 });
      const err = new Error('The AI could not finish the plan, please try again');
      err.status = 502;
      throw err;
    }
    const err = new Error((data.error && data.error.message) || 'The AI service returned an error');
    err.status = 502;
    throw err;
  }

  const text = data.choices && data.choices[0] && data.choices[0].message.content;
  if (!text) {
    const err = new Error('The AI service returned an empty answer');
    err.status = 502;
    throw err;
  }

  if (!json) return text.trim();

  try {
    return JSON.parse(text);
  } catch (e) {
    const err = new Error('The AI answer was not valid JSON, please try again');
    err.status = 502;
    throw err;
  }
}

// Turns a fitness profile into a short description for prompts.
function describeProfile(user, profile) {
  if (!profile) return `Name: ${user.name}. No fitness profile yet.`;
  return [
    `Name: ${user.name}`,
    `Age: ${profile.age}`,
    `Gender: ${profile.gender}`,
    `Height: ${profile.height} cm`,
    `Weight: ${profile.weight} kg`,
    `Goal: ${profile.goal}`,
    `Experience: ${profile.experience}`,
    `Equipment: ${(profile.equipment || []).join(', ') || 'none listed'}`,
    `Workout days per week: ${profile.daysPerWeek}`,
    `Activity level: ${profile.activityLevel}`,
  ].join('. ');
}

module.exports = { askAI, describeProfile };
