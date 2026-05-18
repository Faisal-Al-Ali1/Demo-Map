import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronDown,
  CalendarDays,
  MapPin,
  Award,
  UtensilsCrossed,
  Building2,
  Globe2,
  Landmark,
  ChevronRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CountdownTimer from "../components/CountdownTimer";
import SmoothScroll from "../lib/SmoothScroll";
import ScrollProgress from "../components/ScrollProgress";
import Reveal from "../components/Reveal";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const toArabic = (n) => String(n).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);

/* ─────────────────────────────────────────
   COUNT-UP (animated stat, Arabic-Indic glyphs)
───────────────────────────────────────── */
function CountUp({ to, prefix = "", suffix = "", className }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const render = (v) => {
        el.textContent = prefix + toArabic(Math.round(v)) + suffix;
      };
      if (reduced) {
        render(to);
        return;
      }
      const obj = { v: 0 };
      render(0);
      gsap.to(obj, {
        v: to,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => render(obj.v),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    },
    { dependencies: [reduced] },
  );

  return (
    <span ref={ref} className={className}>
      {prefix + toArabic(to) + suffix}
    </span>
  );
}

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function HeroSection() {
  const sec = useRef(null);
  const content = useRef(null);
  const media = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      const blocks = content.current.querySelectorAll("[data-hero]");
      gsap.from(blocks, {
        opacity: 0,
        y: 38,
        duration: 1,
        ease: "expo.out",
        stagger: 0.12,
        delay: 0.15,
      });

      gsap.to(content.current, {
        yPercent: -14,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sec.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(media.current, {
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: sec.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sec, dependencies: [reduced] },
  );

  return (
    <section
      ref={sec}
      id="home"
      className="relative h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "linear-gradient(165deg,#0E2238 0%,#0B1B2D 55%,#081320 100%)" }}
    >
      {/* Background image */}
      <div ref={media} className="absolute inset-0 will-change-transform">
        <img
          src="/public/preview (2).jpg"
          alt=""
          className={
            "absolute inset-0 w-full h-full object-cover opacity-50 " +
            (reduced ? "" : "animate-[kenburns_22s_ease-in-out_infinite_alternate]")
          }
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#081320] via-[#0B1B2D]/70 to-[#0B1B2D]/30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-l from-[#0B1B2D]/80 via-transparent to-transparent pointer-events-none" />
      <div
        className="absolute -top-32 left-[-10%] w-[55%] h-[70%] rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle,#1FA9E0 0%,transparent 70%)" }}
      />

      <div
        ref={content}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center pt-24 pb-16"
      >
        <div
          data-hero
          className="inline-flex items-center gap-2.5 bg-sky-500/12 border border-sky-500/25 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          <span className="text-sky-300 text-[12.5px] font-semibold tracking-wide">
            الدورة الخمسون · معرض بغداد الدولي
          </span>
        </div>

        <h1 data-hero className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6">
          <span className="block mb-7">حيث يلتقي العالم</span>
          <span className="text-sky-400">في بغداد</span>
        </h1>

        <p
          data-hero
          className="text-white/55 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto mb-9"
        >
          الصناعة والتكنولوجيا والزراعة والخدمات تجتمع — تحت منصة تاريخية واحدة، أُعيد ابتكارها لجيل
          جديد من التجارة العالمية.
        </p>

        <div data-hero className="flex flex-wrap justify-center gap-3 mb-9">
          <a
            href="#exhibitor"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-sky-500 hover:bg-sky-400 text-white text-[14px] font-semibold rounded-xl transition-colors shadow-[0_10px_28px_-10px_rgba(14,165,233,0.6)]"
          >
            احجز جناحاً
            <ArrowLeft className="w-4 h-4" />
          </a>
          <a
            href="#sponsors"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-[14px] font-semibold rounded-xl transition-colors"
          >
            <Award className="w-4 h-4 text-white/70" />
            كن راعياً
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-[14px] font-semibold rounded-xl transition-colors"
          >
            <UtensilsCrossed className="w-4 h-4 text-white/70" />
            احجز مطعماً
          </a>
        </div>

        <div data-hero className="mb-9">
          <CountdownTimer />
        </div>

        <div
          data-hero
          className="flex items-center justify-center gap-4 text-[13px] text-white/45 flex-wrap"
        >
          <span className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4" />1 – 10 تشرين الثاني/نوفمبر 2026
          </span>
          <span className="w-1 h-1 rounded-full bg-white/25" />
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            أرض معرض بغداد، المنصور
          </span>
        </div>
      </div>

      {/* Scroll cue */}
      {!reduced && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/40">
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </div>
      )}

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#081320] to-transparent pointer-events-none" />
    </section>
  );
}

/* ─────────────────────────────────────────
   INFO STRIP
───────────────────────────────────────── */
function InfoStrip() {
  const items = [
    { label: "الدورة", value: "الدورة الخمسون" },
    { label: "الافتتاح", value: "1 تشرين الثاني 2026" },
    { label: "الختام", value: "10 تشرين الثاني 2026" },
    { label: "الموقع", value: "بغداد، العراق" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal className="bg-white rounded-2xl shadow-[0_24px_60px_-20px_rgba(8,19,32,0.45)] border border-black/[0.04] grid grid-cols-2 md:grid-cols-4 divide-x divide-x-reverse divide-black/[0.06]">
        {items.map(({ label, value }) => (
          <div key={label} className="flex items-stretch gap-3.5 px-5 sm:px-6 py-5">
            <span className="w-[3px] rounded-full bg-sky-500 shrink-0" />
            <div>
              <div className="text-[11px] font-semibold tracking-wide text-[#94A3B8] mb-1.5">
                {label}
              </div>
              <div className="text-[14px] sm:text-[15px] font-bold text-[#0F172A]">{value}</div>
            </div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

/* ─────────────────────────────────────────
   VIDEO SECTION — full-bleed thumbnail + play modal + stats row
───────────────────────────────────────── */
const VIDEO_STATS = [
  { value: "50", label: "عاماً من الريادة" },
  { value: "31+", label: "دولة مشاركة" },
  { value: "1,000+", label: "شركة وجهة" },
  { value: "10", label: "أيام استثنائية" },
];

function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const vidRef = useRef(null);

  useEffect(() => {
    if (playing && vidRef.current) {
      vidRef.current.play().catch(() => {});
    }
  }, [playing]);

  const close = () => {
    if (vidRef.current) vidRef.current.pause();
    setPlaying(false);
  };

  return (
    <section className="bg-white pt-20 md:pt-28 pb-16 md:pb-24">
      {/* Heading — contained */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10 md:mb-14">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0F172A] leading-[1.15] max-w-3xl mx-auto">
            منصة عالمية
            <br />
            للتعاون المشترك
          </h2>
        </Reveal>
      </div>

      {/* Full-bleed video thumbnail */}
      <Reveal>
        <div
          className="relative w-full cursor-pointer group overflow-hidden"
          style={{ aspectRatio: "3/1" }}
          onClick={() => setPlaying(true)}
          role="button"
          aria-label="تشغيل الفيديو"
        >
          <img
            src="/public/preview.jpg"
            alt=""
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-[#081320]/35 group-hover:bg-[#081320]/25 transition-colors duration-300" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-sky-500 flex items-center justify-center shadow-[0_0_60px_rgba(14,165,233,0.5)] group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
                style={{ marginRight: "-3px" }}
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Stats row + text + CTA */}
      <div className="w-full mt-12 md:mt-16 flex items-center min-h-70 md:min-h-80">
        <Reveal className="flex flex-col lg:flex-row lg:items-center w-full">
          {/* Text + CTA — DOM first → physical RIGHT in RTL */}
          <div className="px-4 sm:px-6 lg:px-8 lg:w-[52%] shrink-0 mb-10 lg:mb-0">
            <p className="text-[#475569] text-[24px] leading-relaxed mb-6">
              تزداد فرص التعاون الدولي يوماً بعد يوم، ومعرض بغداد الدولي في دورته الخمسين يتيح
              للشركات والمستثمرين الالتقاء وتبادل الأفكار وبناء شراكات حقيقية تدوم.
            </p>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#0F172A]/25 text-[#0F172A] text-[13.5px] font-semibold rounded-full hover:bg-[#0F172A] hover:text-white transition-colors duration-300"
            >
              اكتشف المزيد
            </a>
          </div>

          {/* Stats — DOM second → physical LEFT in RTL, spans remaining width */}
          <div className="flex flex-1 border-r border-black/10">
            {VIDEO_STATS.map(({ value, label }, i) => (
              <div
                key={label}
                className={
                  "flex-1 flex flex-col items-center text-center px-4 py-2 " +
                  (i < VIDEO_STATS.length - 1 ? "border-l border-black/10" : "")
                }
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-none">
                  {value}
                </div>
                <div className="text-[12.5px] text-[#64748B] mt-2.5 leading-snug">{label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Video modal */}
      {playing && (
        <div
          className="fixed inset-0 z-200 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-5 right-5 flex items-center gap-2 text-white/70 hover:text-white text-[14px] font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            إغلاق
          </button>
          <div
            className="w-full max-w-5xl"
            style={{ aspectRatio: "16/9" }}
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={vidRef}
              className="w-full h-full rounded-xl"
              controls
              src="/hero.mp4"
              poster="/This%20is%20baghdad.jpg"
            />
          </div>
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────────────────────
   ABOUT — cinematic dark, double-diamond
───────────────────────────────────────── */
function AboutSection() {
  const sec = useRef(null);
  const imgLeft = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !imgLeft.current) return;
      gsap.fromTo(
        imgLeft.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sec.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: sec, dependencies: [reduced] },
  );

  return (
    <section ref={sec} id="about" className="relative overflow-hidden bg-[#060D18]">
      {/* Sky-blue radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(14,165,233,0.11) 0%, transparent 70%)",
        }}
      />

      <div className="relative pt-20 md:pt-28">
        {/* Top label */}
        <Reveal className="text-center mb-12 md:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/35">
            عن المعرض
          </span>
        </Reveal>

        {/* Double-parallelogram image shapes */}
        <Reveal>
          <div className="relative w-full overflow-hidden" style={{ height: "58vh" }}>
            {/* Left shape — Martyr's Monument */}
            <div
              className="absolute top-0 bottom-0 overflow-hidden"
              style={{
                left: "2%",
                width: "52%",
                clipPath: "polygon(14% 0%, 100% 0%, 86% 100%, 0% 100%)",
              }}
            >
              <img
                ref={imgLeft}
                src="/Iraq%20Expo%202.jpg"
                alt=""
                className="absolute inset-0 w-full h-[120%] top-[-10%] object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-linear-to-r from-[#060D18]/70 via-transparent to-transparent" />
            </div>

            {/* Right shape — Golden Mosque */}
            <div
              className="absolute top-0 bottom-0 overflow-hidden"
              style={{
                right: "2%",
                width: "52%",
                clipPath: "polygon(14% 0%, 100% 0%, 86% 100%, 0% 100%)",
              }}
            >
              <img
                src="/Iraq%20Mosque.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "center 25%" }}
              />
              <div className="absolute inset-0 bg-linear-to-l from-[#060D18]/70 via-transparent to-transparent" />
            </div>

            {/* Center seam blend */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 18% 100% at 50% 50%, rgba(6,13,24,0.92) 0%, transparent 100%)",
              }}
            />
          </div>
        </Reveal>

        {/* Large heading overlapping the bottom of shapes */}
        <div className="relative -mt-10 md:-mt-16 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-extrabold text-white leading-[1.05] mb-12 md:mb-16">
              حيث التقت الرؤى
              <br />
              <span className="text-sky-400">واتحدت الشعوب</span>
            </h2>
          </Reveal>

          <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end pb-20 md:pb-28">
            <p className="text-white/45 text-[15px] sm:text-[16px] leading-relaxed max-w-lg">
              يتخذ معرض بغداد الدولي من أرض الرافدين منصةً لربط القطاعات الاقتصادية بأسواق العالم،
              مستضيفاً نخبة الشركات القيادية والمستثمرين ورجال الأعمال من خمس قارات في دورة
              استثنائية تحتفي بخمسين عاماً من الريادة.
            </p>
            <div className="flex">
              {[
                { to: 31, prefix: "+", l: "دولة مشاركة" },
                { to: 1050, prefix: "+", l: "شركة وجهة" },
                { to: 36, prefix: "", l: "قطاعاً" },
              ].map(({ to, prefix, l }, i, arr) => (
                <div
                  key={l}
                  className={
                    "flex-1 flex flex-col items-center text-center px-4 " +
                    (i < arr.length - 1 ? "border-l border-white/10" : "")
                  }
                >
                  <CountUp
                    to={to}
                    prefix={prefix}
                    className="block text-3xl sm:text-4xl font-extrabold text-white"
                  />
                  <div className="text-[12px] text-white/40 mt-1.5">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   HISTORY — pinned narrative (spec §4.6)
───────────────────────────────────────── */
function HistorySection() {
  const sec = useRef(null);
  const bg = useRef(null);
  const head = useRef(null);
  const p1 = useRef(null);
  const p2 = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) {
        gsap.set([head.current, p1.current, p2.current], { opacity: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sec.current,
          start: "top top",
          end: "+=140%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });
      tl.fromTo(
        bg.current,
        { yPercent: 12, opacity: 0.04 },
        { yPercent: -12, opacity: 0.08, ease: "none" },
        0,
      )
        .fromTo(head.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 0.05)
        .fromTo(p1.current, { opacity: 0, y: 36 }, { opacity: 1, y: 0 }, 0.3)
        .fromTo(p2.current, { opacity: 0, y: 36 }, { opacity: 1, y: 0 }, 0.55);
    },
    { scope: sec, dependencies: [reduced] },
  );

  return (
    <section
      ref={sec}
      id="history"
      className="relative bg-[#F8FAFC] min-h-screen flex items-center border-y border-black/[0.05] overflow-hidden"
    >
      <span
        ref={bg}
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-extrabold text-[#0F172A] opacity-[0.05] leading-none whitespace-nowrap"
        style={{ fontSize: "clamp(6rem,20vw,18rem)" }}
      >
        1976 → 2026
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
          <div ref={head} className="opacity-0">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B] bg-white border border-black/[0.07] px-3 py-1 rounded-full mb-6">
              تأسيس
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.18]">
              صُنع للتجارة،
              <br />
              وصاغه التاريخ.
            </h2>
          </div>

          <div className="space-y-5 text-[#475569] text-[15px] sm:text-[16px] leading-relaxed">
            <p ref={p1} className="opacity-0">
              تأسس معرض بغداد الدولي عام ١٩٧٦، ونما عبر أربعة عقود ليصبح أكبر تجمع تجاري في منطقة
              الشرق الأوسط وشمال أفريقيا، إذ استضاف أكثر من ألف شركة دولية وعقد شراكات استراتيجية
              امتدت عبر القارات.
            </p>
            <p ref={p2} className="opacity-0">
              تمثّل الدورة الخمسون محطةً استثنائية في مسيرة المعرض؛ إذ تأتي لتؤكد مكانة بغداد بوابةً
              حضارية وتجارية لا تُضاهى، وتفتح أفقاً جديداً للتعاون الاقتصادي الإقليمي والدولي في
              عالم سريع التحول.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   EXHIBITOR CTA
───────────────────────────────────────── */
function ExhibitorSection() {
  const stats = [
    { v: "+٢٠ ألف", l: "شركة مشاركة", Icon: Building2 },
    { v: "+٣١", l: "دولة", Icon: Globe2 },
    { v: "١٠", l: "أيام", Icon: CalendarDays },
    { v: "٣٦", l: "قاعة عرض", Icon: Landmark },
  ];

  return (
    <section
      id="exhibitor"
      className="relative overflow-hidden py-28 md:py-40"
      style={{ background: "linear-gradient(135deg,#0D2035 0%,#0B1929 100%)" }}
    >
      {/* Decorative glow */}
      <div
        className="pointer-events-none absolute top-[-15%] right-[-10%] w-[55%] h-[70%] rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle,#1FA9E0 0%,transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text — right in RTL */}
          <Reveal stagger={0.1}>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-300 bg-sky-500/15 border border-sky-500/20 px-3 py-1 rounded-full mb-6">
              جناح
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-[1.2] mb-5">
              احجز جناحك،
              <br />
              تواصل مع مستقبلك.
            </h2>
            <p className="text-white/50 text-[15px] leading-relaxed mb-8">
              انضم إلى نخبة الشركات القيادية والمبتكرة، وأحدث أثراً حقيقياً في ديناميات السوق — لأن
              الحضور هنا يعني بناء علاقات تدوم عقوداً.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-white text-[14px] font-semibold rounded-xl transition-colors shadow-[0_8px_24px_-8px_rgba(14,165,233,0.45)]"
              >
                ابدأ الحجز
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[14px] font-semibold rounded-xl transition-colors"
              >
                نماذج الشراكة
              </a>
            </div>
          </Reveal>

          {/* Stats grid — left in RTL */}
          <Reveal stagger={0.1} className="grid grid-cols-2 gap-4">
            {stats.map(({ v, l, Icon }) => (
              <div
                key={l}
                className="bg-white/5 border border-white/8 border-t-2 border-t-sky-500/30 rounded-2xl p-7 sm:p-8"
              >
                <Icon className="w-8 h-8 text-sky-400 mb-3" strokeWidth={1.6} />
                <div className="text-3xl sm:text-4xl font-extrabold text-white">{v}</div>
                <div className="text-[12.5px] text-white/45 mt-1">{l}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   NEWS
───────────────────────────────────────── */
const NEWS = [
  {
    img: "/News%20articles.jpg",
    cat: "إعلان",
    title: "الإعلان عن انطلاق التسجيل الرسمي للدورة الخمسين للمعرض الدولي لبغداد",
    date: "١٥ مايو ٢٠٢٦",
  },
  {
    img: "/news%20articles%202.jpg",
    cat: "أخبار",
    title: "أكثر من ١٬٩٩٥ شركة من ٣١ دولة تؤكد مشاركتها في الدورة القادمة",
    date: "٢ أبريل ٢٠٢٦",
  },
  {
    img: "/News%20articles%203.jpg",
    cat: "فعاليات",
    title: "تأكيد فعاليات الدورة الخمسين ٢٣ إلى ٢٩ يناير ٢٠٢٧ في بغداد",
    date: "١٠ مارس ٢٠٢٦",
  },
  {
    img: "/Iraq%20Expo.jpg",
    cat: "شراكات",
    title: "توقيع اتفاقيات شراكة استراتيجية مع كبرى الشركات الإقليمية والدولية",
    date: "٢٢ فبراير ٢٠٢٦",
  },
  {
    img: "/Iraq%20Expo%202.jpg",
    cat: "استثمار",
    title: "الكشف عن حزمة استثمارية بقيمة مليار دولار لتطوير البنية التحتية للمعرض",
    date: "٥ فبراير ٢٠٢٦",
  },
  {
    img: "/Iraq%20Mosque.jpg",
    cat: "ثقافة",
    title: "بغداد تحتضن أكبر ملتقى للحرف اليدوية والتراث الحضاري في المعرض الدولي",
    date: "١٨ يناير ٢٠٢٦",
  },
  {
    img: "/News%20articles.jpg",
    cat: "تقنية",
    title: "إطلاق منصة رقمية متكاملة لتسهيل تجربة الزوار والعارضين في الدورة الخمسين",
    date: "٣ يناير ٢٠٢٦",
  },
  {
    img: "/news%20articles%202.jpg",
    cat: "أخبار",
    title: "وفد دبلوماسي من ٢٠ دولة يزور أرض المعرض استعداداً للمشاركة في الدورة القادمة",
    date: "٢٠ ديسمبر ٢٠٢٥",
  },
  {
    img: "/News%20articles%203.jpg",
    cat: "فعاليات",
    title: "معرض بغداد يستضيف منتدى الأعمال العربي الدولي على هامش الدورة الخمسين",
    date: "٨ ديسمبر ٢٠٢٥",
  },
  {
    img: "/Iraq%20Expo.jpg",
    cat: "إعلان",
    title: "الاستدامة والطاقة الخضراء محور رئيسي في فعاليات الدورة الخمسين للمعرض",
    date: "٢٥ نوفمبر ٢٠٢٥",
  },
];

function NewsSection() {
  const [slide, setSlide] = useState(0);
  const [step, setStep] = useState(0);
  const trackRef = useRef(null);
  const VISIBLE = 4;
  const maxSlide = NEWS.length - VISIBLE;

  useEffect(() => {
    const measure = () => {
      const card = trackRef.current?.querySelector("article");
      if (card) setStep(card.offsetWidth + 20);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  const goTo = (i) => setSlide(Math.max(0, Math.min(i, maxSlide)));

  return (
    <section id="news" className="bg-[#F8FAFC] py-20 md:py-28 overflow-hidden">
      {/* Header */}
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <Reveal className="flex items-end justify-between">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B] mb-3">
              أحدث الأخبار
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">من غرفة الأخبار</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => goTo(slide - 1)}
              disabled={slide === 0}
              className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-[#0F172A] disabled:opacity-25 hover:bg-black/5 transition-colors"
              aria-label="التالي"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => goTo(slide + 1)}
              disabled={slide === maxSlide}
              className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-[#0F172A] disabled:opacity-25 hover:bg-black/5 transition-colors"
              aria-label="السابق"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            <a
              href="#"
              className="hidden sm:flex items-center gap-1.5 text-[13.5px] font-semibold text-sky-600 hover:text-sky-500 transition-colors"
            >
              كل الأخبار
              <ChevronLeft className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Full-width carousel */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          className="flex gap-5 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(${step ? slide * step : 0}px)` }}
        >
          {NEWS.map(({ img, cat, title, date }) => (
            <article
              key={title}
              className="group rounded-2xl overflow-hidden border border-black/6 hover:shadow-[0_16px_40px_-12px_rgba(15,23,42,0.12)] transition-shadow bg-white shrink-0 w-[calc((100%-3.75rem)/4)] min-w-64"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3">
                  <span className="bg-sky-500 text-white text-[10.5px] font-semibold px-2.5 py-1 rounded-full">
                    {cat}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-[11px] text-[#94A3B8] mb-2">{date}</p>
                <h3 className="text-[14.5px] font-semibold text-[#0F172A] leading-snug mb-4 line-clamp-2">
                  {title}
                </h3>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-sky-600 hover:text-sky-500 transition-colors"
                >
                  اقرأ المزيد
                  <ChevronLeft className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="h-0.5 bg-black/8 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-500 rounded-full transition-all duration-500"
            style={{ width: `${maxSlide > 0 ? (slide / maxSlide) * 100 : 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   PAGE ROOT
───────────────────────────────────────── */
export default function LandingPage() {
  return (
    <SmoothScroll>
      <div
        dir="rtl"
        style={{ fontFamily: "'Cairo', sans-serif" }}
        className="overflow-x-hidden bg-white"
      >
        <ScrollProgress />
        <Navbar />
        <div className="relative">
          <HeroSection />
          <div className="absolute bottom-0 left-0 right-0 z-30 translate-y-1/2">
            <InfoStrip />
          </div>
        </div>
        <div className="pt-16 md:pt-20">
          <VideoSection />
        </div>
        <AboutSection />
        <HistorySection />
        <ExhibitorSection />
        <NewsSection />
        <Footer />
      </div>
    </SmoothScroll>
  );
}
