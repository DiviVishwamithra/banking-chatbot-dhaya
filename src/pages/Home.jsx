import { Link } from "react-router-dom";
import image1 from "../assets/image-1.jpg";
import image2 from "../assets/image-2.jpg";
import image3 from "../assets/image-3.jpg";
import image4 from "../assets/image-4.jpg";
import image5 from "../assets/image-5.jpg";

export default function Home() {
  const features = [
    {
      title: "Instant account support",
      description: "Get quick answers for balances, transactions, cards, loans, and everyday banking questions.",
    },
    {
      title: "Secure guidance",
      description: "Receive clear, responsible banking assistance designed around trust and privacy-first interactions.",
    },
    {
      title: "Always available",
      description: "Access intelligent banking help whenever you need it, on mobile, tablet, or desktop.",
    },
  ];

  const services = [
    "Balance and transaction queries",
    "Card support and security tips",
    "Loan and savings guidance",
    "Branch and ATM assistance",
  ];

  return (
    <section
      className="min-h-screen overflow-hidden bg-[#F5F7FA] text-slate-900"
      style={{ fontFamily: '"Roboto", sans-serif' }}
    >
      <style>
        {`
          @keyframes homeFadeSlide {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .home-animate {
            animation: homeFadeSlide 700ms ease-out both;
          }

          .home-animate-delay-1 {
            animation-delay: 120ms;
          }

          .home-animate-delay-2 {
            animation-delay: 220ms;
          }

          .home-animate-delay-3 {
            animation-delay: 320ms;
          }
        `}
      </style>

      <div className="relative">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#0073E6] opacity-10 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-[#FFA500] opacity-10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="home-animate">
              <p className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0047AB] shadow-sm">
                Smart banking assistance
              </p>

              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Banking help that feels fast, simple, and personal.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Dhaya Banking Chatbot helps customers find answers, understand services, and complete everyday banking tasks with a clean conversational experience.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/chatbot"
                  className="inline-flex items-center justify-center rounded-full bg-[#0047AB] px-7 py-3 text-base font-semibold text-white shadow-lg shadow-blue-900/20 transition duration-300 hover:-translate-y-1 hover:bg-[#0073E6] focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:ring-offset-2"
                >
                  Start chatting
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-full border border-[#0047AB] bg-white px-7 py-3 text-base font-semibold text-[#0047AB] transition duration-300 hover:-translate-y-1 hover:border-[#0073E6] hover:text-[#0073E6] focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:ring-offset-2"
                >
                  Explore features
                </a>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-2xl font-bold text-[#0047AB]">24/7</p>
                  <p className="mt-1 text-sm text-slate-600">Support access</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-2xl font-bold text-[#0047AB]">Fast</p>
                  <p className="mt-1 text-sm text-slate-600">Responses</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-2xl font-bold text-[#0047AB]">Safe</p>
                  <p className="mt-1 text-sm text-slate-600">Guidance</p>
                </div>
              </div>
            </div>

            <div className="home-animate home-animate-delay-1">
              <div className="relative mx-auto max-w-xl">
                <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-[#FFA500]" />
                <div className="relative overflow-hidden rounded-3xl bg-white p-3 shadow-2xl">
                  <img
                    src={image1}
                    alt="Customer using digital banking support"
                    className="h-80 w-full rounded-2xl object-cover sm:h-96"
                  />
                  <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white p-5 shadow-xl">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0047AB] text-lg font-bold text-white">
                        D
                      </div>
                      <div>
                        <p className="font-semibold text-slate-950">Dhaya Assistant</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          Hello, how can I help with your banking today?
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="features" className="home-animate home-animate-delay-2 mt-20 sm:mt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-[#0073E6]">Why choose Dhaya</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Designed for modern banking conversations
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                A professional chatbot experience that keeps customer support clear, quick, and accessible.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 h-12 w-12 rounded-2xl bg-[#0047AB] p-3">
                    <div className="h-full w-full rounded-full bg-[#FFA500]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="home-animate home-animate-delay-3 mt-20 grid items-center gap-10 rounded-3xl bg-white p-6 shadow-xl sm:p-8 lg:grid-cols-2 lg:p-10">
            <div className="grid grid-cols-2 gap-4">
              <img
                src={image2}
                alt="Digital banking dashboard"
                className="h-44 w-full rounded-3xl object-cover sm:h-56"
              />
              <img
                src={image3}
                alt="Customer reviewing banking information"
                className="mt-8 h-44 w-full rounded-3xl object-cover sm:h-56"
              />
              <img
                src={image4}
                alt="Secure mobile banking experience"
                className="h-44 w-full rounded-3xl object-cover sm:h-56"
              />
              <img
                src={image5}
                alt="Professional banking service support"
                className="mt-8 h-44 w-full rounded-3xl object-cover sm:h-56"
              />
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#FFA500]">Customer focused</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Helpful answers for everyday banking needs
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                From checking service information to understanding next steps, the chatbot gives customers a streamlined way to get support without waiting.
              </p>

              <ul className="mt-8 space-y-4">
                {services.map((service) => (
                  <li key={service} className="flex items-center gap-3 text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0073E6] text-sm font-bold text-white">
                      ✓
                    </span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/chatbot"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-[#FFA500] px-7 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:bg-[#ffb733] focus:outline-none focus:ring-2 focus:ring-[#FFA500] focus:ring-offset-2"
              >
                Try the chatbot
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}