import React, { useEffect, useState, useRef, useCallback } from "react";
import { Sparkles, Eye, EyeOff } from "lucide-react";

// --- SVG BUTTERFLY COMPONENT ---
export interface ButterflyProps {
  size?: number;
  color?: string;
  secondaryColor?: string;
  accentColor?: string;
  className?: string;
  flappingSpeed?: number; // in seconds
}

export const Butterfly = ({
  size = 32,
  color = "#8da9c4",
  secondaryColor = "#5b7c99",
  accentColor = "#ffffff",
  className = "",
  flappingSpeed = 0.32,
}: ButterflyProps) => (
  <div className={`pointer-events-none select-none inline-block ${className}`}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 50 50"
      fill="none"
      className="drop-shadow-md overflow-visible"
      style={{ perspective: 400 }}
    >
      <defs>
        <radialGradient id={`wingGlow-${color.replace(/[^a-zA-Z0-9]/g, "")}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.8" />
          <stop offset="60%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={secondaryColor} stopOpacity="1" />
        </radialGradient>
      </defs>

      {/* Left Wing Group */}
      <g
        className="animate-wing-left"
        style={{ animationDuration: `${flappingSpeed}s` }}
      >
        {/* Forewing */}
        <path
          d="M25 24 C17 8, 4 9, 3 22 C2 30, 14 34, 25 27 Z"
          fill={`url(#wingGlow-${color.replace(/[^a-zA-Z0-9]/g, "")})`}
          stroke={secondaryColor}
          strokeWidth="0.75"
        />
        {/* Delicate inner pattern */}
        <path
          d="M23 23 C17 14, 9 15, 8 22 C11 25, 17 26, 23 25"
          stroke={accentColor}
          strokeWidth="0.6"
          strokeOpacity="0.8"
          fill="none"
        />
        {/* Hindwing with swallowtail edge */}
        <path
          d="M25 26 C16 26, 8 32, 10 40 C13 45, 22 38, 25 29 Z"
          fill={secondaryColor}
          fillOpacity="0.85"
        />
        {/* Swallowtail extension */}
        <path
          d="M11 41 C9 46, 7 48, 8 49 C10 49, 13 44, 13 41 Z"
          fill={secondaryColor}
        />
      </g>

      {/* Right Wing Group */}
      <g
        className="animate-wing-right"
        style={{ animationDuration: `${flappingSpeed}s` }}
      >
        {/* Forewing */}
        <path
          d="M25 24 C33 8, 46 9, 47 22 C48 30, 36 34, 25 27 Z"
          fill={`url(#wingGlow-${color.replace(/[^a-zA-Z0-9]/g, "")})`}
          stroke={secondaryColor}
          strokeWidth="0.75"
        />
        {/* Delicate inner pattern */}
        <path
          d="M27 23 C33 14, 41 15, 42 22 C39 25, 33 26, 27 25"
          stroke={accentColor}
          strokeWidth="0.6"
          strokeOpacity="0.8"
          fill="none"
        />
        {/* Hindwing */}
        <path
          d="M25 26 C34 26, 42 32, 40 40 C37 45, 28 38, 25 29 Z"
          fill={secondaryColor}
          fillOpacity="0.85"
        />
        {/* Swallowtail extension */}
        <path
          d="M39 41 C41 46, 43 48, 42 49 C40 49, 37 44, 37 41 Z"
          fill={secondaryColor}
        />
      </g>

      {/* Butterfly Body */}
      <ellipse cx="25" cy="26" rx="1.6" ry="7" fill="#1b2838" />
      {/* Head */}
      <circle cx="25" cy="18" r="2" fill="#1b2838" />
      {/* Curved Antennae with cute tips */}
      <path d="M24 17 Q20 12 16 11" stroke="#1b2838" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <circle cx="16" cy="11" r="0.9" fill={accentColor} />
      <path d="M26 17 Q30 12 34 11" stroke="#1b2838" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <circle cx="34" cy="11" r="0.9" fill={accentColor} />
    </svg>
  </div>
);

// --- SVG FAIRY (MAGICAL PIXIE WITH GLOWING WINGS & STARBURST WAND) ---
export interface FairyProps {
  size?: number;
  glowColor?: string;
  dressColor?: string;
  wingColor?: string;
  className?: string;
  direction?: "left" | "right";
}

export const Fairy = ({
  size = 46,
  glowColor = "#fef08a",
  dressColor = "#ffffff",
  wingColor = "#b8d5f2",
  className = "",
  direction = "right",
}: FairyProps) => {
  const isLeft = direction === "left";

  return (
    <div
      className={`pointer-events-none select-none inline-block ${className}`}
      style={{ transform: isLeft ? "scaleX(-1)" : "none" }}
    >
      <svg
        width={size}
        height={size * 1.15}
        viewBox="0 0 60 70"
        fill="none"
        className="overflow-visible animate-fairy-glow"
        style={{
          filter: `drop-shadow(0 0 8px ${glowColor}) drop-shadow(0 0 16px ${wingColor})`,
        }}
      >
        <defs>
          <linearGradient id={`fairyWingGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="40%" stopColor={wingColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0.4" />
          </linearGradient>
          <radialGradient id={`wandSparkle-${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor={glowColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Back Wing Group */}
        <g className="animate-fairy-wing-left opacity-80" style={{ transformOrigin: "26px 28px" }}>
          <path
            d="M26 28 C18 10, 6 12, 10 24 C13 32, 22 30, 26 28 Z"
            fill={`url(#fairyWingGrad-${size})`}
            stroke="#ffffff"
            strokeWidth="0.6"
            strokeOpacity="0.7"
          />
          <path
            d="M26 30 C18 30, 10 38, 14 46 C18 50, 24 40, 26 32 Z"
            fill={`url(#fairyWingGrad-${size})`}
            opacity="0.7"
          />
        </g>

        {/* Fairy Silhouette (Graceful flying ballerina pose) */}
        <g>
          {/* Head & Elegant Chignon Bun */}
          <circle cx="28" cy="18" r="3.2" fill={dressColor} />
          <circle cx="25.5" cy="16.5" r="2.2" fill={dressColor} />
          {/* Graceful Torso & Flowing Dress */}
          <path
            d="M27 21 C27 26, 25 32, 23 37 C24 43, 31 46, 35 40 C33 34, 30 27, 29 21 Z"
            fill={dressColor}
            opacity="0.95"
          />
          {/* Slender Pointed Legs */}
          <path
            d="M25 38 C28 46, 32 54, 36 60 C37 61, 38 60, 37 58 C34 52, 30 45, 27 38 Z"
            fill={dressColor}
          />
          <path
            d="M24 40 C25 47, 28 55, 31 62 C32 63, 33 62, 32 60 C30 54, 27 47, 25 40 Z"
            fill={dressColor}
            opacity="0.8"
          />
          {/* Outstretched Delicate Arm with Wand */}
          <path
            d="M28 24 C33 22, 40 20, 46 17"
            stroke={dressColor}
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Star Wand Tip */}
          <circle cx="48" cy="16" r="4.5" fill={`url(#wandSparkle-${size})`} />
          <path
            d="M48 12 L49 15 L52 16 L49 17 L48 20 L47 17 L44 16 L47 15 Z"
            fill="#ffffff"
          />
        </g>

        {/* Front Main Gossamer Wing (Shimmering) */}
        <g className="animate-fairy-wing-right" style={{ transformOrigin: "28px 26px" }}>
          {/* Large Forewing */}
          <path
            d="M28 26 C22 4, 3 6, 8 22 C12 32, 23 30, 28 26 Z"
            fill={`url(#fairyWingGrad-${size})`}
            stroke="#ffffff"
            strokeWidth="0.8"
            strokeOpacity="0.9"
          />
          {/* Wing Vein Filigree */}
          <path
            d="M26 25 C20 12, 12 11, 10 18 C14 24, 20 24, 26 25"
            stroke="#ffffff"
            strokeWidth="0.5"
            strokeOpacity="0.75"
            fill="none"
          />
          {/* Lower Teardrop Wing */}
          <path
            d="M28 29 C20 30, 9 40, 15 50 C20 54, 26 42, 28 32 Z"
            fill={`url(#fairyWingGrad-${size})`}
            stroke="#ffffff"
            strokeWidth="0.6"
            strokeOpacity="0.7"
          />
        </g>

        {/* Little Magic Stardust Droplets behind the fairy */}
        <circle cx="16" cy="36" r="1.4" fill="#ffffff" opacity="0.9" className="animate-pulse" />
        <circle cx="8" cy="42" r="1.1" fill={glowColor} opacity="0.8" />
        <circle cx="3" cy="50" r="0.8" fill="#ffffff" opacity="0.7" />
        <circle cx="12" cy="54" r="0.9" fill={wingColor} opacity="0.6" />
      </svg>
    </div>
  );
};

// --- STARDUST / SPARKLE PARTICLE COMPONENT ---
interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

// --- FLIGHT ENTITY TYPES ---
interface FlightEntity {
  id: string;
  type: "butterfly" | "fairy";
  x: number; // percentage of window width (0 - 100)
  y: number; // percentage of viewport height (0 - 100)
  targetX: number;
  targetY: number;
  speed: number;
  size: number;
  rotation: number;
  color: string;
  secondaryColor?: string;
  direction: "left" | "right";
  hovering: boolean;
  name?: string;
}

export const ButterfliesAndFairies: React.FC = () => {
  const [enabled, setEnabled] = useState(true);
  const [ambientDust, setAmbientDust] = useState<SparkleParticle[]>([]);
  const [clickSparks, setClickSparks] = useState<
    { id: number; x: number; y: number; color: string; size: number }[]
  >([]);

  // Entities state
  const [entities, setEntities] = useState<FlightEntity[]>([
    // Fairies
    {
      id: "fairy-1",
      type: "fairy",
      x: 18,
      y: 22,
      targetX: 25,
      targetY: 30,
      speed: 0.012,
      size: 46,
      rotation: 0,
      color: "#fef08a", // Warm starlight gold
      secondaryColor: "#9ec2e6",
      direction: "right",
      hovering: false,
      name: "Starlight Fairy",
    },
    {
      id: "fairy-2",
      type: "fairy",
      x: 78,
      y: 45,
      targetX: 72,
      targetY: 38,
      speed: 0.01,
      size: 42,
      rotation: -5,
      color: "#ffffff", // Pure ethereal white
      secondaryColor: "#b8d5f2",
      direction: "left",
      hovering: false,
      name: "Celestial Fairy",
    },
    {
      id: "fairy-3",
      type: "fairy",
      x: 85,
      y: 75,
      targetX: 75,
      targetY: 65,
      speed: 0.014,
      size: 48,
      rotation: 5,
      color: "#fed7aa", // Peach champagne glow
      secondaryColor: "#7da2c7",
      direction: "left",
      hovering: false,
      name: "Garden Aurora Fairy",
    },

    // Butterflies
    {
      id: "butterfly-1",
      type: "butterfly",
      x: 12,
      y: 35,
      targetX: 20,
      targetY: 28,
      speed: 0.016,
      size: 38,
      rotation: 12,
      color: "#8da9c4", // Dusty blue primary
      secondaryColor: "#476a8a",
      direction: "right",
      hovering: false,
    },
    {
      id: "butterfly-2",
      type: "butterfly",
      x: 82,
      y: 18,
      targetX: 74,
      targetY: 25,
      speed: 0.015,
      size: 32,
      rotation: -15,
      color: "#b8d5f2", // Soft pastel blue
      secondaryColor: "#6188b0",
      direction: "left",
      hovering: false,
    },
    {
      id: "butterfly-3",
      type: "butterfly",
      x: 35,
      y: 60,
      targetX: 42,
      targetY: 52,
      speed: 0.018,
      size: 34,
      rotation: 8,
      color: "#e8dbb8", // Champagne gold
      secondaryColor: "#c2ab72",
      direction: "right",
      hovering: false,
    },
    {
      id: "butterfly-4",
      type: "butterfly",
      x: 65,
      y: 82,
      targetX: 58,
      targetY: 76,
      speed: 0.014,
      size: 30,
      rotation: -10,
      color: "#99b8d4", // Sky slate
      secondaryColor: "#3e5d7d",
      direction: "left",
      hovering: false,
    },
    {
      id: "butterfly-5",
      type: "butterfly",
      x: 28,
      y: 88,
      targetX: 34,
      targetY: 82,
      speed: 0.015,
      size: 28,
      rotation: 5,
      color: "#f4ede2", // Pearl ivory
      secondaryColor: "#a3b899",
      direction: "right",
      hovering: false,
    },
  ]);

  const animationFrameRef = useRef<number | null>(null);

  // Initialize random ambient stardust sparkles across page
  useEffect(() => {
    const sparkles: SparkleParticle[] = Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: Math.random() * 96 + 2,
      y: Math.random() * 94 + 3,
      size: Math.random() * 6 + 3,
      color: i % 3 === 0 ? "#fef08a" : i % 3 === 1 ? "#ffffff" : "#b8d5f2",
      duration: Math.random() * 2.5 + 1.5,
      delay: Math.random() * 3,
    }));
    setAmbientDust(sparkles);
  }, []);

  // Update entity movement smoothly with organic wandering
  useEffect(() => {
    if (!enabled) return;

    let time = 0;

    const loop = () => {
      time += 0.02;

      setEntities((prevEntities) =>
        prevEntities.map((entity, idx) => {
          // Calculate distance to current target
          const dx = entity.targetX - entity.x;
          const dy = entity.targetY - entity.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let nextTargetX = entity.targetX;
          let nextTargetY = entity.targetY;

          // If reached target, pick a new organic target nearby
          if (dist < 1.5 || Math.random() < 0.004) {
            // Keep within visible bounds
            const wanderX = (Math.random() - 0.5) * 35;
            const wanderY = (Math.random() - 0.5) * 30;
            nextTargetX = Math.max(5, Math.min(92, entity.x + wanderX));
            nextTargetY = Math.max(6, Math.min(90, entity.y + wanderY));
          }

          // Sine-wave flight oscillation for natural fluttering
          const wave = Math.sin(time * 3 + idx) * 0.25;
          const newX = entity.x + dx * entity.speed;
          const newY = entity.y + dy * entity.speed + wave;

          // Determine horizontal direction
          const isMovingRight = dx >= 0;
          const targetRotation = isMovingRight
            ? Math.min(25, Math.max(-25, dy * 1.5 + wave * 8))
            : Math.min(25, Math.max(-25, -dy * 1.5 - wave * 8));

          return {
            ...entity,
            x: newX,
            y: newY,
            targetX: nextTargetX,
            targetY: nextTargetY,
            direction: isMovingRight ? "right" : "left",
            rotation: targetRotation,
          };
        })
      );

      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [enabled]);

  // Click or touch anywhere creates a burst of magical fairy dust
  const handlePageClick = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;

    const newSparks = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 4,
      y: y + (Math.random() - 0.5) * 4,
      color: i % 2 === 0 ? "#fef08a" : "#b8d5f2",
      size: Math.random() * 8 + 4,
    }));

    setClickSparks((prev) => [...prev.slice(-18), ...newSparks]);

    // Clean up after 1.2s
    setTimeout(() => {
      setClickSparks((prev) =>
        prev.filter((p) => !newSparks.some((ns) => ns.id === p.id))
      );
    }, 1200);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener("click", handlePageClick);
    return () => window.removeEventListener("click", handlePageClick);
  }, [enabled, handlePageClick]);

  // Interactivity: tap/hover on an entity makes it playfully flutter away
  const spookEntity = (id: string) => {
    setEntities((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          const jumpX = Math.max(8, Math.min(90, e.x + (Math.random() - 0.5) * 45));
          const jumpY = Math.max(8, Math.min(88, e.y - 20 - Math.random() * 15));
          return {
            ...e,
            targetX: jumpX,
            targetY: jumpY,
            speed: 0.04, // zoom away!
            rotation: e.direction === "right" ? -30 : 30,
          };
        }
        return e;
      })
    );
  };

  return (
    <>
      {/* Ambient Stardust & Flying Creatures Layer */}
      {enabled && (
        <div
          id="butterflies-and-fairies-layer"
          className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
          aria-hidden="true"
        >
          {/* Ambient Twinkling Stardust Dots */}
          {ambientDust.map((dust) => (
            <div
              key={dust.id}
              className="absolute pointer-events-none rounded-full animate-sparkle-twinkle"
              style={{
                left: `${dust.x}%`,
                top: `${dust.y}%`,
                width: `${dust.size}px`,
                height: `${dust.size}px`,
                backgroundColor: dust.color,
                boxShadow: `0 0 8px ${dust.color}, 0 0 16px ${dust.color}`,
                animationDuration: `${dust.duration}s`,
                animationDelay: `${dust.delay}s`,
              }}
            />
          ))}

          {/* User Click Fairy Dust Bursts */}
          {clickSparks.map((spark) => (
            <div
              key={spark.id}
              className="absolute pointer-events-none transition-all duration-1000 ease-out"
              style={{
                left: `${spark.x}%`,
                top: `${spark.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <svg
                width={spark.size * 2}
                height={spark.size * 2}
                viewBox="0 0 24 24"
                className="animate-spin"
                style={{
                  filter: `drop-shadow(0 0 6px ${spark.color})`,
                  animationDuration: "1.2s",
                }}
              >
                <path
                  d="M12 2 L13.5 9 L20 12 L13.5 15 L12 22 L10.5 15 L4 12 L10.5 9 Z"
                  fill={spark.color}
                />
              </svg>
            </div>
          ))}

          {/* Flying Butterflies and Fairies */}
          {entities.map((entity) => (
            <div
              key={entity.id}
              className="absolute pointer-events-auto cursor-pointer transition-transform duration-300 ease-out"
              style={{
                left: `${entity.x}%`,
                top: `${entity.y}%`,
                transform: `translate(-50%, -50%) rotate(${entity.rotation}deg)`,
                zIndex: entity.type === "fairy" ? 25 : 22,
              }}
              onMouseEnter={() => spookEntity(entity.id)}
              onClick={() => spookEntity(entity.id)}
              title={
                entity.type === "fairy"
                  ? `${entity.name || "Fairy"} • Click to watch fly!`
                  : "Garden Butterfly • Click to flutter away"
              }
            >
              {entity.type === "fairy" ? (
                <div className="relative group">
                  <Fairy
                    size={entity.size}
                    glowColor={entity.color}
                    wingColor={entity.secondaryColor || "#b8d5f2"}
                    dressColor="#ffffff"
                    direction={entity.direction}
                  />
                  {/* Subtle hover prompt */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-90 transition-opacity pointer-events-none whitespace-nowrap bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-sm border border-white/20">
                    ✨ {entity.name}
                  </div>
                </div>
              ) : (
                <div className="relative group">
                  <Butterfly
                    size={entity.size}
                    color={entity.color}
                    secondaryColor={entity.secondaryColor || "#476a8a"}
                    accentColor="#ffffff"
                    flappingSpeed={0.28}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tasteful Floating "Fairy Magic" Toggle Pill */}
      <div className="fixed bottom-4 left-4 z-40">
        <button
          id="toggle-fairy-magic"
          onClick={() => setEnabled(!enabled)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-300 shadow-md backdrop-blur-md border cursor-pointer ${
            enabled
              ? "bg-[#122334]/80 text-[#b8d5f2] border-white/20 hover:bg-[#122334] hover:border-white/40"
              : "bg-white/80 text-foreground/70 border-border hover:bg-white"
          }`}
          title={enabled ? "Hide butterflies & fairies" : "Show butterflies & fairies"}
        >
          <Sparkles
            className={`w-3.5 h-3.5 ${
              enabled ? "text-amber-300 animate-pulse" : "text-muted-foreground"
            }`}
          />
          <span className="hidden sm:inline">Fairy Magic:</span>
          <span>{enabled ? "On" : "Off"}</span>
          {enabled ? (
            <Eye className="w-3 h-3 ml-0.5 opacity-70" />
          ) : (
            <EyeOff className="w-3 h-3 ml-0.5 opacity-70" />
          )}
        </button>
      </div>
    </>
  );
};

export default ButterfliesAndFairies;
