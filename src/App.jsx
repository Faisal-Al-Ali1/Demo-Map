import { useMemo, useState, useRef, useCallback, useEffect } from "react";

const IMAGE_W = 1200;
const IMAGE_H = 900;
const TRACE_STORAGE_KEY = "expo-map-traced-polygons";

const KIND_META = {
  Parking: { label: "Parking" },
  Exhibition: { label: "Exhibition" },
  Conference: { label: "Conference" },
  Auditorium: { label: "Auditorium" },
  Service: { label: "Service" },
  Public: { label: "Public" },
  VIP: { label: "VIP" },
};

const AVAILABILITY_META = {
  available: {
    color: "#16A34A",
    glow: "#22C55E",
    soft: "#DCFCE7",
    label: "Available",
  },
  unavailable: {
    color: "#DC2626",
    glow: "#EF4444",
    soft: "#FEE2E2",
    label: "Unavailable",
  },
};

const AVAILABILITY_OPTIONS = ["available", "unavailable"];

const BUILDINGS = [
  {
    id: "H-01",
    name: "Baghdad Hall",
    kind: "Exhibition",
    points: "709,60 747,122 595,186 561,123 711,62",
    available: true,
    info: "Flagship exhibition hall hosting national pavilions and headline events.",
    capacity: "2,500 visitors",
    area: "9,800 m²",
    access: "North Concourse",
  },
  {
    id: "D-01",
    name: "القاعة الماسية",
    kind: "VIP",
    points: "528,144 597,212 553,252 480,179 527,144",
    available: false,
    info: "Premium Diamond Hall reserved for luxury showcases, ceremonies and high-profile receptions.",
    capacity: "600 guests",
    area: "4,100 m²",
    access: "VIP Entrance",
  },
  {
    id: "H-02",
    name: "Al-Sorouh 1",
    kind: "Exhibition",
    points: "807,232 872,283 850,310 782,260 806,233",
    available: true,
    info: "Premium pavilion on the eastern edge, oriented along the boulevard.",
    capacity: "650 visitors",
    area: "3,100 m²",
    access: "East Boulevard",
  },
  {
    id: "H-03",
    name: "Aour Hall",
    kind: "Exhibition",
    points: "443,195 437,289 386,289 394,194 442,194",
    available: true,
    info: "Mid-size hall for sectoral exhibitions and product showcases.",
    capacity: "750 visitors",
    area: "3,200 m²",
    access: "West Concourse",
  },
  {
    id: "H-04",
    name: "Arbil Hall",
    kind: "Exhibition",
    points: "489,219 484,288 454,288 459,218 489,219",
    available: false,
    info: "Compact hall ideal for boutique exhibitors and niche product launches.",
    capacity: "400 visitors",
    area: "1,800 m²",
    access: "West Concourse",
  },
  {
    id: "H-05",
    name: "Ishtaar Hall",
    kind: "Exhibition",
    points: "606,233 648,272 620,294 597,288 574,266 606,234",
    available: true,
    info: "Themed exhibition space named after the Mesopotamian goddess of love and war.",
    capacity: "550 visitors",
    area: "2,600 m²",
    access: "Central Plaza",
  },
  {
    id: "H-06",
    name: "Hamouraby Hall",
    kind: "Exhibition",
    points: "638,281 673,312 644,342 608,307 637,281",
    available: true,
    info: "Mid-size pavilion suited for trade displays and corporate booths.",
    capacity: "500 visitors",
    area: "2,400 m²",
    access: "Central Plaza",
  },
  {
    id: "H-07",
    name: "Salah Al-Deen Hall",
    kind: "Exhibition",
    points: "430,301 425,378 376,378 383,301 429,301",
    available: true,
    info: "Conference-style hall for sectoral expos and live demonstrations.",
    capacity: "450 visitors",
    area: "2,000 m²",
    access: "West Concourse",
  },
  {
    id: "H-08",
    name: "Babylon Hall",
    kind: "Exhibition",
    points: "596,302 652,355 624,383 568,327 596,302",
    available: false,
    info: "Long-span hall for industrial machinery and large-format displays.",
    capacity: "850 visitors",
    area: "3,800 m²",
    access: "Central Plaza",
  },
  {
    id: "H-09",
    name: "Naynawah Hall",
    kind: "Exhibition",
    points: "716,331 783,391 751,427 682,363 715,330",
    available: true,
    info: "East-wing pavilion for technology, energy and industry exhibits.",
    capacity: "600 visitors",
    area: "2,800 m²",
    access: "East Boulevard",
  },
  {
    id: "H-10",
    name: "Samarra'a Hall",
    kind: "Exhibition",
    points: "670,382 732,441 704,471 644,412 670,383",
    available: true,
    info: "Heritage-themed exhibition hall on the eastern axis.",
    capacity: "500 visitors",
    area: "2,400 m²",
    access: "East Boulevard",
  },
  {
    id: "H-11",
    name: "Al-Faiha'a Hall",
    kind: "Exhibition",
    points: "427,385 424,430 369,431 374,385 426,385",
    available: true,
    info: "Compact exhibition floor for SMEs, startups and creative pavilions.",
    capacity: "350 visitors",
    area: "1,700 m²",
    access: "West Concourse",
  },
  {
    id: "R-01",
    name: "Mandi Restaurant",
    kind: "Service",
    points: "422,442 421,470 389,470 392,442 422,442",
    available: false,
    info: "Traditional Iraqi cuisine restaurant with full table service and outdoor seating.",
    capacity: "120 seats",
    area: "750 m²",
    access: "Central Plaza",
  },
  {
    id: "H-12",
    name: "Al-Sorouh 2",
    kind: "Exhibition",
    points: "503,505 501,571 422,571 427,503 502,504",
    available: false,
    info: "Companion pavilion to Al-Sorouh 1, hosting overflow and specialty exhibits.",
    capacity: "450 visitors",
    area: "2,200 m²",
    access: "South Concourse",
  },
  {
    id: "H-13",
    name: "Al-Rafidain Hall",
    kind: "Exhibition",
    points: "625,439 684,498 657,528 597,466 624,438",
    available: true,
    info: "Mid-axis hall named after the Land of Two Rivers — hosts cultural and trade exhibits.",
    capacity: "550 visitors",
    area: "2,500 m²",
    access: "Central Plaza",
  },
];

function getCentroid(points) {
  const pts = points
    .trim()
    .split(/\s+/)
    .map((p) => p.split(",").map(Number));
  const cx = pts.reduce((s, [x]) => s + x, 0) / pts.length;
  const cy = pts.reduce((s, [, y]) => s + y, 0) / pts.length;
  return [cx, cy];
}

const getStatus = (b) => (b.available ? "available" : "unavailable");

export default function InteractiveSiteMap() {
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [filter, setFilter] = useState(null);
  const [vb, setVb] = useState({ x: 0, y: 0, w: IMAGE_W, h: IMAGE_H });

  // === Trace tool state ===
  const [traceMode, setTraceMode] = useState(false);
  const [currentPoints, setCurrentPoints] = useState([]);
  const [savedPolygons, setSavedPolygons] = useState(() => {
    try {
      const s = localStorage.getItem(TRACE_STORAGE_KEY);
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });
  const [namingPolygon, setNamingPolygon] = useState(null);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    localStorage.setItem(TRACE_STORAGE_KEY, JSON.stringify(savedPolygons));
  }, [savedPolygons]);

  const svgRef = useRef(null);
  const isPanning = useRef(false);
  const panStart = useRef(null);
  const pointerMoved = useRef(false);

  const selected = useMemo(() => BUILDINGS.find((b) => b.id === selectedId), [selectedId]);

  const zoom = useCallback((factor, cx, cy) => {
    setVb((prev) => {
      const ocx = cx !== undefined ? cx : prev.x + prev.w / 2;
      const ocy = cy !== undefined ? cy : prev.y + prev.h / 2;
      const newW = Math.max(220, Math.min(IMAGE_W * 1.5, prev.w * factor));
      const newH = Math.max(165, Math.min(IMAGE_H * 1.5, prev.h * factor));
      return {
        x: ocx - (ocx - prev.x) * (newW / prev.w),
        y: ocy - (ocy - prev.y) * (newH / prev.h),
        w: newW,
        h: newH,
      };
    });
  }, []);

  const handleWheel = useCallback(
    (e) => {
      e.preventDefault();
      const rect = svgRef.current.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * vb.w + vb.x;
      const my = ((e.clientY - rect.top) / rect.height) * vb.h + vb.y;
      zoom(e.deltaY > 0 ? 1.16 : 0.86, mx, my);
    },
    [vb, zoom],
  );

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  const handlePointerDown = (e) => {
    if (!traceMode && e.target.closest(".zone")) return;
    isPanning.current = true;
    panStart.current = { x: e.clientX, y: e.clientY, vb: { ...vb } };
    pointerMoved.current = false;
    svgRef.current.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e) => {
    if (!isPanning.current) return;
    const dxPx = e.clientX - panStart.current.x;
    const dyPx = e.clientY - panStart.current.y;
    if (Math.abs(dxPx) > 3 || Math.abs(dyPx) > 3) {
      pointerMoved.current = true;
    }
    const dx = (dxPx / svgRef.current.clientWidth) * vb.w;
    const dy = (dyPx / svgRef.current.clientHeight) * vb.h;
    const p = panStart.current.vb;
    setVb({ x: p.x - dx, y: p.y - dy, w: p.w, h: p.h });
  };
  const handlePointerUp = (e) => {
    const wasClick = !pointerMoved.current;
    isPanning.current = false;

    if (wasClick && traceMode && !namingPolygon) {
      const rect = svgRef.current.getBoundingClientRect();
      const x = Math.round(((e.clientX - rect.left) / rect.width) * vb.w + vb.x);
      const y = Math.round(((e.clientY - rect.top) / rect.height) * vb.h + vb.y);
      setCurrentPoints((prev) => [...prev, [x, y]]);
    }
  };

  const handleBuildingClick = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  // === Trace tool actions ===
  const enterTraceMode = () => {
    setTraceMode(true);
    setSelectedId(null);
    setHoveredId(null);
  };
  const exitTraceMode = () => {
    setTraceMode(false);
    setCurrentPoints([]);
    setNamingPolygon(null);
  };
  const undoPoint = () => setCurrentPoints((p) => p.slice(0, -1));
  const clearCurrent = () => setCurrentPoints([]);
  const closePolygon = () => {
    if (currentPoints.length < 3) return;
    const pointsStr = currentPoints.map(([x, y]) => `${x},${y}`).join(" ");
    setNamingPolygon({ points: pointsStr, name: "" });
  };
  const savePolygon = () => {
    if (!namingPolygon?.name.trim()) return;
    setSavedPolygons((prev) => [
      ...prev,
      { name: namingPolygon.name.trim(), points: namingPolygon.points },
    ]);
    setNamingPolygon(null);
    setCurrentPoints([]);
  };
  const deletePolygon = (idx) => {
    setSavedPolygons((prev) => prev.filter((_, i) => i !== idx));
  };
  const copyAll = async () => {
    const json = JSON.stringify(savedPolygons, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopyStatus("Copied!");
      setTimeout(() => setCopyStatus(""), 1500);
    } catch {
      setCopyStatus("Copy failed");
    }
  };
  const copyOne = async (points) => {
    try {
      await navigator.clipboard.writeText(points);
      setCopyStatus("Copied!");
      setTimeout(() => setCopyStatus(""), 1500);
    } catch {
      setCopyStatus("Copy failed");
    }
  };

  return (
    <div className="grid grid-cols-[1fr_380px] w-screen h-screen overflow-hidden font-sans bg-[#F3F1EC] text-[#0F172A]">
      {/* MAP PANEL */}
      <div
        className="relative overflow-hidden bg-[#E9E5DD]"
        style={traceMode ? { cursor: "crosshair" } : undefined}
      >
        {/* Header */}
        <div className="absolute top-5 left-5 z-10 flex items-center gap-3 bg-white/85 backdrop-blur-md border border-black/[0.06] rounded-2xl pl-2.5 pr-5 py-2 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.18)]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold tracking-[0.12em]">BIE</span>
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold tracking-tight text-[#0F172A]">
              Baghdad International Expo
            </div>
            <div className="text-[10.5px] text-[#64748B] tracking-[0.08em] uppercase mt-0.5">
              {traceMode ? "Trace Mode" : "Interactive Site Map"}
            </div>
          </div>
        </div>

        {/* Legend (hidden during trace) */}
        {!traceMode && (
          <div className="absolute top-5 right-5 z-10 flex flex-col gap-0.5 bg-white/85 backdrop-blur-md border border-black/[0.06] rounded-2xl p-2 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.18)]">
            <button
              onClick={() => setFilter(null)}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                filter === null ? "bg-[#0F172A] text-white" : "text-[#475569] hover:bg-black/[0.04]"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
              All Zones
            </button>
            {AVAILABILITY_OPTIONS.map((opt) => {
              const meta = AVAILABILITY_META[opt];
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  onClick={() => setFilter(active ? null : opt)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-[#475569] hover:bg-black/[0.04] transition-colors"
                  style={active ? { background: `${meta.color}14`, color: meta.color } : {}}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: meta.color }} />
                  {meta.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Trace mode banner */}
        {traceMode && (
          <div className="absolute top-5 right-5 z-10 flex items-center gap-2 bg-[#F97316] text-white rounded-full px-4 py-2 shadow-[0_8px_28px_-12px_rgba(249,115,22,0.5)]">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-[12px] font-semibold tracking-wide">TRACE MODE</span>
          </div>
        )}

        {/* SVG Map */}
        <svg
          ref={svgRef}
          className="w-full h-full block select-none"
          style={{ cursor: traceMode ? "crosshair" : "grab" }}
          viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
          preserveAspectRatio="xMidYMid meet"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <image
            href="/site-map.jpeg"
            x="0"
            y="0"
            width={IMAGE_W}
            height={IMAGE_H}
            preserveAspectRatio="none"
            style={{ pointerEvents: "none" }}
          />

          {/* Existing zones — hidden during trace */}
          {!traceMode &&
            BUILDINGS.map((b) => {
              const isActive = selectedId === b.id;
              const isHovered = hoveredId === b.id;
              const status = getStatus(b);
              const isDimmed = filter && filter !== status;
              const meta = AVAILABILITY_META[status];

              return (
                <g
                  key={b.id}
                  opacity={isDimmed ? 0.18 : 1}
                  style={{ transition: "opacity 0.35s ease" }}
                >
                  {/* Outer halo — only visible on hover/select for depth */}
                  {(isActive || isHovered) && (
                    <polygon
                      points={b.points}
                      fill="none"
                      stroke={meta.glow}
                      strokeOpacity={isActive ? 0.45 : 0.28}
                      strokeWidth={isActive ? 14 : 9}
                      strokeLinejoin="round"
                      pointerEvents="none"
                      style={{ transition: "all 0.25s ease" }}
                    />
                  )}
                  {/* Crisp inner stroke — always visible (passive state) */}
                  <polygon
                    className="zone"
                    points={b.points}
                    fill={meta.color}
                    fillOpacity={0.001}
                    stroke={meta.color}
                    strokeOpacity={isActive ? 1 : isHovered ? 1 : 0.75}
                    strokeWidth={isActive ? 3.5 : isHovered ? 2.8 : 2}
                    strokeLinejoin="round"
                    style={{
                      cursor: "pointer",
                      filter: isActive
                        ? `drop-shadow(0 0 18px ${meta.glow}CC) drop-shadow(0 0 6px ${meta.glow}AA)`
                        : isHovered
                          ? `drop-shadow(0 0 10px ${meta.glow}99)`
                          : "none",
                      transition:
                        "stroke-opacity 0.25s ease, stroke-width 0.25s ease, filter 0.3s ease",
                    }}
                    onClick={() => handleBuildingClick(b.id)}
                    onPointerEnter={() => setHoveredId(b.id)}
                    onPointerLeave={() => setHoveredId(null)}
                  />
                </g>
              );
            })}

          {/* Hover/selected labels */}
          {!traceMode &&
            BUILDINGS.map((b) => {
              const isActive = selectedId === b.id;
              const isHovered = hoveredId === b.id;
              const status = getStatus(b);
              const isDimmed = filter && filter !== status;
              if (isDimmed || (!isActive && !isHovered)) return null;
              const meta = AVAILABILITY_META[status];
              const [cx, cy] = getCentroid(b.points);
              const labelY = cy - 38;
              const labelW = b.name.length * 6.2 + 28;

              return (
                <g key={`label-${b.id}`} pointerEvents="none">
                  <line
                    x1={cx}
                    y1={cy - 4}
                    x2={cx}
                    y2={labelY + 12}
                    stroke={meta.color}
                    strokeWidth={1}
                    strokeOpacity={0.45}
                  />
                  <circle cx={cx} cy={cy} r={4} fill={meta.color} />
                  <circle cx={cx} cy={cy} r={1.8} fill="white" />
                  <g transform={`translate(${cx} ${labelY})`}>
                    <rect
                      x={-labelW / 2}
                      y={-11}
                      width={labelW}
                      height={22}
                      rx={11}
                      fill="white"
                      stroke={meta.color}
                      strokeOpacity={0.22}
                      strokeWidth={1}
                      style={{ filter: "drop-shadow(0 4px 10px rgba(15,23,42,0.12))" }}
                    />
                    <text
                      x={0}
                      y={4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#0F172A"
                    >
                      {b.name}
                    </text>
                  </g>
                </g>
              );
            })}

          {/* === TRACE OVERLAY === */}
          {traceMode && (
            <>
              {/* Saved polygons */}
              {savedPolygons.map((p, i) => {
                const [cx, cy] = getCentroid(p.points);
                const labelW = p.name.length * 6.2 + 24;
                return (
                  <g key={`saved-${i}`} pointerEvents="none">
                    <polygon
                      points={p.points}
                      fill="rgba(249, 115, 22, 0.16)"
                      stroke="#F97316"
                      strokeWidth={1.6}
                      strokeLinejoin="round"
                    />
                    <g transform={`translate(${cx} ${cy})`}>
                      <rect
                        x={-labelW / 2}
                        y={-10}
                        width={labelW}
                        height={20}
                        rx={10}
                        fill="white"
                        stroke="#F97316"
                        strokeOpacity={0.4}
                        strokeWidth={1}
                        style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.1))" }}
                      />
                      <text
                        x={0}
                        y={4}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="600"
                        fill="#9A3412"
                      >
                        {p.name}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* In-progress polygon */}
              {currentPoints.length > 0 && (
                <g pointerEvents="none">
                  {currentPoints.length > 2 && (
                    <polygon
                      points={currentPoints.map(([x, y]) => `${x},${y}`).join(" ")}
                      fill="rgba(14, 165, 233, 0.10)"
                      stroke="none"
                    />
                  )}
                  {currentPoints.length > 1 && (
                    <polyline
                      points={currentPoints.map(([x, y]) => `${x},${y}`).join(" ")}
                      fill="none"
                      stroke="#0EA5E9"
                      strokeWidth={2}
                      strokeLinejoin="round"
                    />
                  )}
                  {currentPoints.length > 2 && (
                    <line
                      x1={currentPoints[currentPoints.length - 1][0]}
                      y1={currentPoints[currentPoints.length - 1][1]}
                      x2={currentPoints[0][0]}
                      y2={currentPoints[0][1]}
                      stroke="#0EA5E9"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      strokeOpacity={0.5}
                    />
                  )}
                  {currentPoints.map(([x, y], i) => (
                    <g key={i}>
                      <circle
                        cx={x}
                        cy={y}
                        r={i === 0 ? 7 : 6}
                        fill="white"
                        stroke="#0EA5E9"
                        strokeWidth={2}
                      />
                      <text
                        x={x}
                        y={y + 3}
                        textAnchor="middle"
                        fontSize={9}
                        fontWeight={700}
                        fill="#0EA5E9"
                      >
                        {i + 1}
                      </text>
                    </g>
                  ))}
                </g>
              )}
            </>
          )}
        </svg>

        {/* Zoom controls */}
        <div className="absolute bottom-6 left-5 z-10 flex flex-col gap-1 bg-white/85 backdrop-blur-md border border-black/[0.06] rounded-xl p-1 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.18)]">
          {[
            { label: "+", action: () => zoom(0.78), title: "Zoom in" },
            { label: "−", action: () => zoom(1.28), title: "Zoom out" },
            {
              label: "⊙",
              action: () => setVb({ x: 0, y: 0, w: IMAGE_W, h: IMAGE_H }),
              title: "Reset view",
            },
          ].map(({ label, action, title }) => (
            <button
              key={title}
              className="w-9 h-9 rounded-lg bg-white text-[#0F172A] text-[15px] font-semibold flex items-center justify-center hover:bg-[#F1F5F9] transition-colors"
              onClick={action}
              title={title}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Trace mode toggle */}
        <button
          onClick={traceMode ? exitTraceMode : enterTraceMode}
          className={`absolute bottom-6 right-5 z-10 flex items-center gap-2 px-4 py-2.5 rounded-xl text-[12px] font-semibold tracking-wide shadow-[0_8px_28px_-12px_rgba(15,23,42,0.25)] transition-all ${
            traceMode
              ? "bg-[#F97316] text-white hover:bg-[#EA580C]"
              : "bg-white text-[#0F172A] hover:bg-[#F8FAFC] border border-black/[0.06]"
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
          </svg>
          {traceMode ? "Exit Trace" : "Trace Mode"}
        </button>
      </div>

      {/* SIDEBAR */}
      {traceMode ? (
        <TracePanel
          currentPoints={currentPoints}
          savedPolygons={savedPolygons}
          namingPolygon={namingPolygon}
          setNamingPolygon={setNamingPolygon}
          undoPoint={undoPoint}
          clearCurrent={clearCurrent}
          closePolygon={closePolygon}
          savePolygon={savePolygon}
          deletePolygon={deletePolygon}
          copyAll={copyAll}
          copyOne={copyOne}
          copyStatus={copyStatus}
          exitTraceMode={exitTraceMode}
        />
      ) : (
        <aside className="bg-white border-l border-black/[0.06] flex flex-col overflow-hidden h-screen">
          <div className="px-6 pt-7 pb-5 border-b border-black/[0.06]">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
              Site Explorer
            </div>
            <div className="text-[20px] font-semibold tracking-tight text-[#0F172A] mt-1">
              Expo Directory
            </div>
            <div className="text-[12px] text-[#64748B] mt-1">
              {BUILDINGS.length} interactive zones
            </div>
          </div>

          <div className="px-6 py-5 border-b border-black/[0.06] min-h-[260px]">
            {selected ? (
              (() => {
                const status = getStatus(selected);
                const statusMeta = AVAILABILITY_META[status];
                return (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full"
                        style={{
                          background: statusMeta.soft,
                          color: statusMeta.color,
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: statusMeta.color }}
                        />
                        {statusMeta.label}
                      </span>
                      <span className="text-[10.5px] uppercase tracking-[0.1em] text-[#94A3B8] font-semibold">
                        {KIND_META[selected.kind].label}
                      </span>
                      <span className="text-[10.5px] font-mono text-[#94A3B8] tracking-wide ml-auto">
                        {selected.id}
                      </span>
                    </div>
                    <h2 className="text-[22px] font-semibold tracking-tight text-[#0F172A] leading-tight">
                      {selected.name}
                    </h2>
                    <p className="text-[13px] text-[#475569] leading-relaxed mt-2.5">
                      {selected.info}
                    </p>
                    <div className="grid grid-cols-2 gap-2 mt-5">
                      {[
                        ["Capacity", selected.capacity],
                        ["Area", selected.area],
                        ["Access", selected.access],
                        ["Zone", KIND_META[selected.kind].label],
                      ].map(([label, val]) => (
                        <div
                          key={label}
                          className="border border-black/[0.06] rounded-xl px-3 py-2.5"
                        >
                          <div className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#94A3B8]">
                            {label}
                          </div>
                          <div className="text-[12.5px] font-medium text-[#0F172A] mt-0.5">
                            {val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="flex flex-col items-center justify-center h-[220px] gap-3 text-center">
                <div className="w-12 h-12 rounded-full bg-[#F1F5F9] flex items-center justify-center">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="text-[13px] font-medium text-[#0F172A]">Select a zone</div>
                  <div className="text-[12px] text-[#64748B] mt-0.5 max-w-[220px]">
                    Hover the map to preview, click to view details
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 pt-5 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
            All Zones
          </div>
          <div className="flex-1 overflow-y-auto px-3 pb-6">
            {BUILDINGS.map((b) => {
              const status = getStatus(b);
              const meta = AVAILABILITY_META[status];
              const kindLabel = KIND_META[b.kind].label;
              const isActive = selectedId === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => handleBuildingClick(b.id)}
                  onPointerEnter={() => setHoveredId(b.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors hover:bg-[#F8FAFC]"
                  style={isActive ? { background: `${meta.color}0D` } : {}}
                >
                  <span
                    className="w-1 h-9 rounded-full shrink-0 transition-all"
                    style={{ background: isActive ? meta.color : "transparent" }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-[#0F172A] truncate">{b.name}</div>
                    <div className="text-[11px] text-[#64748B] truncate">
                      {kindLabel} · {b.id}
                    </div>
                  </div>
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 opacity-80"
                    style={{ background: meta.color }}
                    title={meta.label}
                  />
                </button>
              );
            })}
          </div>
        </aside>
      )}
    </div>
  );
}

function TracePanel({
  currentPoints,
  savedPolygons,
  namingPolygon,
  setNamingPolygon,
  undoPoint,
  clearCurrent,
  closePolygon,
  savePolygon,
  deletePolygon,
  copyAll,
  copyOne,
  copyStatus,
  exitTraceMode,
}) {
  return (
    <aside className="bg-white border-l border-black/[0.06] flex flex-col overflow-hidden h-screen">
      <div className="px-6 pt-7 pb-5 border-b border-black/[0.06] flex items-start justify-between">
        <div>
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F97316]">
            Trace Mode
          </div>
          <div className="text-[20px] font-semibold tracking-tight text-[#0F172A] mt-1">
            Polygon Tracer
          </div>
          <div className="text-[12px] text-[#64748B] mt-1">
            Click each corner of a building to trace it
          </div>
        </div>
        <button
          onClick={exitTraceMode}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:bg-[#F1F5F9]"
          title="Exit trace mode"
        >
          ✕
        </button>
      </div>

      {/* Current polygon */}
      <div className="px-6 py-5 border-b border-black/[0.06]">
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8] mb-2">
          Current Polygon
        </div>
        <div className="flex items-baseline gap-2">
          <div className="text-[28px] font-semibold tracking-tight text-[#0F172A]">
            {currentPoints.length}
          </div>
          <div className="text-[12px] text-[#64748B]">
            {currentPoints.length === 1 ? "point" : "points"}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 mt-4">
          <button
            onClick={undoPoint}
            disabled={!currentPoints.length}
            className="px-3 py-2 rounded-lg text-[11.5px] font-medium border border-black/[0.08] text-[#475569] hover:bg-[#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Undo
          </button>
          <button
            onClick={clearCurrent}
            disabled={!currentPoints.length}
            className="px-3 py-2 rounded-lg text-[11.5px] font-medium border border-black/[0.08] text-[#475569] hover:bg-[#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Clear
          </button>
          <button
            onClick={closePolygon}
            disabled={currentPoints.length < 3}
            className="px-3 py-2 rounded-lg text-[11.5px] font-semibold bg-[#0F172A] text-white hover:bg-[#1E293B] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Name prompt */}
      {namingPolygon && (
        <div className="px-6 py-4 bg-[#FFF7ED] border-b border-[#FED7AA]">
          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9A3412] mb-2">
            Name this building
          </div>
          <input
            value={namingPolygon.name}
            onChange={(e) => setNamingPolygon({ ...namingPolygon, name: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter") savePolygon();
              if (e.key === "Escape") setNamingPolygon(null);
            }}
            autoFocus
            placeholder="e.g. Innovation Center"
            className="w-full px-3 py-2 text-[13px] border border-[#FED7AA] rounded-lg bg-white focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
          />
          <div className="flex gap-2 mt-2.5">
            <button
              onClick={() => setNamingPolygon(null)}
              className="flex-1 px-3 py-2 rounded-lg text-[12px] font-medium text-[#9A3412] hover:bg-[#FED7AA]/50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={savePolygon}
              disabled={!namingPolygon.name.trim()}
              className="flex-1 px-3 py-2 rounded-lg text-[12px] font-semibold bg-[#F97316] text-white hover:bg-[#EA580C] disabled:opacity-40 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {/* Saved polygons */}
      <div className="px-6 pt-5 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
        Saved ({savedPolygons.length})
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        {savedPolygons.length === 0 ? (
          <div className="text-[12px] text-[#94A3B8] px-3 py-4">
            No saved polygons yet. Click corners on the map, then press Close.
          </div>
        ) : (
          savedPolygons.map((p, i) => (
            <div
              key={i}
              className="px-3 py-2.5 rounded-xl hover:bg-[#F8FAFC] transition-colors mb-1"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" />
                <strong className="flex-1 text-[12.5px] font-medium text-[#0F172A] truncate">
                  {p.name}
                </strong>
                <button
                  onClick={() => copyOne(p.points)}
                  className="text-[10.5px] font-medium text-[#0EA5E9] hover:text-[#0284C7] px-2 py-1 rounded transition-colors"
                  title="Copy points"
                >
                  Copy
                </button>
                <button
                  onClick={() => deletePolygon(i)}
                  className="text-[#94A3B8] hover:text-[#EF4444] px-1.5 py-1 rounded transition-colors text-[12px]"
                  title="Delete"
                >
                  ✕
                </button>
              </div>
              <code className="block mt-1 text-[10px] text-[#64748B] break-all leading-snug font-mono">
                {p.points}
              </code>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-black/[0.06]">
        <button
          onClick={copyAll}
          disabled={!savedPolygons.length}
          className="w-full px-4 py-2.5 rounded-xl text-[12.5px] font-semibold bg-[#0F172A] text-white hover:bg-[#1E293B] disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          {copyStatus || `Copy All as JSON (${savedPolygons.length})`}
        </button>
        <div className="text-[10.5px] text-[#94A3B8] text-center mt-2 leading-relaxed">
          Drag to pan · Scroll to zoom · Click to place point
        </div>
      </div>
    </aside>
  );
}
