import { useEffect, useState, useRef } from "react";
import heroImage from "@/assets/hero-garden.jpg";
import floralDivider from "@/assets/floral-divider.png";
import { Camera, RotateCcw, UploadCloud, SlidersHorizontal, ArrowUpDown, Eye } from "lucide-react";

const WEDDING_DATE = new Date("2027-02-06T13:30:00");

const Butterfly = ({
  className,
  size = 28,
  color = "#a8c5e2",
  secondaryColor = "#7198bf",
}: {
  className?: string;
  size?: number;
  color?: string;
  secondaryColor?: string;
}) => (
  <div className={`pointer-events-none select-none ${className}`}>
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className="drop-shadow-md overflow-visible">
      {/* Left Wing */}
      <g className="animate-wing-left">
        <path
          d="M20 20 C14 8, 4 10, 4 20 C4 26, 12 28, 20 23 Z"
          fill={color}
          fillOpacity="0.9"
        />
        <path
          d="M20 22 C13 22, 6 27, 8 33 C11 37, 18 31, 20 24 Z"
          fill={secondaryColor}
          fillOpacity="0.8"
        />
      </g>
      {/* Right Wing */}
      <g className="animate-wing-right">
        <path
          d="M20 20 C26 8, 36 10, 36 20 C36 26, 28 28, 20 23 Z"
          fill={color}
          fillOpacity="0.9"
        />
        <path
          d="M20 22 C27 22, 34 27, 32 33 C29 37, 22 31, 20 24 Z"
          fill={secondaryColor}
          fillOpacity="0.8"
        />
      </g>
      {/* Body */}
      <line x1="20" y1="14" x2="20" y2="28" stroke="#2c4258" strokeWidth="1.5" strokeLinecap="round" />
      {/* Antennae */}
      <path d="M19.5 14 Q17 10 14 9" stroke="#2c4258" strokeWidth="0.8" strokeLinecap="round" fill="none" />
      <path d="M20.5 14 Q23 10 26 9" stroke="#2c4258" strokeWidth="0.8" strokeLinecap="round" fill="none" />
    </svg>
  </div>
);

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      try {
        return localStorage.getItem("ian_joradyl_hero_photo");
      } catch (e) {
        console.warn("Could not load stored photo", e);
      }
    }
    return null;
  });

  const [photoPosY, setPhotoPosY] = useState<number>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("ian_joradyl_photo_pos_y");
        if (saved) return Number(saved);
      } catch (e) {
        console.warn(e);
      }
    }
    return 54; // 54% precisely aligns Ian & Joradyl's faces in center view!
  });

  const [textLayout, setTextLayout] = useState<"bottom" | "center">(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("ian_joradyl_text_layout");
        if (saved === "bottom" || saved === "center") return saved;
      } catch (e) {
        console.warn(e);
      }
    }
    return "bottom"; // "bottom" preserves unobstructed visibility of their faces!
  });

  const [showAdjustPanel, setShowAdjustPanel] = useState(false);

  const updatePhotoPosY = (val: number) => {
    setPhotoPosY(val);
    try {
      localStorage.setItem("ian_joradyl_photo_pos_y", String(val));
    } catch (e) {
      console.warn(e);
    }
  };

  const updateTextLayout = (val: "bottom" | "center") => {
    setTextLayout(val);
    try {
      localStorage.setItem("ian_joradyl_text_layout", val);
    } catch (e) {
      console.warn(e);
    }
  };

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleProcessFile = (file: File) => {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl) return;

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_DIM = 1920;
        let { width, height } = img;

        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", 0.88);
          setCustomPhoto(compressed);
          try {
            localStorage.setItem("ian_joradyl_hero_photo", compressed);
          } catch (err) {
            console.warn("Storage quota exceeded, keeping in active session", err);
          }
        } else {
          setCustomPhoto(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleProcessFile(file);
    }
  };

  const handleResetPhoto = () => {
    setCustomPhoto(null);
    try {
      localStorage.removeItem("ian_joradyl_hero_photo");
    } catch (e) {
      console.warn("Could not remove stored photo", e);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleProcessFile(file);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = WEDDING_DATE.getTime() - now;
 
       if (distance > 0) {
         setTimeLeft({
           days: Math.floor(distance / (1000 * 60 * 60 * 24)),
           hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
           minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
           seconds: Math.floor((distance % (1000 * 60)) / 1000),
         });
       }
     }, 1000);
 
     return () => clearInterval(timer);
   }, []);
 
    return (
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Hidden file input for photo upload */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Floating Controls to Set / Change Couple Photo */}
        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-30 flex flex-wrap items-center justify-end gap-2">
          {customPhoto && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowAdjustPanel(!showAdjustPanel)}
                className="bg-[#1e3448]/90 hover:bg-[#2c4b68] backdrop-blur-md text-white border border-[#b8d5f2]/50 hover:border-[#b8d5f2] text-xs md:text-sm px-3.5 py-2 rounded-full flex items-center gap-1.5 transition-all shadow-lg font-sans tracking-wide cursor-pointer"
                title="Adjust photo framing and position"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#b8d5f2]" />
                <span className="font-medium">Adjust Framing</span>
              </button>

              {/* Popover Adjust Framing Panel */}
              {showAdjustPanel && (
                <div className="absolute right-0 mt-2 w-72 bg-[#142636]/95 backdrop-blur-xl border border-[#b8d5f2]/40 rounded-xl p-4 shadow-2xl z-50 text-white animate-fade-in-up">
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/15">
                    <span className="text-xs font-semibold tracking-wider uppercase text-[#b8d5f2] flex items-center gap-1">
                      <ArrowUpDown className="w-3.5 h-3.5" /> Face & Photo Position
                    </span>
                    <span className="text-xs font-mono text-white/70">{photoPosY}%</span>
                  </div>

                  {/* Vertical Position Slider */}
                  <div className="mb-4">
                    <div className="flex justify-between text-[11px] text-white/70 mb-1">
                      <span>Top Arch</span>
                      <span>Faces</span>
                      <span>Full View</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="80"
                      value={photoPosY}
                      onChange={(e) => updatePhotoPosY(Number(e.target.value))}
                      className="w-full accent-[#7198bf] cursor-pointer"
                    />
                  </div>

                  {/* Quick Preset Buttons */}
                  <div className="grid grid-cols-3 gap-1.5 mb-4">
                    <button
                      type="button"
                      onClick={() => updatePhotoPosY(52)}
                      className={`text-[11px] py-1.5 px-1 rounded font-sans transition-colors cursor-pointer text-center ${
                        photoPosY === 52 ? "bg-[#7198bf] text-white font-medium" : "bg-white/10 hover:bg-white/20 text-white/80"
                      }`}
                    >
                      Faces Centered
                    </button>
                    <button
                      type="button"
                      onClick={() => updatePhotoPosY(35)}
                      className={`text-[11px] py-1.5 px-1 rounded font-sans transition-colors cursor-pointer text-center ${
                        photoPosY === 35 ? "bg-[#7198bf] text-white font-medium" : "bg-white/10 hover:bg-white/20 text-white/80"
                      }`}
                    >
                      Top Arch
                    </button>
                    <button
                      type="button"
                      onClick={() => updatePhotoPosY(65)}
                      className={`text-[11px] py-1.5 px-1 rounded font-sans transition-colors cursor-pointer text-center ${
                        photoPosY === 65 ? "bg-[#7198bf] text-white font-medium" : "bg-white/10 hover:bg-white/20 text-white/80"
                      }`}
                    >
                      Full Stance
                    </button>
                  </div>

                  {/* Layout toggle */}
                  <div className="pt-2 border-t border-white/15">
                    <p className="text-[11px] text-white/70 mb-1.5">Wedding Text Layout:</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateTextLayout("bottom")}
                        className={`text-[11px] py-1.5 px-2 rounded font-sans transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                          textLayout === "bottom" ? "bg-[#7198bf] text-white font-medium" : "bg-white/10 hover:bg-white/20 text-white/80"
                        }`}
                      >
                        <Eye className="w-3 h-3" /> Uncover Faces
                      </button>
                      <button
                        type="button"
                        onClick={() => updateTextLayout("center")}
                        className={`text-[11px] py-1.5 px-2 rounded font-sans transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                          textLayout === "center" ? "bg-[#7198bf] text-white font-medium" : "bg-white/10 hover:bg-white/20 text-white/80"
                        }`}
                      >
                        Center Text
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="bg-[#1e3448]/90 hover:bg-[#2c4b68] backdrop-blur-md text-white border border-[#b8d5f2]/50 hover:border-[#b8d5f2] text-xs md:text-sm px-4 py-2 rounded-full flex items-center gap-2 transition-all shadow-lg font-sans tracking-wide cursor-pointer hover:scale-105"
            title="Upload or change couple hero photo"
          >
            <Camera className="w-4 h-4 text-[#b8d5f2]" />
            <span className="font-medium">{customPhoto ? "Change Photo" : "Upload Couple Photo"}</span>
          </button>
          {customPhoto && (
            <button
              type="button"
              onClick={handleResetPhoto}
              className="bg-black/60 hover:bg-black/80 backdrop-blur-md text-white/90 hover:text-white border border-white/25 text-xs px-3 py-2 rounded-full flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              title="Reset to original floral backdrop"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="text-xs">Reset</span>
            </button>
          )}
        </div>

        {/* Drag & Drop Indicator Overlay */}
        {isDragging && (
          <div className="absolute inset-0 z-40 bg-[#1e3448]/90 backdrop-blur-sm flex flex-col items-center justify-center border-4 border-dashed border-[#b8d5f2] pointer-events-none animate-pulse">
            <UploadCloud className="w-16 h-16 text-[#b8d5f2] mb-3" />
            <p className="text-white text-xl font-serif">Drop your couple photo here</p>
            <p className="text-white/75 text-sm mt-1 font-sans">It will immediately become your wedding hero photo</p>
          </div>
        )}

        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={customPhoto || heroImage}
            alt="Ian and Joradyl wedding backdrop"
            style={{
              objectPosition: customPhoto ? `50% ${photoPosY}%` : "center center",
            }}
            className="w-full h-full object-cover transition-[object-position] duration-300 ease-out"
          />

          {/* Contrast & Vignette Scrims */}
          {customPhoto ? (
            <>
              {/* Ultra subtle gradient at the very bottom so the card floats cleanly without dimming the real photo */}
              <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </>
          ) : (
            <>
              {/* Dusty blue & sage green ambient tint for default illustration */}
              <div className="absolute inset-0 bg-[#1e3448]/20 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-b from-forest/35 via-transparent to-forest/45" />

              {/* Corner dusty blue shading */}
              <div
                className="absolute top-0 left-0 w-[55%] h-[55%] pointer-events-none z-[1]"
                style={{
                  background: "radial-gradient(circle at top left, hsla(212, 45%, 20%, 0.72), transparent 65%)",
                }}
              />
              <div
                className="absolute top-0 right-0 w-[55%] h-[55%] pointer-events-none z-[1]"
                style={{
                  background: "radial-gradient(circle at top right, hsla(212, 45%, 20%, 0.72), transparent 65%)",
                }}
              />
              <div
                className="absolute bottom-0 left-0 w-[55%] h-[55%] pointer-events-none z-[1]"
                style={{
                  background: "radial-gradient(circle at bottom left, hsla(212, 45%, 20%, 0.72), transparent 65%)",
                }}
              />
              <div
                className="absolute bottom-0 right-0 w-[55%] h-[55%] pointer-events-none z-[1]"
                style={{
                  background: "radial-gradient(circle at bottom right, hsla(212, 45%, 20%, 0.72), transparent 65%)",
                }}
              />
            </>
          )}
        </div>

        {/* Delicate Fluttering Butterflies (Only on original illustrated backdrop) */}
        {!customPhoto && (
          <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
            {/* Top Left Arch Butterfly */}
            <div className="absolute top-[10%] left-[8%] md:left-[16%] animate-butterfly-1">
              <Butterfly size={30} color="#b8d5f2" secondaryColor="#6791b8" />
            </div>
            {/* Top Right Arch Butterfly */}
            <div className="absolute top-[12%] right-[10%] md:right-[18%] animate-butterfly-2">
              <Butterfly size={26} color="#9ec2e6" secondaryColor="#537b9f" />
            </div>
            {/* Upper Center Flutter */}
            <div className="absolute top-[6%] left-[52%] animate-butterfly-1 opacity-90">
              <Butterfly size={20} color="#f4e7c5" secondaryColor="#d8c18c" />
            </div>
          </div>
        )}
  
        {/* Content Layout */}
        {customPhoto && textLayout === "bottom" ? (
          /* Bottom Card Layout: Fully Uncovers Ian & Joradyl's faces and floral arch */
          <div className="relative z-10 w-full min-h-screen flex flex-col justify-end items-center pb-8 pt-24 px-4 pointer-events-none">
            <div className="pointer-events-auto text-center px-6 py-6 md:px-10 md:py-8 bg-[#122334]/85 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl animate-fade-in-up max-w-3xl w-full mx-4">
              <p className="text-[#b8d5f2] font-serif text-xs md:text-sm tracking-[0.3em] uppercase mb-2">
                Together with their families
              </p>
              
              <h1 className="font-script text-5xl md:text-7xl text-warm-white mb-2 drop-shadow-md">
                Ian & Joradyl
              </h1>
              
              <p className="text-warm-white/90 font-serif text-base md:text-lg tracking-wide mb-3">
                are getting married • February 6, 2027 • Saturday • 1:30 PM
              </p>

              {/* Compact Countdown */}
              <div className="flex justify-center gap-2.5 md:gap-5 mb-5">
                {[
                  { value: timeLeft.days, label: "Days" },
                  { value: timeLeft.hours, label: "Hours" },
                  { value: timeLeft.minutes, label: "Mins" },
                  { value: timeLeft.seconds, label: "Secs" },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="bg-white/15 backdrop-blur-sm rounded-lg py-1.5 px-3 md:py-2 md:px-4 min-w-[50px] md:min-w-[65px] border border-white/25">
                      <span className="font-serif text-xl md:text-2xl text-warm-white font-semibold">
                        {item.value.toString().padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-white/70 text-[10px] md:text-xs mt-1 font-sans tracking-wider uppercase">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-3">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-7 py-2.5 rounded-full transition-all duration-300 hover:shadow-elevated tracking-wide uppercase text-xs cursor-pointer">
                  Save the Date
                </button>
                <button 
                  type="button"
                  onClick={() => updateTextLayout("center")}
                  className="bg-white/10 hover:bg-white/20 text-white/80 font-sans text-xs px-4 py-2 rounded-full border border-white/20 transition-all cursor-pointer"
                  title="Switch to center text layout"
                >
                  Center Layout
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Classic Center Layout */
          <div className="relative z-10 text-center px-6 py-10 md:px-12 md:py-14 animate-fade-in-up max-w-3xl mx-4">
            <p className="text-warm-white/90 font-serif text-lg md:text-xl tracking-[0.3em] uppercase mb-4">
              Together with their families
            </p>
            
            <h1 className="font-script text-6xl md:text-8xl lg:text-9xl text-warm-white mb-4 drop-shadow-lg">
              Ian & Joradyl
            </h1>
            
            <p className="text-warm-white/90 font-serif text-xl md:text-2xl tracking-wide mb-2">
              are getting married
            </p>

            <div className="my-8">
              <img 
                src={floralDivider} 
                alt="Floral divider" 
                className="w-48 md:w-64 mx-auto opacity-80"
              />
            </div>

            <p className="text-warm-white font-serif text-2xl md:text-3xl tracking-wide mb-8">
              February 6, 2027 • Saturday • 1:30 PM
            </p>

            {/* Countdown */}
            <div className="flex justify-center gap-4 md:gap-8 mb-10">
              {[
                { value: timeLeft.days, label: "Days" },
                { value: timeLeft.hours, label: "Hours" },
                { value: timeLeft.minutes, label: "Minutes" },
                { value: timeLeft.seconds, label: "Seconds" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="bg-warm-white/20 backdrop-blur-sm rounded-lg p-3 md:p-4 min-w-[60px] md:min-w-[80px] border border-warm-white/30">
                    <span className="font-serif text-2xl md:text-4xl text-warm-white font-semibold">
                      {item.value.toString().padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-warm-white/80 text-xs md:text-sm mt-2 font-sans tracking-wider uppercase">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-3">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-8 py-3 rounded-full transition-all duration-300 hover:shadow-elevated tracking-wide uppercase text-sm cursor-pointer">
                Save the Date
              </button>
              {customPhoto && (
                <button
                  type="button"
                  onClick={() => updateTextLayout("bottom")}
                  className="bg-black/40 hover:bg-black/60 text-white/80 font-sans text-xs px-4 py-2.5 rounded-full border border-white/20 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-[#b8d5f2]" />
                  <span>Uncover Faces</span>
                </button>
              )}
            </div>
          </div>
        )}
 
       {/* Scroll indicator */}
       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-gentle-float">
         <div className="w-6 h-10 border-2 border-warm-white/50 rounded-full flex justify-center pt-2">
           <div className="w-1.5 h-3 bg-warm-white/70 rounded-full" />
         </div>
       </div>
     </section>
   );
 };
 
 export default HeroSection;