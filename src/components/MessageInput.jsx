import { useState } from "react";

function MessageInput({ onSendMessage, disabled = false, placeholder = "Type your message..." }) {
  const [message, setMessage] = useState("");

  const trimmedMessage = message.trim();
  const isSendDisabled = disabled || trimmedMessage.length === 0;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSendDisabled || typeof onSendMessage !== "function") {
      return;
    }

    onSendMessage(trimmedMessage);
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-200 bg-white px-4 py-4"
      style={{ fontFamily: '"Roboto", sans-serif' }}
    >
      <label htmlFor="chat-message" className="sr-only">
        Message
      </label>

      <div className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-2 shadow-sm transition-all duration-200 focus-within:border-[#0073E6] focus-within:bg-white focus-within:shadow-md">
        <textarea
          id="chat-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit(event);
            }
          }}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm leading-5 text-slate-900 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:text-slate-400 sm:text-base"
        />

        <button
          type="submit"
          disabled={isSendDisabled}
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0047AB] text-white shadow-sm transition-all duration-200 hover:bg-[#0073E6] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0073E6] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
        </button>
      </div>
    </form>
  );
}

export default MessageInput;