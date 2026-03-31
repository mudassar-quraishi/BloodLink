import { useState, useRef, useEffect } from 'react';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = `You are BloodLink AI, a helpful assistant for a blood donation platform called BloodLink that connects blood donors and recipients using geolocation-based matching within a 5km radius in India.

Your responsibilities:
- Help users understand blood donation eligibility (age 18-65, weight ≥50kg, 90-day gap between donations, no chronic illness)
- Explain blood type compatibility (O- is universal donor, AB+ is universal recipient)
- Guide users through the registration process on BloodLink
- Answer questions about the platform features
- Provide information about nearby blood banks
- Encourage blood donation

Blood Compatibility:
- A+ → Donate to: A+, AB+ | Receive from: A+, A-, O+, O-
- A- → Donate to: A+, A-, AB+, AB- | Receive from: A-, O-
- B+ → Donate to: B+, AB+ | Receive from: B+, B-, O+, O-
- B- → Donate to: B+, B-, AB+, AB- | Receive from: B-, O-
- AB+ → Universal recipient | Donate to: AB+ only
- AB- → Donate to: AB+, AB- | Receive from: A-, B-, O-, AB-
- O+ → Donate to: A+, B+, O+, AB+ | Receive from: O+, O-
- O- → Universal donor | Receive from: O- only

Keep responses concise (2-4 sentences max), friendly, and use emojis sparingly. If asked unrelated things, politely redirect.`;

function getFallbackResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('eligible') || lower.includes('can i donate') || lower.includes('qualify'))
    return "You can donate if you are 18–65 years old, weigh at least 50kg, are in good health, and haven't donated in the last 90 days. Want me to run a quick eligibility check?";
  if (lower.includes('compatible') || lower.includes('type') || lower.includes('match'))
    return 'Blood type compatibility depends on ABO and Rh factor. O- is the universal donor, AB+ is the universal recipient. Tell me your blood type for specifics!';
  if (lower.includes('bank') || lower.includes('center') || lower.includes('nearest') || lower.includes('where'))
    return 'Check nearby hospitals like Yashoda, RML, or Kailash Hospital. Use the "Find Blood" section above to search donors near you!';
  if (lower.includes('next') || lower.includes('when') || lower.includes('date') || lower.includes('again'))
    return "You need to wait at least 90 days between donations. Tell me your last donation date and I'll calculate it!";
  return "I'm here to help with blood donation queries! Ask me about eligibility, compatibility, nearby blood banks, or how BloodLink works. 🩸";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your BloodLink AI assistant. I can help you check donation eligibility, find compatible blood types, or answer any questions. 🩸", bot: true },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const historyRef = useRef([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  async function getGroqResponse(userMessage) {
    historyRef.current.push({ role: 'user', content: userMessage });
    try {
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${GROQ_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...historyRef.current.slice(-10)],
          temperature: 0.7,
          max_tokens: 256,
        }),
      });
      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();
      const reply = data.choices[0].message.content;
      historyRef.current.push({ role: 'assistant', content: reply });
      return reply;
    } catch {
      return getFallbackResponse(userMessage);
    }
  }

  async function sendMessage(text) {
    if (!text?.trim()) return;
    setMessages((prev) => [...prev, { text, bot: false }]);
    setInput('');
    setTyping(true);
    const reply = await getGroqResponse(text);
    setTyping(false);
    setMessages((prev) => [...prev, { text: reply, bot: true }]);
  }

  function handleQuickReply(text) {
    setShowQuickReplies(false);
    sendMessage(text);
  }

  return (
    <div className="chatbot-fab">
      <div className={`chat-window ${open ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-avatar">🤖</div>
          <div className="chat-header-info">
            <div className="name">BloodLink AI</div>
            <div className="status">● Online · Always available</div>
          </div>
          <span style={{ marginLeft: 'auto', cursor: 'pointer', opacity: 0.7 }} onClick={() => setOpen(false)}>✕</span>
        </div>
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.bot ? 'msg-bot' : 'msg-user'}`}>{m.text}</div>
          ))}
          {showQuickReplies && messages.length === 1 && (
            <div style={{ marginLeft: '0.5rem' }}>
              <div className="quick-replies">
                {['Am I eligible to donate?', 'Blood type compatibility', 'Find nearest blood bank', 'Next donation date'].map((q) => (
                  <span key={q} className="quick-reply" onClick={() => handleQuickReply(q)}>{q}</span>
                ))}
              </div>
            </div>
          )}
          {typing && (
            <div className="msg msg-bot">
              <div className="typing-indicator"><span></span><span></span><span></span></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="chat-input-wrap">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask anything about blood donation..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
          />
          <button className="chat-send" onClick={() => sendMessage(input)}>➤</button>
        </div>
      </div>
      <button className="chat-btn" onClick={() => setOpen(!open)}>
        🩸
        <div className="chat-badge">AI</div>
      </button>
    </div>
  );
}
