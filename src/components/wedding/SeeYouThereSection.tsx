import { Images } from "lucide-react";
import { PRENUP_PHOTOS } from "@/lib/prenupPhotos";

interface SeeYouThereSectionProps {
  onOpenGallery: (index: number) => void;
}

const SeeYouThereSection = ({ onOpenGallery }: SeeYouThereSectionProps) => {
  const bannerPhoto = PRENUP_PHOTOS[4];

  return (
    <section className="py-16 px-4 bg-section-cream">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-elevated min-h-[300px] sm:min-h-[360px] md:min-h-[410px] flex items-center">
          {/* Background Image or Blue Gradient Placeholder */}
          {bannerPhoto.src ? (
            <img
              src={bannerPhoto.src}
              alt="Ian and Joradyl prenup portrait"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover ${
                bannerPhoto.objectPositionClass ?? "object-center"
              }`}
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(120deg, #1b3248 0%, #315373 50%, #5a81a6 100%)",
              }}
            />
          )}

          {/* Left-side gradient scrim for crisp readable text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#122334]/85 via-[#122334]/55 to-transparent" />

          {/* Left Content */}
          <div className="relative z-10 p-8 sm:p-12 md:p-16 max-w-lg text-left">
            <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-white/85 font-sans mb-2">
              February 6, 2027
            </p>
            <h2 className="font-script text-5xl sm:text-6xl text-white mb-3 leading-tight drop-shadow-sm">
              See you there!
            </h2>
            <p className="font-serif text-base sm:text-lg text-white/90 leading-relaxed mb-7">
              We cannot wait to share this magical garden celebration with
              everyone we love.
            </p>
            <button
              type="button"
              onClick={() => onOpenGallery(0)}
              className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-[#122334] font-sans font-medium text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Images className="w-4 h-4 text-primary" />
              <span>View Prenup Photos ({PRENUP_PHOTOS.length})</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeeYouThereSection;
