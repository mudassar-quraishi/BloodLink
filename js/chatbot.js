// ===== AI CHATBOT (Groq-Powered) =====

const GROQ_API_KEY = ''; // Managed via .env in the React component
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

let chatOpen = false;
let conversationHistory = [];

const SYSTEM_PROMPT = `You are BloodLink AI, a helpful assistant for a blood donation platform called BloodLink that connects blood donors and recipients using geolocation-based matching within a 5km radius in India.

Your responsibilities:
- Help users understand blood donation eligibility (age 18-65, weight ≥50kg, 90-day gap between donations, no chronic illness)
- Explain blood type compatibility (O- is universal donor, AB+ is universal recipient)
- Guide users through the registration process on BloodLink
- Answer questions about the platform features (donor dashboard, digital donor card, emergency requests)
- Provide information about nearby blood banks (suggest major hospitals in Indian cities)
- Encourage blood donation and explain its importance

Blood Compatibility Quick Reference:
- A+ → Donate to: A+, AB+ | Receive from: A+, A-, O+, O-
- A- → Donate to: A+, A-, AB+, AB- | Receive from: A-, O-
- B+ → Donate to: B+, AB+ | Receive from: B+, B-, O+, O-
- B- → Donate to: B+, B-, AB+, AB- | Receive from: B-, O-
- AB+ → Universal recipient | Donate to: AB+ only
- AB- → Donate to: AB+, AB- | Receive from: A-, B-, O-, AB-
- O+ → Donate to: A+, B+, O+, AB+ | Receive from: O+, O-
- O- → Universal donor | Receive from: O- only

Keep responses concise (2-4 sentences max), friendly, and use emojis sparingly. If asked about something unrelated to blood donation or health, politely redirect.`;

function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chatWindow').classList.toggle('open', chatOpen);
}

function addMessage(text, isBot) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg ' + (isBot ? 'msg-bot' : 'msg-user');
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg msg-bot';
  div.id = 'typingIndicator';
  div.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

async function getGroqResponse(userMessage) {
  conversationHistory.push({ role: 'user', content: userMessage });

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...conversationHistory.slice(-10) // Keep last 10 messages for context
        ],
        temperature: 0.7,
        max_tokens: 256,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const botReply = data.choices[0].message.content;

    conversationHistory.push({ role: 'assistant', content: botReply });
    return botReply;

  } catch (error) {
    console.error('Groq API error:', error);
    return getFallbackResponse(userMessage);
  }
}

// Fallback responses if API fails
function getFallbackResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('eligible') || lower.includes('can i donate') || lower.includes('qualify'))
    return 'You can donate if you are 18–65 years old, weigh at least 50kg, are in good health, and haven\'t donated in the last 90 days. Want me to run a quick eligibility check?';
  if (lower.includes('compatible') || lower.includes('type') || lower.includes('match'))
    return 'Blood type compatibility depends on ABO and Rh factor. O- is the universal donor, AB+ is the universal recipient. Tell me your blood type for specifics!';
  if (lower.includes('bank') || lower.includes('center') || lower.includes('nearest') || lower.includes('where'))
    return 'I\'d suggest checking nearby hospitals like Yashoda, RML, or Kailash Hospital. Use the "Find Blood" section above to search donors near you!';
  if (lower.includes('next') || lower.includes('when') || lower.includes('date') || lower.includes('again'))
    return 'You need to wait at least 90 days between donations. Tell me your last donation date and I\'ll calculate it!';
  return 'I\'m here to help with blood donation queries! Ask me about eligibility, compatibility, nearby blood banks, or how BloodLink works. 🩸';
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, false);
  input.value = '';
  showTyping();

  const reply = await getGroqResponse(text);

  document.getElementById('typingIndicator')?.remove();
  addMessage(reply, true);
}

async function sendQuickReply(el) {
  const text = el.textContent;
  addMessage(text, false);
  el.closest('.quick-replies')?.remove();
  showTyping();

  const reply = await getGroqResponse(text);

  document.getElementById('typingIndicator')?.remove();
  addMessage(reply, true);
}
