import { useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Chatbot from "./pages/Chatbot";

const navigationItems = [
  { label: "Home", path: "/" },
  { label: "Chatbot", path: "/chatbot" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClassName = ({ isActive }) =>
    [
      "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
      isActive
        ? "bg-[#0047AB] text-white shadow-sm"
        : "text-slate-700 hover:bg-[#E8F1FF] hover:text-[#0047AB]",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0047AB] text-lg font-bold text-white shadow-sm">
            D
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold text-slate-950 sm:text-lg">Dhaya Bank</span>
            <span className="text-xs font-medium text-slate-500">AI Banking Assistant</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navigationItems.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === "/"} className={linkClassName}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <Link
          to="/chatbot"
          className="hidden rounded-full bg-[#FFA500] px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffb52e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047AB] md:inline-flex"
        >
          Start Chat
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047AB] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
        >
          <span className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-5 rounded-full bg-current transition ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={linkClassName}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/chatbot"
              className="mt-2 rounded-full bg-[#FFA500] px-5 py-3 text-center text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-[#ffb52e]"
              onClick={() => setIsMenuOpen(false)}
            >
              Start Chat
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-slate-950">Dhaya Bank AI Assistant</p>
          <p className="mt-1 text-sm text-slate-500">Secure, fast, and friendly banking support whenever you need it.</p>
        </div>
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Dhaya Bank. All rights reserved.</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell min-h-screen bg-[#F5F7FA] text-slate-900">
        <style>
          {`
            .app-shell {
              font-family: "Roboto", sans-serif;
            }

            .page-transition {
              animation: fadeSlideIn 420ms ease-out both;
            }

            @keyframes fadeSlideIn {
              from {
                opacity: 0;
                transform: translateY(14px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>

        <Navbar />

        <main className="page-transition min-h-[calc(100vh-168px)]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;