import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Text,
  RoundedBox,
  Cylinder,
  Html,
} from "@react-three/drei";
import { useState, useRef } from "react";

// ─── BUILDING DATA (positions tuned to match the 2D map) ───────────────────
const BUILDINGS = [
  // Top row (north)
  {
    id: 1,
    nameAr: "قاعة دجلة",
    pos: [-3.5, 0, -8],
    size: [3.8, 1.6, 2.2],
    rot: 0,
    color: "#bfdbfe",
    hcolor: "#93c5fd",
    group: "halls",
  },
  {
    id: 2,
    nameAr: "بغداد",
    pos: [3.2, 0, -9],
    size: [4.2, 1.8, 2.4],
    rot: 0,
    color: "#bfdbfe",
    hcolor: "#93c5fd",
    group: "halls",
  },
  {
    id: 3,
    nameAr: "السروح 1",
    pos: [10.5, 0, -7.5],
    size: [3.2, 1.5, 3.8],
    rot: 0.18,
    color: "#d8b4fe",
    hcolor: "#c084fc",
    group: "special",
  },

  // VIP / Hammurabi row
  {
    id: 4,
    nameAr: "قاعة كبار الزوار",
    pos: [7, 0, -5.5],
    size: [3.8, 2.0, 2.8],
    rot: 0.18,
    color: "#fde68a",
    hcolor: "#fcd34d",
    group: "vip",
  },
  {
    id: 5,
    nameAr: "حمورابي",
    pos: [1.5, 0, -5.2],
    size: [3.0, 1.5, 2.2],
    rot: 0.18,
    color: "#bfdbfe",
    hcolor: "#93c5fd",
    group: "halls",
  },

  // Ur / Erbil column (left-center)
  {
    id: 6,
    nameAr: "أور",
    pos: [-5.5, 0, -5.5],
    size: [2.6, 1.6, 2.4],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 7,
    nameAr: "أربيل",
    pos: [-2.5, 0, -5.5],
    size: [2.8, 1.6, 2.4],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },

  // Central diagonal strip
  {
    id: 8,
    nameAr: "نينوى",
    pos: [5, 0, -2.5],
    size: [3.0, 1.5, 2.2],
    rot: -0.42,
    color: "#bfdbfe",
    hcolor: "#93c5fd",
    group: "halls",
  },
  {
    id: 9,
    nameAr: "سامراء",
    pos: [3, 0, 0.3],
    size: [3.2, 1.4, 2.0],
    rot: -0.42,
    color: "#bfdbfe",
    hcolor: "#93c5fd",
    group: "halls",
  },
  {
    id: 10,
    nameAr: "الرافدين",
    pos: [1.2, 0, 3.2],
    size: [3.4, 1.5, 2.0],
    rot: -0.42,
    color: "#bfdbfe",
    hcolor: "#93c5fd",
    group: "halls",
  },

  // Right side (ministry / bank strip)
  {
    id: 11,
    nameAr: "مصرف الرشيد",
    pos: [9.5, 0, -1],
    size: [2.0, 1.3, 2.4],
    rot: -0.42,
    color: "#fed7aa",
    hcolor: "#fdba74",
    group: "bank",
  },
  {
    id: 12,
    nameAr: "وزارة الصناعة",
    pos: [9, 0, 2.2],
    size: [2.2, 1.5, 2.2],
    rot: -0.42,
    color: "#fed7aa",
    hcolor: "#fdba74",
    group: "bank",
  },
  {
    id: 13,
    nameAr: "المصرف الإسلامي العراقي",
    pos: [7.8, 0, 5.5],
    size: [4.5, 2.0, 2.8],
    rot: -0.42,
    color: "#fca5a5",
    hcolor: "#f87171",
    group: "special",
  },

  // Hall 27 / Salah Al-Deen
  {
    id: 14,
    nameAr: "قاعة 27",
    pos: [-1.5, 0, -2.8],
    size: [2.8, 1.4, 2.2],
    rot: 0,
    color: "#e5e7eb",
    hcolor: "#d1d5db",
    group: "halls",
  },
  {
    id: 15,
    nameAr: "صلاح الدين",
    pos: [-3, 0, -0.5],
    size: [2.8, 1.4, 2.2],
    rot: 0,
    color: "#e5e7eb",
    hcolor: "#d1d5db",
    group: "halls",
  },
  {
    id: 16,
    nameAr: "البصرة",
    pos: [-3, 0, 2.2],
    size: [2.8, 1.3, 2.0],
    rot: 0,
    color: "#e5e7eb",
    hcolor: "#d1d5db",
    group: "halls",
  },

  // Left column (Akkad / Missan strip)
  {
    id: 17,
    nameAr: "أكد",
    pos: [-10.5, 0, -1.5],
    size: [2.4, 1.5, 2.0],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 18,
    nameAr: "الفرات",
    pos: [-10.5, 0, 0.8],
    size: [2.4, 1.4, 2.0],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 19,
    nameAr: "الورقاء",
    pos: [-10.5, 0, 3.1],
    size: [2.4, 1.4, 2.0],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 20,
    nameAr: "النجف الأشرف",
    pos: [-10.5, 0, 5.3],
    size: [2.4, 1.4, 2.0],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 21,
    nameAr: "آشور",
    pos: [-10.5, 0, 7.4],
    size: [2.4, 1.4, 2.0],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 22,
    nameAr: "ميسان",
    pos: [-10.5, 0, 9.2],
    size: [2.4, 1.3, 1.8],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },

  // Bottom row
  {
    id: 23,
    nameAr: "السروح 2",
    pos: [-1, 0, 7],
    size: [2.8, 1.3, 1.8],
    rot: 0,
    color: "#d8b4fe",
    hcolor: "#c084fc",
    group: "special",
  },
  {
    id: 24,
    nameAr: "أمانة بغداد",
    pos: [1.8, 0, 7.8],
    size: [3.0, 1.3, 1.8],
    rot: 0,
    color: "#fed7aa",
    hcolor: "#fdba74",
    group: "bank",
  },
  {
    id: 25,
    nameAr: "قاعة 29",
    pos: [-5.5, 0, 8.8],
    size: [2.4, 1.3, 1.8],
    rot: 0,
    color: "#e5e7eb",
    hcolor: "#d1d5db",
    group: "halls",
  },
  {
    id: 26,
    nameAr: "ذي قار",
    pos: [-2.8, 0, 9.5],
    size: [2.4, 1.3, 1.8],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 27,
    nameAr: "ديالى",
    pos: [-7.5, 0, 7.5],
    size: [2.4, 1.3, 1.8],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
  {
    id: 28,
    nameAr: "دجلة",
    pos: [-7.5, 0, 5],
    size: [2.4, 1.4, 2.0],
    rot: 0,
    color: "#bbf7d0",
    hcolor: "#86efac",
    group: "halls",
  },
];

const GROUP_COLORS = {
  halls: { bg: "#bfdbfe", label: "Exhibition Halls" },
  special: { bg: "#d8b4fe", label: "Special Venues" },
  vip: { bg: "#fde68a", label: "VIP / Lounge" },
  bank: { bg: "#fed7aa", label: "Banks & Ministry" },
};

// ─── BUILDING COMPONENT ─────────────────────────────────────────────────────
function Building({
  id,
  nameAr,
  pos,
  size,
  rot,
  color,
  hcolor,
  onSelect,
  isSelected,
}) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || isSelected;

  return (
    <group
      position={[pos[0], size[1] / 2, pos[2]]}
      rotation={[0, rot, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect({ id, nameAr });
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
    >
      <RoundedBox
        args={size}
        radius={0.07}
        smoothness={3}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={active ? hcolor : color}
          roughness={0.3}
          metalness={0.05}
        />
      </RoundedBox>

      {/* Top edge highlight */}
      <mesh
        position={[0, size[1] / 2 + 0.01, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[size[0] - 0.1, size[2] - 0.1]} />
        <meshStandardMaterial
          color={active ? hcolor : "#ffffff"}
          opacity={0.4}
          transparent
        />
      </mesh>

      {/* Label */}
      <Text
        position={[0, size[1] / 2 + 0.12, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={active ? 0.38 : 0.3}
        color={active ? "#1e3a5f" : "#374151"}
        anchorX="center"
        anchorY="middle"
        // font="https://fonts.gstatic.com/s/notokufiarabic/v22/CSRp4ydQnPyaDxEXLFF6LZVLKrodhu8t57o1kDc5Wh5v24LPnz91.woff2"
        maxWidth={size[0] - 0.1}
      >
        {nameAr}
      </Text>

      {/* Selected ring */}
      {isSelected && (
        <mesh
          position={[0, -size[1] / 2 + 0.01, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry
            args={[
              Math.max(size[0], size[2]) * 0.6,
              Math.max(size[0], size[2]) * 0.7,
              32,
            ]}
          />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>
      )}
    </group>
  );
}

// ─── GROUND ELEMENTS ────────────────────────────────────────────────────────
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
      <planeGeometry args={[34, 26]} />
      <meshStandardMaterial color="#e8edf2" roughness={0.9} />
    </mesh>
  );
}

function Road({ pos, size, rot = 0 }) {
  return (
    <mesh position={[pos[0], 0.02, pos[2]]} rotation={[-Math.PI / 2, 0, rot]}>
      <planeGeometry args={size} />
      <meshStandardMaterial color="#d1d5db" roughness={0.9} />
    </mesh>
  );
}

function GrassArea({ pos, size, rot = 0 }) {
  return (
    <mesh position={[pos[0], 0.015, pos[2]]} rotation={[-Math.PI / 2, 0, rot]}>
      <planeGeometry args={size} />
      <meshStandardMaterial color="#86efac" roughness={1} />
    </mesh>
  );
}

function OuterWall({ pos, size, rot = 0 }) {
  return (
    <mesh position={[pos[0], size[1] / 2, pos[2]]} rotation={[0, rot, 0]}>
      <boxGeometry args={size} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.7} />
    </mesh>
  );
}

function Restaurant() {
  return (
    <group position={[-6, 0, 1.8]}>
      <Cylinder args={[1.4, 1.4, 0.9, 48]} position={[0, 0.45, 0]} castShadow>
        <meshStandardMaterial color="#fef3c7" roughness={0.4} />
      </Cylinder>
      <Text
        position={[0, 1.06, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.36}
        color="#92400e"
        anchorX="center"
        anchorY="middle"
      >
        المطعم
      </Text>
    </group>
  );
}

function Fountain({ pos }) {
  return (
    <group position={[pos[0], 0, pos[2]]}>
      <Cylinder args={[0.7, 0.7, 0.12, 48]} position={[0, 0.06, 0]}>
        <meshStandardMaterial color="#7dd3fc" roughness={0.1} metalness={0.2} />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.4, 12]} position={[0, 0.26, 0]}>
        <meshStandardMaterial color="#e0f2fe" />
      </Cylinder>
    </group>
  );
}

function ParkingLot({ pos }) {
  return (
    <group position={[pos[0], 0.03, pos[2]]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.5, 3.5]} />
        <meshStandardMaterial color="#c8cdd4" />
      </mesh>
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 7 }).map((_, col) => (
          <mesh
            key={`${row}-${col}`}
            position={[-2.2 + col * 0.72, 0.08, -1.2 + row * 0.8]}
            rotation={[0, 0, 0]}
          >
            <boxGeometry args={[0.55, 0.12, 0.28]} />
            <meshStandardMaterial
              color={(row + col) % 3 === 0 ? "#475569" : "#f1f5f9"}
            />
          </mesh>
        )),
      )}
      <Text
        position={[0, 0.15, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.3}
        color="#64748b"
        anchorX="center"
      >
        P
      </Text>
    </group>
  );
}

function EntranceGates({ pos }) {
  return (
    <group position={[pos[0], 0, pos[2]]}>
      {[-2, 0, 2].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Cylinder args={[0.18, 0.18, 1.4, 12]} position={[0, 0.7, 0]}>
            <meshStandardMaterial color="#94a3b8" metalness={0.4} />
          </Cylinder>
          <mesh position={[0, 1.5, 0]}>
            <coneGeometry args={[0.35, 0.6, 3]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.3, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[5, 0.08, 0.08]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.5} />
      </mesh>
      <Text
        position={[0, 1.8, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.4}
        color="#1e3a5f"
        anchorX="center"
      >
        المدخل الرئيسي
      </Text>
    </group>
  );
}

// ─── SCENE ──────────────────────────────────────────────────────────────────
function ExpoScene({ selected, onSelect }) {
  return (
    <>
      <Ground />

      {/* Outer boundary walls */}
      <OuterWall pos={[0, 0, -12.5]} size={[34, 0.6, 0.3]} />
      <OuterWall pos={[0, 0, 12.5]} size={[34, 0.6, 0.3]} />
      <OuterWall pos={[-16.5, 0, 0]} size={[0.3, 0.6, 25]} />
      <OuterWall pos={[16.5, 0, 0]} size={[0.3, 0.6, 25]} />

      {/* Main roads */}
      <Road pos={[0, 0, -3.8]} size={[34, 1.8]} />
      <Road pos={[0, 0, 3.5]} size={[34, 1.8]} />
      <Road pos={[0, 0, 7.2]} size={[34, 1.6]} />
      <Road pos={[-7, 0, 0]} size={[2, 26]} />
      <Road pos={[0, 0, 0]} size={[2, 26]} />
      <Road pos={[6.5, 0, 0]} size={[2, 26]} />

      {/* Diagonal road in center */}
      <Road pos={[4, 0, 0]} size={[24, 1.5]} rot={-0.42} />
      <Road pos={[4, 0, 0]} size={[24, 1.5]} rot={0.42} />

      {/* Green areas */}
      <GrassArea pos={[-4.5, 0, 1.5]} size={[4.5, 4.5]} />
      <GrassArea pos={[8.5, 0, -5]} size={[3.5, 5]} rot={0.18} />
      <GrassArea pos={[5, 0, -1.5]} size={[4, 4.5]} rot={-0.42} />

      {/* Amenities */}
      <Restaurant />
      <Fountain pos={[10.5, -3.5]} />
      <Fountain pos={[13.5, 7]} />
      <ParkingLot pos={[-12.5, 9]} />
      <ParkingLot pos={[12, -0.5]} />
      <EntranceGates pos={[0, 11.8]} />

      {/* Buildings */}
      {BUILDINGS.map((b) => (
        <Building
          key={b.id}
          {...b}
          isSelected={selected?.id === b.id}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

// ─── LEGEND ─────────────────────────────────────────────────────────────────
function Legend() {
  return (
    <div
      style={{
        position: "absolute",
        top: 16,
        right: 16,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        borderRadius: 12,
        padding: "14px 18px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
        fontFamily: "'Segoe UI', sans-serif",
        fontSize: 13,
        color: "#374151",
        minWidth: 190,
      }}
    >
      <div
        style={{
          fontWeight: 700,
          marginBottom: 10,
          fontSize: 14,
          color: "#111827",
        }}
      >
        🏛 Expo Map Legend
      </div>
      {Object.entries(GROUP_COLORS).map(([key, val]) => (
        <div
          key={key}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 6,
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              background: val.bg,
              border: "1px solid rgba(0,0,0,0.1)",
            }}
          />
          <span>{val.label}</span>
        </div>
      ))}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 0,
          marginTop: 8,
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 9,
            background: "#7dd3fc",
            border: "1px solid #38bdf8",
          }}
        />
        <span>Fountain</span>
      </div>
      <div
        style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}
      >
        <div
          style={{
            width: 18,
            height: 10,
            borderRadius: 3,
            background: "#c8cdd4",
            border: "1px solid #94a3b8",
          }}
        />
        <span>Parking</span>
      </div>
      <div
        style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}
      >
        <div
          style={{
            width: 18,
            height: 14,
            borderRadius: 9,
            background: "#fef3c7",
            border: "1px solid #d97706",
          }}
        />
        <span>Restaurant</span>
      </div>
      <div
        style={{
          marginTop: 12,
          paddingTop: 10,
          borderTop: "1px solid #e5e7eb",
          color: "#6b7280",
          fontSize: 11,
        }}
      >
        🖱 Drag to rotate · Scroll to zoom
        <br />
        Click a building for details
      </div>
    </div>
  );
}

// ─── BUILDING INFO PANEL ────────────────────────────────────────────────────
function InfoPanel({ selected, onClose }) {
  if (!selected) return null;
  const bldg = BUILDINGS.find((b) => b.id === selected.id);
  const group = GROUP_COLORS[bldg?.group] || {};
  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(10px)",
        borderRadius: 14,
        padding: "16px 28px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        fontFamily: "'Segoe UI', sans-serif",
        color: "#111827",
        display: "flex",
        alignItems: "center",
        gap: 20,
        minWidth: 300,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 10,
          background: group.bg || "#e5e7eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          flexShrink: 0,
        }}
      >
        🏛
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 17 }}>{selected.nameAr}</div>
        {group.label && (
          <div
            style={{
              marginTop: 5,
              display: "inline-block",
              background: group.bg,
              color: "#374151",
              padding: "2px 10px",
              borderRadius: 20,
              fontSize: 11,
            }}
          >
            {group.label}
          </div>
        )}
      </div>
      <button
        onClick={onClose}
        style={{
          marginLeft: "auto",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: 18,
          color: "#9ca3af",
          padding: "4px 8px",
        }}
      >
        ✕
      </button>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#dbe4f0",
        position: "relative",
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          zIndex: 10,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(8px)",
          borderRadius: 12,
          padding: "12px 20px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
          fontFamily: "'Segoe UI', sans-serif",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, color: "#1e3a5f" }}>
          معرض بغداد الدولي
        </div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
          Baghdad International Expo — Interactive 3D Map
        </div>
      </div>

      <Legend />

      <Canvas
        shadows
        camera={{ position: [12, 18, 20], fov: 42 }}
        style={{ background: "#dbe4f0" }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight
          position={[15, 25, 15]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={80}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        <directionalLight position={[-10, 10, -10]} intensity={0.4} />
        <Environment preset="city" />

        <OrbitControls
          enableZoom
          enablePan
          maxPolarAngle={Math.PI / 2.1}
          minDistance={8}
          maxDistance={45}
          target={[0, 0, 0]}
        />

        <ExpoScene selected={selected} onSelect={setSelected} />
      </Canvas>

      <InfoPanel selected={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
