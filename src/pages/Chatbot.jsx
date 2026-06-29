import { useEffect, useRef, useState } from 'react';

const initialMessages = [
  {
    id: 'welcome-1',
    sender: 'bot',
    text: 'Welcome to Dhaya Bank support. I can help with account services, card assistance, loan queries, transfers, and branch information.',
    time: 'Now',
  },
  {
    id: 'welcome-2',
    sender: 'bot',
    text: 'For your safety, please do not share your PIN, OTP, password, or full card number in this chat.',
    time: 'Now',
  },
];

const quickActions = [
  {
    label: 'Check account balance',
    prompt: 'How can I check my account balance?',
  },
  {
    label: 'Block lost card',
    prompt: 'I lost my debit card. How do I block it?',
  },
  {
    label: 'Loan information',
    prompt: 'Can you help me with loan information?',
  },
  {
    label: 'Fund transfer help',
    prompt: 'I need help with a fund transfer.',
  },
];

const responseRules = [
  {
    keywords: ['balance', 'account'],
    response:
      'You can check your account balance through mobile banking, internet banking, an ATM, or by visiting the nearest branch. For security, balance details are shown only after authentication.',
  },
  {
    keywords: ['lost', 'block', 'card', 'debit', 'credit'],
    response:
      'If your card is lost, block it immediately through mobile banking under Card Services, call customer support, or visit a branch. Do not share card details with anyone.',
  },
  {
    keywords: ['loan', 'emi', 'interest'],
    response:
      'Dhaya Bank offers personal, home, vehicle, and business loans. Eligibility depends on income, credit profile, and documentation. You can apply online or request a callback from a banking advisor.',
  },
  {
    keywords: ['transfer', 'fund', 'upi', 'neft', 'rtgs', 'imps'],
    response:
      'For fund transfers, you can use UPI, IMPS, NEFT, or RTGS through internet or mobile banking. Please verify the beneficiary details before confirming any transaction.',
  },
  {
    keywords: ['branch', 'atm', 'location'],
    response:
      'You can find nearby branches and ATMs using the branch locator in mobile banking or on the official Dhaya Bank website.',
  },
  {
    keywords: ['password', 'login', 'reset'],
    response:
      'You can reset your login password using the “Forgot Password” option on internet or mobile banking. Never share OTPs or passwords with anyone claiming to be bank staff.',
  },
];

function getCurrentTime() {
  return new Intl.DateTimeFormat('en', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

function getBotReply(message) {
  const lowerMessage = message.toLowerCase();
  const matchedRule = responseRules.find((rule) =>
    rule.keywords.some((keyword) => lowerMessage.includes(keyword))
  );

  if (matchedRule) {
    return matchedRule.response;
  }

  return 'I can help with account services, card support, loans, transfers, login assistance, and branch information. Please describe what you need help with.';
}

export default function Chatbot() {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSendMessage = (messageText) => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || isTyping) {
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmedMessage,
      time: getCurrentTime(),
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    timeoutRef.current = window.setTimeout(() => {
      const botMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: getBotReply(trimmedMessage),
        time: getCurrentTime(),
      };

      setMessages((currentMessages) => [...currentMessages, botMessage]);
      setIsTyping(false);
    }, 750);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <section
      className="min-h-screen bg-[#F5F7FA] px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <style>
        {`
          @keyframes chatFadeSlide {
            from {
              opacity: 0;
              transform: translateY(16px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .chatbot-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #cbd5e1 transparent;
          }

          .chatbot-scrollbar::-webkit-scrollbar {
            width: 8px;
          }

          .chatbot-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }

          .chatbot-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 999px;
          }
        `}
      </style>

      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl" style={{ animation: 'chatFadeSlide 0.45s ease-out both' }}>
          <span className="mb-3 inline-flex rounded-full bg-[#0047AB]/10 px-4 py-2 text-sm font-semibold text-[#0047AB]">
            Secure Banking Assistant
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Chat with Dhaya Bank Support
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Get instant guidance for common banking questions with a clean, secure, and responsive
            chat experience.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.4fr]">
          <aside
            className="space-y-6"
            aria-label="Banking assistant information"
            style={{ animation: 'chatFadeSlide 0.55s ease-out both' }}
          >
            <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0047AB] to-[#0073E6] text-xl font-bold text-white">
                  DB
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950">Dhaya Assistant</h2>
                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                    Online now
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Ask about cards, loans, account access, transfers, branch services, and digital
                banking support.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5">
              <h2 className="text-lg font-bold text-slate-950">Quick actions</h2>
              <div className="mt-4 grid gap-3">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    onClick={() => handleSendMessage(action.prompt)}
                    disabled={isTyping}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-[#0073E6] hover:text-[#0047AB] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0073E6] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0047AB] p-6 text-white shadow-xl">
              <h2 className="text-lg font-bold">Security reminder</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/90">
                <li>Never share OTP, PIN, password, or CVV.</li>
                <li>Bank staff will never ask for sensitive credentials.</li>
                <li>Report suspicious activity immediately.</li>
              </ul>
            </div>
          </aside>

          <div
            className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-black/5"
            style={{ animation: 'chatFadeSlide 0.65s ease-out both' }}
          >
            <div className="bg-gradient-to-r from-[#0047AB] to-[#0073E6] px-5 py-5 text-white sm:px-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-lg font-bold ring-1 ring-white/20">
                    D
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Dhaya Bank Chat</h2>
                    <p className="text-sm text-white/80">Typically replies instantly</p>
                  </div>
                </div>
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold ring-1 ring-white/20">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFA500]"></span>
                  Secure session
                </div>
              </div>
            </div>

            <div
              className="chatbot-scrollbar h-[520px] overflow-y-auto bg-slate-50 px-4 py-6 sm:px-6"
              aria-live="polite"
            >
              <div className="space-y-5">
                {messages.map((message) => {
                  const isUser = message.sender === 'user';

                  return (
                    <div
                      key={message.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[86%] rounded-3xl px-5 py-4 shadow-sm sm:max-w-[72%] ${
                          isUser
                            ? 'rounded-br-lg bg-[#0047AB] text-white'
                            : 'rounded-bl-lg bg-white text-slate-700 ring-1 ring-slate-200'
                        }`}
                      >
                        <p className="text-sm leading-relaxed sm:text-base">{message.text}</p>
                        <p
                          className={`mt-2 text-xs ${
                            isUser ? 'text-white/70' : 'text-slate-400'
                          }`}
                        >
                          {message.time}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="rounded-3xl rounded-bl-lg bg-white px-5 py-4 shadow-sm ring-1 ring-slate-200">
                      <div className="flex items-center gap-2" aria-label="Assistant is typing">
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#0073E6]"></span>
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#0073E6]"></span>
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#0073E6]"></span>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef}></div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-4 sm:p-5">
              <label htmlFor="banking-chat-message" className="sr-only">
                Type your banking question
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <textarea
                  id="banking-chat-message"
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={2}
                  maxLength={500}
                  placeholder="Type your banking question..."
                  className="min-h-14 flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition duration-300 placeholder:text-slate-400 focus:border-[#0073E6] focus:bg-white focus:ring-2 focus:ring-[#0073E6]"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center rounded-2xl bg-[#FFA500] px-6 py-3 text-sm font-bold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffb52e] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#0047AB] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                >
                  Send
                </button>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                This assistant provides general guidance only. Authentication is required for
                account-specific actions.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}