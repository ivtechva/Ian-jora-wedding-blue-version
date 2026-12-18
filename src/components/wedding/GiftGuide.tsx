import { Gift, Heart } from "lucide-react";
import floralDivider from "@/assets/floral-divider.png";
import instapayQr from "@/assets/instapay-qr.png";
import PolaroidFrame from "@/components/wedding/PolaroidFrame";
import { PRENUP_PHOTOS } from "@/lib/prenupPhotos";

interface GiftGuideProps {
  onOpenGallery?: (index: number) => void;
}

const GiftGuide = ({ onOpenGallery }: GiftGuideProps) => {
  const togetherPhoto = PRENUP_PHOTOS[3];

  return (
    <section className="relative py-20 px-4 bg-[#122334] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/4_fd309cc0.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_26%]"
        />
        <div className="absolute inset-0 bg-[#0f1d2e]/56" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-script text-5xl md:text-6xl text-white mb-4 drop-shadow-sm">
          Gift Guide
        </h2>
        <img
          src={floralDivider}
          alt="Decorative divider"
          className="w-40 mx-auto mb-12 opacity-80 brightness-0 invert"
        />

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-6">
          <div className="w-full max-w-md card-garden rounded-2xl p-8 md:p-10 text-center">
            <div className="w-16 h-16 mx-auto mb-5 bg-sage-light/50 rounded-full flex items-center justify-center">
              <Gift className="w-8 h-8 text-primary" />
            </div>

            <p className="text-foreground font-serif text-lg sm:text-xl mb-4 leading-relaxed">
              Your presence at our wedding is the greatest gift of all.
            </p>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              However, if you wish to honor us with a gift, we would be grateful for
              a monetary contribution to help us build our new life together. Your
              generosity will go towards our future home and the adventures that await us.
            </p>

            {/* InstaPay QR Code */}
            <div className="mb-6">
              <div className="bg-white p-3.5 rounded-xl inline-block shadow-soft border border-border/60">
                <img
                  src={instapayQr}
                  alt="InstaPay QR Code for Wedding Gift"
                  className="w-36 h-36 sm:w-40 sm:h-40 object-contain"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2.5 font-sans">
                Scan via InstaPay (Banks &amp; E-Wallets)
              </p>
            </div>

            <div className="bg-sage-light/30 rounded-xl p-4 mb-5">
              <p className="text-muted-foreground text-xs sm:text-sm italic leading-relaxed">
                &ldquo;A loving heart is the truest wisdom, and your presence fills
                our hearts with immeasurable joy.&rdquo;
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-primary text-sm">
              <Heart className="w-4 h-4 fill-current" />
              <span className="font-serif">With heartfelt gratitude</span>
              <Heart className="w-4 h-4 fill-current" />
            </div>
          </div>

          {/* Right Polaroid ("Together Forever") */}
          <div className="w-48 sm:w-52 rotate-3 shrink-0 md:-ml-2 z-10">
            <PolaroidFrame
              src={togetherPhoto.src}
              caption={togetherPhoto.caption}
              objectPositionClass={togetherPhoto.objectPositionClass}
              onClick={() => onOpenGallery?.(3)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftGuide;