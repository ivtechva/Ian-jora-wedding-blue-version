import { useEffect } from "react";
import { ChevronLeft, ChevronRight, Camera, Heart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PRENUP_PHOTOS } from "@/lib/prenupPhotos";

interface PrenupGalleryModalProps {
  openIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

const PrenupGalleryModal = ({
  openIndex,
  onChangeIndex,
}: PrenupGalleryModalProps) => {
  const isOpen = openIndex !== null;
  const activeIndex = openIndex ?? 0;
  const currentPhoto = PRENUP_PHOTOS[activeIndex] ?? PRENUP_PHOTOS[0];

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + PRENUP_PHOTOS.length) % PRENUP_PHOTOS.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % PRENUP_PHOTOS.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + PRENUP_PHOTOS.length) % PRENUP_PHOTOS.length);
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % PRENUP_PHOTOS.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, onChangeIndex]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onChangeIndex(null)}>
      <DialogContent className="max-w-3xl bg-[#f9fafb] text-foreground border border-border shadow-elevated rounded-2xl p-4 sm:p-6">
        <DialogHeader className="text-left">
          <DialogTitle className="font-script text-3xl text-primary">
            {currentPhoto.caption}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground font-sans">
            Ian &amp; Joradyl Prenup Gallery • Photo {activeIndex + 1} of {PRENUP_PHOTOS.length}
          </DialogDescription>
        </DialogHeader>

        {/* Main Photo Viewport */}
        <div className="relative rounded-xl overflow-hidden bg-secondary/30 border border-border aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center">
          {currentPhoto.src ? (
            <img
              src={currentPhoto.src}
              alt={currentPhoto.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain bg-[#122334]/5"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#e6eef6] via-[#d7e5f2] to-[#c4d8eb]">
              <div className="w-16 h-16 rounded-full bg-white/85 flex items-center justify-center mb-4 shadow-soft">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <p className="font-script text-3xl text-primary mb-1">
                {currentPhoto.caption}
              </p>
              <p className="font-serif text-base text-muted-foreground flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-primary fill-current" />
                <span>{currentPhoto.subtitle} — Ready for your uploaded photo</span>
              </p>
            </div>
          )}

          {/* Previous / Next Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-foreground shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-foreground shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="grid grid-cols-5 gap-2 pt-1">
          {PRENUP_PHOTOS.map((photo, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onChangeIndex(index)}
                className={`rounded-lg overflow-hidden border-2 transition-all aspect-[4/3] cursor-pointer ${
                  isActive
                    ? "border-primary ring-2 ring-primary/30 scale-[1.02]"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
                title={photo.caption}
              >
                {photo.src ? (
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      photo.objectPositionClass ?? "object-center"
                    }`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#e6eef6] to-[#c4d8eb] flex items-center justify-center text-[10px] font-serif font-semibold text-primary">
                    #{index + 1}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PrenupGalleryModal;
