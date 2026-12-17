import { Camera, Heart } from "lucide-react";

interface PolaroidFrameProps {
  src: string | null;
  caption: string;
  alt?: string;
  className?: string;
  aspectClass?: string;
  objectPositionClass?: string;
  onClick?: () => void;
}

const PolaroidFrame = ({
  src,
  caption,
  alt,
  className = "",
  aspectClass = "aspect-[3/4]",
  objectPositionClass = "object-center",
  onClick,
}: PolaroidFrameProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group block text-left bg-white p-2.5 pb-3 sm:p-3 sm:pb-3.5 rounded-[3px] shadow-elevated border border-border/50 transition-all duration-300 hover:scale-[1.03] hover:rotate-0 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
        onClick ? "cursor-pointer" : "cursor-default"
      } ${className}`}
    >
      <div className={`w-full ${aspectClass} overflow-hidden bg-secondary/40 relative`}>
        {src ? (
          <img
            src={src}
            alt={alt || caption}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-500 group-hover:scale-105`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#e6eef6] via-[#d7e5f2] to-[#c4d8eb] text-primary/70">
            <div className="w-11 h-11 rounded-full bg-white/80 flex items-center justify-center mb-2.5 shadow-soft">
              <Camera className="w-5 h-5 text-primary/75" />
            </div>
            <span className="font-serif text-xs sm:text-sm font-medium text-primary/85 leading-snug">
              Prenup Photo
            </span>
            <span className="text-[10px] text-primary/60 mt-1 flex items-center gap-1">
              <Heart className="w-2.5 h-2.5 fill-current" />
              Ready to upload
            </span>
          </div>
        )}
      </div>

      <p className="font-script text-lg sm:text-xl text-primary/85 text-center pt-2.5 pb-0.5 leading-tight tracking-wide">
        {caption}
      </p>
    </button>
  );
};

export default PolaroidFrame;
