function ChatHeader() {
  return (
    <header
      className="relative overflow-hidden rounded-t-3xl bg-[#0047AB] px-5 py-4 text-white shadow-lg sm:px-6"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="absolute inset-0 bg-linear-to-r from-[#0047AB] to-[#0073E6]" aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-lg font-bold text-[#0047AB] shadow-md">
            D
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold leading-tight sm:text-xl">Dhaya Banking Assistant</h2>
            <div className="mt-1 flex items-center gap-2 text-sm text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFA500]" aria-hidden="true" />
              <span className="truncate">Online and ready to help</span>
            </div>
          </div>
        </div>

        <div className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-[#0047AB] shadow-sm sm:block">
          Secure Chat
        </div>
      </div>
    </header>
  );
}

export default ChatHeader;