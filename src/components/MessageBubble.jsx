function MessageBubble({ message, text, content, sender, isUser, timestamp, time, status }) {
  const messageText = message?.text ?? message?.content ?? text ?? content ?? "";
  const messageSender = message?.sender ?? message?.role ?? sender ?? "";
  const messageTime = message?.timestamp ?? message?.time ?? timestamp ?? time;
  const messageStatus = message?.status ?? status;

  const senderValue = String(messageSender).toLowerCase();
  const fromUser =
    typeof isUser === "boolean"
      ? isUser
      : senderValue === "user" ||
        senderValue === "customer" ||
        senderValue === "client" ||
        senderValue === "me";

  const formattedTime = (() => {
    if (!messageTime) return "";

    if (messageTime instanceof Date && !Number.isNaN(messageTime.getTime())) {
      return messageTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    if (typeof messageTime === "number") {
      const date = new Date(messageTime);
      return Number.isNaN(date.getTime())
        ? ""
        : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    return String(messageTime);
  })();

  return (
    <div
      className={`flex w-full ${fromUser ? "justify-end" : "justify-start"} message-bubble-enter`}
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <style>
        {`
          @keyframes messageBubbleFadeSlide {
            from {
              opacity: 0;
              transform: translateY(8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .message-bubble-enter {
            animation: messageBubbleFadeSlide 220ms ease-out both;
          }
        `}
      </style>

      <div
        className={`max-w-[82%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[72%] md:max-w-[64%] ${
          fromUser
            ? "rounded-br-md bg-[#0047AB] text-white"
            : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
        }`}
      >
        <div className="whitespace-pre-wrap break-words text-sm leading-relaxed sm:text-base">
          {messageText}
        </div>

        {(formattedTime || messageStatus) && (
          <div
            className={`mt-2 flex items-center gap-2 text-xs ${
              fromUser ? "justify-end text-blue-100" : "justify-start text-slate-500"
            }`}
          >
            {formattedTime && <span>{formattedTime}</span>}
            {messageStatus && <span>{String(messageStatus)}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

export default MessageBubble;