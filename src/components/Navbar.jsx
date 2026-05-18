import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const LINKS = [
  { label: "الرئيسية", href: "#home", active: true },
  { label: "عن المعرض", href: "#about" },
  { label: "الأخبار", href: "#news" },
  { label: "شارك معنا", href: "#exhibitor" },
  { label: "اتصل بنا", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={
        "fixed z-50 transition-all duration-500 " +
        (open
          ? "top-0 left-0 right-0 bg-[#0B1929]/95 backdrop-blur-md border-b border-white/10"
          : scrolled
            ? "top-3 left-4 right-4 rounded-full bg-[#0B1929]/95 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
            : "top-0 left-0 right-0 bg-transparent")
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[64px] md:h-[72px]">
          {/* Logo — rightmost in RTL */}
          <a href="#home" className="flex items-center shrink-0">
            <img src="/Logo.png" alt="معرض بغداد الدولي" className="h-9 md:h-11 w-auto" />
          </a>

          {/* Center nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {LINKS.map(({ label, href, active }) => (
              <a
                key={label}
                href={href}
                className={
                  active
                    ? "px-4 py-2 text-[13.5px] font-semibold text-white bg-black/30 rounded-lg"
                    : "px-4 py-2 text-[13.5px] font-medium text-white/65 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
                }
              >
                {label}
              </a>
            ))}
            <Link
              to="/map"
              className="flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-medium text-white/65 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
            >
              خريطة المعرض
            </Link>
          </div>

          {/* Left actions cluster */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language */}
            <button
              type="button"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-medium text-white/65 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
              aria-label="تغيير اللغة"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" strokeWidth={1.7} />
                <path
                  strokeWidth={1.7}
                  d="M3.5 12h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"
                />
              </svg>
              ع
            </button>

            {/* Visitor selector */}
            <button
              type="button"
              className="hidden sm:inline-flex items-center gap-2 pr-3 pl-2.5 py-1.5 text-[13px] font-medium text-white/75 border border-white/15 rounded-lg hover:border-white/30 hover:text-white transition-colors"
            >
              <svg
                className="w-4 h-4 text-white/55"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8" r="3.2" strokeWidth={1.7} />
                <path strokeWidth={1.7} strokeLinecap="round" d="M5.5 20a6.5 6.5 0 0 1 13 0" />
              </svg>
              زائر
              <svg
                className="w-3.5 h-3.5 text-white/45"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Login */}
            <a
              href="#login"
              className="hidden md:inline-flex items-center px-3 py-2 text-[13px] font-medium text-white/65 hover:text-white transition-colors"
            >
              تسجيل الدخول
            </a>

            {/* CTA */}
            <a
              href="#exhibitor"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white text-[13px] font-semibold rounded-xl transition-colors shadow-[0_8px_22px_-10px_rgba(14,165,233,0.6)]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M15 5v2m0 4v2m0 4v2M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z"
                />
              </svg>
              احجز جناحاً
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="sm:hidden text-white/80 hover:text-white p-2 -ml-1"
              aria-label="القائمة"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="sm:hidden border-t border-white/[0.06] bg-[#0B1929] px-4 py-3 space-y-0.5">
          {LINKS.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className={
                active
                  ? "block px-3 py-3 text-[14px] font-semibold text-white bg-black/30 rounded-lg"
                  : "block px-3 py-3 text-[14px] font-medium text-white/70 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
              }
            >
              {label}
            </a>
          ))}
          <Link
            to="/map"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-3 text-[14px] font-medium text-white/70 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M9 20l-5.447-2.724A1 1 0 0 1 3 16.382V5.618a1 1 0 0 1 1.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0 0 21 18.382V7.618a1 1 0 0 0-1.447-.894L15 9m0 8V9m0 0L9 7"
              />
            </svg>
            خريطة المعرض
          </Link>
          <div className="flex items-center gap-2 pt-2">
            <a
              href="#login"
              onClick={() => setOpen(false)}
              className="flex-1 px-4 py-3 text-[14px] font-medium text-white/70 border border-white/15 rounded-xl text-center"
            >
              تسجيل الدخول
            </a>
            <a
              href="#exhibitor"
              onClick={() => setOpen(false)}
              className="flex-1 px-4 py-3 bg-sky-500 text-white text-[14px] font-semibold rounded-xl text-center"
            >
              احجز جناحاً
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
