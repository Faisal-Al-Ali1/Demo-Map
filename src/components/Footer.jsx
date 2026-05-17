import { Link } from "react-router-dom";

const COLS = [
  {
    heading: "المعرض",
    links: [
      { label: "عن المعرض", href: "#about" },
      { label: "الدورة الخمسون", href: "#info" },
      { label: "التاريخ", href: "#history" },
      { label: "خريطة الموقع", href: "/map", internal: true },
    ],
  },
  {
    heading: "المشاركة",
    links: [
      { label: "احجز جناحاً", href: "#exhibitor" },
      { label: "الرعاة", href: "#sponsors" },
      { label: "نماذج الطلب", href: "#" },
      { label: "الأسعار", href: "#" },
    ],
  },
  {
    heading: "الزوار",
    links: [
      { label: "سجّل الآن", href: "#" },
      { label: "البرامج", href: "#" },
      { label: "المواصلات", href: "#" },
      { label: "الفنادق", href: "#" },
    ],
  },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0B1929" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#060F18] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <img src="/Logo.png" alt="معرض بغداد الدولي" className="h-12 w-auto mb-4" />
            <p className="text-[13px] text-white/45 leading-relaxed max-w-[220px]">
              معرض بغداد الدولي — منصة التجارة والابتكار العالمية منذ ١٩٧٦.
            </p>
            <div className="flex gap-2.5 mt-5">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.07] hover:bg-sky-500/20 hover:text-sky-400 flex items-center justify-center text-white/45 hover:text-white transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35 mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href, internal }) => (
                  <li key={label}>
                    {internal ? (
                      <Link
                        to={href}
                        className="text-[13.5px] text-white/55 hover:text-white transition-colors"
                      >
                        {label}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        className="text-[13.5px] text-white/55 hover:text-white transition-colors"
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1 text-[12.5px] text-white/35">
            <div>بغداد، العراق — معرض بغداد الدولي</div>
            <div dir="ltr" className="text-right md:text-left">
              info@baghdadexpo.iq &nbsp;|&nbsp; +964 770 900 0000
            </div>
          </div>
          <p className="text-[12px] text-white/25">
            © {new Date().getFullYear()} معرض بغداد الدولي. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
