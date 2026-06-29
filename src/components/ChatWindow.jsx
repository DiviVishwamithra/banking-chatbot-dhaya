import { useEffect, useMemo, useRef, useState } from "react";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

const quickPrompts = [
  "Check my account balance",
  "How do I reset my PIN?",
  "Show recent transactions",
  "Report a lost card",
];

const botReplies = [
  {
    keywords: ["balance", "account"],
    response:
      "I can help with account balance information. For security, please verify your identity through the secure banking portal before viewing balances.",
  },
  {
    keywords: ["pin", "reset", "password"],
    response:
      "You can reset your PIN from Card Services in online banking. Choose your card, select PIN Services, and follow the verification steps.",
  },
  {
    keywords: ["transaction", "transactions", "recent"],
    response:
      "Recent transactions are available in your account activity. You can filter by date, amount, or merchant for faster review.",
  },
  {
    keywords: ["lost", "stolen", "card"],
    response:
      "If your card is lost or stolen, lock it immediately from Card Controls and contact support. I can guide you through the next steps.",
  },
  {
    keywords: ["loan", "loans", "mortgage"],
    response:
      "Our loan specialists can help with personal loans, auto loans, and mortgages. You can also check eligibility from the lending section.",
  },
  {
    keywords: ["transfer", "send", "payment"],
    response:
      "Transfers can be made between your accounts or to saved recipients. Please confirm recipient details carefully before submitting.",
  },
];

function ChatWindow() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Welcome to Dhaya Bank Assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const formattedMessages = useMemo(
    () =>
      messages.map((message) => ({
        ...message,
        time:
          message.timestamp instanceof Date
            ? message.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "",
      })),
    [messages]
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [formattedMessages, isTyping]);

  const getBotResponse = (text) => {
    const normalizedText = String(text).toLowerCase();

    const matchedReply = botReplies.find((reply) =>
      reply.keywords.some((keyword) => normalizedText.includes(keyword))
    );

    if (matchedReply) {
      return matchedReply.response;
    }

    return "Thanks for your message. I can help with account services, card support, transfers, transactions, PIN reset, and general banking questions.";
  };

  const handleSendMessage = (value) => {
    const text =
      typeof value === "string"
        ? value.trim()
        : typeof value?.message === "string"
          ? value.message.trim()
          : typeof value?.text === "string"
            ? value.text.trim()
            : "";

    if (!text || isTyping) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setIsTyping(true);

    window.setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: getBotResponse(text),
        timestamp: new Date(),
      };

      setMessages((currentMessages) => [...currentMessages, botMessage]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <section
      className="flex h-full min-h-[620px] w-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
      style={{ fontFamily: "'Roboto', sans-serif" }}
      aria-label="Banking chatbot conversation"
    >
      <ChatHeader
        title="Dhaya Banking Assistant"
        subtitle="Secure banking support"
        status="Online"
      />

      <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              disabled={isTyping}
              className="shrink-0 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition duration-200 hover:border-blue-300 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#F5F7FA] px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          {formattedMessages.map((message) => (
            <div key={message.id} className="animate-[chatFadeSlide_0.28s_ease-out]">
              <MessageBubble
                message={message}
                text={message.text}
                sender={message.sender}
                timestamp={message.time}
                isUser={message.sender === "user"}
                isBot={message.sender === "bot"}
              />
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-[chatFadeSlide_0.28s_ease-out]">
              <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center gap-2" aria-label="Assistant is typing">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#0047AB]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#0073E6] [animation-delay:120ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#FFA500] [animation-delay:240ms]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
        <MessageInput
          onSend={handleSendMessage}
          onSendMessage={handleSendMessage}
          onSubmit={handleSendMessage}
          disabled={isTyping}
          placeholder="Type your banking question..."
        />
      </div>

      <style>
        {`
          @keyframes chatFadeSlide {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
}

export default ChatWindow;