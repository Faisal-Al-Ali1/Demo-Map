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
  Check,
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
const toArabic = (n) =>
  String(n).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);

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

  return <span ref={ref} className={className}>{prefix + toArabic(to) + suffix}</span>;
}

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function HeroSection() {
  const sec = useRef(null);
  const content = useRef(null);
  const media = useRef(null);
  const videoRef = useRef(null);
  const reduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = !reduced && !videoFailed;

  // Pause the background video while the hero is offscreen (perf, spec §4.2).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [showVideo]);

  useGSAP(
    () => {
      if (reduced) return;

      // Entrance timeline (once).
      const blocks = content.current.querySelectorAll("[data-hero]");
      gsap.from(blocks, {
        opacity: 0,
        y: 38,
        duration: 1,
        ease: "expo.out",
        stagger: 0.12,
        delay: 0.15,
      });

      // Scroll-away depth: content drifts up + fades, media scales.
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
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "linear-gradient(165deg,#0E2238 0%,#0B1B2D 55%,#081320 100%)" }}
    >
      {/* Background media */}
      <div ref={media} className="absolute inset-0 will-change-transform">
        {showVideo ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            src="/hero.mp4"
            poster="/This%20is%20baghdad.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <img
            src="/This%20is%20baghdad.jpg"
            alt=""
            className={
              "absolute inset-0 w-full h-full object-cover opacity-30 " +
              (reduced ? "" : "animate-[kenburns_22s_ease-in-out_infinite_alternate]")
            }
          />
        )}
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
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-44 md:pb-52"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* ── Text column (right in RTL) ── */}
          <div className="lg:col-span-7">
            <div data-hero className="inline-flex items-center gap-2.5 bg-sky-500/12 border border-sky-500/25 rounded-full px-4 py-1.5 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-sky-300 text-[12.5px] font-semibold tracking-wide">
                الدورة الخمسون · معرض بغداد الدولي
              </span>
            </div>

            <h1 data-hero className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.12] mb-6">
              حيث يلتقي العالم
              <br />
              <span className="text-sky-400">في بغداد.</span>
            </h1>

            <p data-hero className="text-white/55 text-[15px] sm:text-[17px] leading-relaxed max-w-[560px] mb-9">
              الصناعة والتكنولوجيا والزراعة والخدمات تجتمع — تحت منصة تاريخية واحدة،
              أُعيد ابتكارها لجيل جديد من التجارة العالمية.
            </p>

            <div data-hero className="flex flex-wrap gap-3 mb-9">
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

            <div data-hero className="flex items-center gap-4 text-[13px] text-white/45 flex-wrap">
              <span className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4" />
                1 – 10 تشرين الثاني/نوفمبر 2026
              </span>
              <span className="w-1 h-1 rounded-full bg-white/25" />
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                أرض معرض بغداد، المنصور
              </span>
            </div>
          </div>

          {/* ── Countdown column (left in RTL) ── */}
          <div data-hero className="lg:col-span-5">
            <div className="bg-white/[0.045] backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-7">
              <div className="text-[12px] font-semibold tracking-wide text-white/45 mb-5">
                الافتتاح بعد
              </div>
              <CountdownTimer />
              <div className="grid grid-cols-2 gap-2.5 mt-6 pt-6 border-t border-white/[0.08]">
                {[
                  { l: "الدورة", v: "الخمسون", ltr: false },
                  { l: "المدة", v: "10 أيام", ltr: false },
                  { l: "الدول", v: "+36", ltr: true },
                  { l: "الفعاليات", v: "+31", ltr: true },
                ].map(({ l, v, ltr }) => (
                  <div
                    key={l}
                    className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3.5"
                  >
                    <div className="text-[11.5px] text-white/40 mb-1">{l}</div>
                    <div
                      dir={ltr ? "ltr" : "rtl"}
                      className="text-[17px] sm:text-[18px] font-bold text-white"
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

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
    <div className="relative z-30 -mt-32 md:-mt-36 mb-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="bg-white rounded-2xl shadow-[0_24px_60px_-20px_rgba(8,19,32,0.45)] border border-black/[0.04] grid grid-cols-2 md:grid-cols-4 divide-x divide-x-reverse divide-black/[0.06]">
          {items.map(({ label, value }) => (
            <div key={label} className="flex items-stretch gap-3.5 px-5 sm:px-6 py-5">
              <span className="w-[3px] rounded-full bg-sky-500 shrink-0" />
              <div>
                <div className="text-[11px] font-semibold tracking-wide text-[#94A3B8] mb-1.5">
                  {label}
                </div>
                <div className="text-[14px] sm:text-[15px] font-bold text-[#0F172A]">
                  {value}
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   IMAGE BANNER — pinned + scrubbed (spec §4.4)
───────────────────────────────────────── */
function ImageBanner() {
  const sec = useRef(null);
  const img = useRef(null);
  const head = useRef(null);
  const sub = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) {
        gsap.set([head.current, sub.current], { clipPath: "none", opacity: 1 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sec.current,
          start: "top top",
          end: "+=110%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });
      tl.fromTo(img.current, { scale: 1.05 }, { scale: 1.22, ease: "none" }, 0)
        .fromTo(
          head.current,
          { clipPath: "inset(0 0 100% 0)", y: 30 },
          { clipPath: "inset(0 0 0% 0)", y: 0, ease: "power2.out" },
          0.1,
        )
        .fromTo(sub.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, 0.35);
    },
    { scope: sec, dependencies: [reduced] },
  );

  return (
    <section ref={sec} className="relative h-screen overflow-hidden">
      <img
        ref={img}
        src="/News%20articles.jpg"
        alt="معرض بغداد الدولي"
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#081420]/90 via-[#081420]/55 to-[#081420]/25" />
      <div className="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <p
          ref={sub}
          className="text-sky-400 text-[12px] font-semibold uppercase tracking-[0.14em] mb-4 opacity-0"
        >
          الدورة الخمسون للمعرض الدولي لبغداد
        </p>
        <h2
          ref={head}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white max-w-2xl leading-tight"
          style={{ clipPath: "inset(0 0 100% 0)" }}
        >
          أرض واحدة، آفاق لا تحصى.
        </h2>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   ABOUT — cinematic editorial (spec §4.5)
───────────────────────────────────────── */
function AboutSection() {
  const sec = useRef(null);
  const img = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !img.current) return;
      gsap.fromTo(
        img.current,
        { yPercent: -10 },
        {
          yPercent: 10,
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
    <section ref={sec} id="about" className="bg-white py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-24 items-center">

          {/* Text — right in RTL */}
          <Reveal stagger={0.12}>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-600 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full mb-7">
              الدورة ٥٠
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.18] mb-6">
              حيث التقت الرؤى،
              <br />
              واتحدت القطاعات،
              <br />
              وتشكلت الشراكات.
            </h2>
            <p className="text-[#475569] text-[15px] sm:text-[16px] leading-relaxed mb-9">
              يتخذ معرض بغداد الدولي من أرض الرافدين منصةً لربط القطاعات الاقتصادية بأسواق العالم، مستضيفاً نخبة الشركات القيادية والمستثمرين ورجال الأعمال من خمس قارات في دورة استثنائية تحتفي بخمسين عاماً من الريادة.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-7 border-t border-black/[0.06]">
              {[
                { to: 31, prefix: "+", l: "دولة مشاركة" },
                { to: 1050, prefix: "+", l: "شركة وجهة" },
                { to: 36, prefix: "", l: "قطاعاً" },
              ].map(({ to, prefix, l }) => (
                <div key={l}>
                  <CountUp
                    to={to}
                    prefix={prefix}
                    className="block text-2xl sm:text-3xl font-extrabold text-[#0F172A]"
                  />
                  <div className="text-[12px] text-[#64748B] mt-1">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Image — second in DOM = left in RTL */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_32px_64px_-16px_rgba(15,23,42,0.18)]">
            <img
              ref={img}
              src="/This%20is%20baghdad.jpg"
              alt="بغداد"
              className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1929]/30 to-transparent" />
          </div>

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
      tl.fromTo(bg.current, { yPercent: 12, opacity: 0.04 }, { yPercent: -12, opacity: 0.08, ease: "none" }, 0)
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
              تأسس معرض بغداد الدولي عام ١٩٧٦، ونما عبر أربعة عقود ليصبح أكبر تجمع تجاري في منطقة الشرق الأوسط وشمال أفريقيا، إذ استضاف أكثر من ألف شركة دولية وعقد شراكات استراتيجية امتدت عبر القارات.
            </p>
            <p ref={p2} className="opacity-0">
              تمثّل الدورة الخمسون محطةً استثنائية في مسيرة المعرض؛ إذ تأتي لتؤكد مكانة بغداد بوابةً حضارية وتجارية لا تُضاهى، وتفتح أفقاً جديداً للتعاون الاقتصادي الإقليمي والدولي في عالم سريع التحول.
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
      className="py-20 md:py-28"
      style={{ background: "linear-gradient(135deg,#0D2035 0%,#0B1929 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              انضم إلى نخبة الشركات القيادية والمبتكرة، وأحدث أثراً حقيقياً في ديناميات السوق — لأن الحضور هنا يعني بناء علاقات تدوم عقوداً.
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
                className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-5 sm:p-6"
              >
                <Icon className="w-7 h-7 text-sky-400 mb-3" strokeWidth={1.6} />
                <div className="text-2xl sm:text-3xl font-extrabold text-white">{v}</div>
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
   SPONSOR
───────────────────────────────────────── */
function SponsorSection() {
  const glow = useRef(null);
  const reduced = useReducedMotion();

  const tiers = [
    { name: "ذهبي", color: "#F59E0B", features: ["شعار في المدخل الرئيسي", "جناح مميز ٢٠٠م²", "٥ بطاقات VIP", "تسليط إعلامي شامل"] },
    { name: "فضي", color: "#94A3B8", features: ["شعار في القاعة الرئيسية", "جناح ١٠٠م²", "٣ بطاقات VIP", "ذكر في البيانات الرسمية"] },
    { name: "برونزي", color: "#CD7C43", features: ["شعار في الكتيّب الرسمي", "جناح ٥٠م²", "بطاقتا VIP", "حضور الافتتاح الرسمي"] },
  ];

  useGSAP(
    () => {
      if (reduced || !glow.current) return;
      gsap.to(glow.current, {
        opacity: 0.09,
        scale: 1.15,
        duration: 6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    },
    { dependencies: [reduced] },
  );

  return (
    <section
      id="sponsors"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg,#1C0900 0%,#2C1200 60%,#1A0700 100%)" }}
    >
      <div
        ref={glow}
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #F59E0B 0%, transparent 50%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-start">

          {/* Text — right in RTL */}
          <Reveal stagger={0.1}>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-400 bg-amber-500/15 border border-amber-500/20 px-3 py-1 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              VIP الدورة الخمسون
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-[1.2] mb-5">
              كن راعياً رسمياً
              <br />
              للدورة الخمسين.
            </h2>
            <p className="text-white/45 text-[15px] leading-relaxed mb-8">
              احجز مكانك بين جهات الرعاية الفاخرة واكتسب تعرضاً لا مثيل له أمام صانعي القرار والمستثمرين من حول العالم.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-white text-[14px] font-semibold rounded-xl transition-colors shadow-[0_8px_24px_-8px_rgba(245,158,11,0.45)]"
            >
              أصبح راعياً
            </a>
          </Reveal>

          {/* Tier cards — left in RTL */}
          <Reveal stagger={0.12} className="space-y-3">
            {tiers.map(({ name, color, features }) => (
              <div
                key={name}
                className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 sm:p-6 hover:border-white/15 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold"
                    style={{ background: `${color}30`, border: `1px solid ${color}50` }}
                  >
                    <span style={{ color }}>{name.charAt(0)}</span>
                  </div>
                  <span className="font-bold text-white text-[15px]">{name}</span>
                </div>
                <ul className="space-y-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-[13px] text-white/55">
                      <Check className="w-3.5 h-3.5 shrink-0" style={{ color }} strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>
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
];

function NewsSection() {
  return (
    <section id="news" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="flex items-end justify-between mb-12">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B] mb-3">
              أحدث الأخبار
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              من غرفة الأخبار
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:flex items-center gap-1.5 text-[13.5px] font-semibold text-sky-600 hover:text-sky-500 transition-colors"
          >
            كل الأخبار
            <ChevronLeft className="w-4 h-4" />
          </a>
        </Reveal>

        {/* Cards */}
        <Reveal stagger={0.12} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEWS.map(({ img, cat, title, date }) => (
            <article
              key={title}
              className="group rounded-2xl overflow-hidden border border-black/[0.06] hover:shadow-[0_16px_40px_-12px_rgba(15,23,42,0.12)] transition-shadow"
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
        </Reveal>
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
      <div dir="rtl" style={{ fontFamily: "'Cairo', sans-serif" }} className="overflow-x-hidden bg-white">
        <ScrollProgress />
        <Navbar />
        <HeroSection />
        <InfoStrip />
        <ImageBanner />
        <AboutSection />
        <HistorySection />
        <ExhibitorSection />
        <SponsorSection />
        <NewsSection />
        <Footer />
      </div>
    </SmoothScroll>
  );
}
