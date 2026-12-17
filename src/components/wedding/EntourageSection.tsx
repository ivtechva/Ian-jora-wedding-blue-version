import { Camera, Maximize2 } from "lucide-react";
import floralDivider from "@/assets/floral-divider.png";
import { PRENUP_PHOTOS } from "@/lib/prenupPhotos";

interface EntourageSectionProps {
  onOpenGallery?: (index: number) => void;
}

const EntourageSection = ({ onOpenGallery }: EntourageSectionProps) => {
  const acaciaPhoto = PRENUP_PHOTOS[2];
    const entourage = {
      "Principal Sponsors": [
        "Roque L. Maravillas & Maria Alma A. Maravillas",
        "Rommel L. Cruz & Norena P. Cruz",
      ],
      "Candle Sponsors": ["Mr. & Mrs. Mendoza", "Mr. & Mrs. Torres"],
      "Cord Sponsors": ["Mr. & Mrs. Bautista", "Mr. & Mrs. Rivera"],
      "Veil Sponsors": ["Mr. & Mrs. Aquino", "Mr. & Mrs. Fernandez"],
      "Groomsmen": [
        "Best Man: Rajae Dwight M. Del Rosario",
        "Ernest John G. Ilustre",
        "Cendrik T. Roque",
        "Allen G. Santos",
        "Aries A. Flores",
        "Erwin F. Cavite",
      ],
      "Bridesmaids": [
        "Maid of Honor: Francezka Evar A. Maravillas",
        "Fabrienne L. Candia",
        "Aren Mae L. Candia",
        "April Doroquest",
        "Sheena Mae T. Gracilla",
        "Trisha Ann A. Sacdalan",
      ],
      "Flower Girl": ["Friane Paula C. Mendoza"],
      "Ring Bearer": ["Finch Raven C. Suela"],
      "Aras Bearer": ["Reign Francia C. Suela & Moth Ezykiel C. Malahay"],
      "Bible Bearer": ["Ivan V. Avena"],
    };
 
  return (
    <section className="py-20 px-4 bg-section-cream">
      <div className="max-w-6xl mx-auto">
        {/* Wide Landscape Prenup Photo Banner */}
        <div className="max-w-4xl mx-auto mb-20">
          <button
            type="button"
            onClick={() => onOpenGallery?.(2)}
            className="group relative w-full rounded-2xl overflow-hidden shadow-elevated aspect-[16/7] sm:aspect-[21/9] block text-left cursor-pointer border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {acaciaPhoto.src ? (
              <img
                src={acaciaPhoto.src}
                alt={acaciaPhoto.caption}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  acaciaPhoto.objectPositionClass ?? "object-center"
                } transition-transform duration-700 group-hover:scale-105`}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#dce8f5] via-[#cadcf0] to-[#b2cce6] text-primary">
                <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center mb-2.5 shadow-soft">
                  <Camera className="w-6 h-6 text-primary/80" />
                </div>
                <span className="font-serif text-lg sm:text-xl font-medium text-primary/90">
                  {acaciaPhoto.caption}
                </span>
                <span className="text-xs text-primary/70 mt-1">
                  Wide Prenup Photo • Ready to upload
                </span>
              </div>
            )}

            {/* Bottom-right label badge */}
            <div className="absolute bottom-3 right-3 bg-[#122334]/75 backdrop-blur-sm text-white text-xs font-sans px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md group-hover:bg-[#122334]/90 transition-colors">
              <Maximize2 className="w-3 h-3" />
              <span>{acaciaPhoto.caption}</span>
            </div>
          </button>
        </div>

        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
            Our Entourage
          </h2>
           <img 
             src={floralDivider} 
             alt="Decorative divider" 
             className="w-40 mx-auto mb-4 opacity-70"
           />
           <p className="text-muted-foreground font-serif text-lg">
             The special people who will witness and bless our union
           </p>
         </div>
 
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {Object.entries(entourage).map(([role, members]) => (
             <div
               key={role}
               className="card-garden rounded-2xl p-6 text-center"
             >
               <h3 className="font-serif text-lg text-primary mb-4 pb-2 border-b border-sage-light">
                 {role}
               </h3>
               <ul className="space-y-2">
                 {members.map((member, index) => (
                   <li key={index} className="text-foreground font-sans">
                     {member}
                   </li>
                 ))}
               </ul>
             </div>
           ))}
         </div>
       </div>
     </section>
   );
 };
 
 export default EntourageSection;