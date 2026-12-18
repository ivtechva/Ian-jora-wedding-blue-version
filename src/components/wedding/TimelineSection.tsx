import floralDivider from "@/assets/floral-divider.png";
import PolaroidFrame from "@/components/wedding/PolaroidFrame";
import { PRENUP_PHOTOS } from "@/lib/prenupPhotos";

interface TimelineSectionProps {
  onOpenGallery?: (index: number) => void;
}

const TimelineSection = ({ onOpenGallery }: TimelineSectionProps) => {
  const events = [
    {
      time: "1:00 PM",
      title: "Guest Arrival",
      description: "Please arrive at the church to find your seats",
    },
    {
      time: "1:30 PM",
      title: "Ceremony Begins",
      description: "The wedding ceremony will start promptly",
    },
    {
      time: "3:00 PM",
      title: "Reception Begins",
      description: "Join us at Flor's Garden",
    },
    {
      time: "5:00 PM",
      title: "Dinner & Celebration",
      description: "Feast, dance, and celebrate with us",
    },
  ];

  const photo1 = PRENUP_PHOTOS[0];
  const photo2 = PRENUP_PHOTOS[1];

  return (
    <section className="relative py-20 px-4 bg-section-sage overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/48c36ba9-f1c8-437d-b6cf-aa2f242ef274_df66859f.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#dde7f2]/62 via-[#dce6f2]/52 to-[#dde7f2]/65" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
            Wedding Timeline
          </h2>
          <img
            src={floralDivider}
            alt="Decorative divider"
            className="w-40 mx-auto opacity-70"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Overlapping Tilted Polaroids */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start justify-center py-2">
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] mx-auto">
              <div className="w-52 sm:w-56 -rotate-3 transition-transform duration-300 hover:z-20 relative z-0">
                <PolaroidFrame
                  src={photo1.src}
                  caption={photo1.caption}
                  objectPositionClass={photo1.objectPositionClass}
                  onClick={() => onOpenGallery?.(0)}
                />
              </div>

              <div className="w-52 sm:w-56 rotate-2 -mt-12 sm:-mt-16 ml-auto mr-0 sm:mr-2 relative z-10 transition-transform duration-300">
                <PolaroidFrame
                  src={photo2.src}
                  caption={photo2.caption}
                  objectPositionClass={photo2.objectPositionClass}
                  onClick={() => onOpenGallery?.(1)}
                />
              </div>
            </div>
          </div>

          {/* Right: Vertical Timeline Stack */}
          <div className="lg:col-span-7 relative">
            {/* Vertical line */}
            <div className="absolute left-3.5 top-4 bottom-4 w-0.5 bg-sage-light" />

            <div className="space-y-5">
              {events.map((event, index) => (
                <div key={index} className="relative flex items-center pl-10">
                  {/* Timeline dot */}
                  <div className="absolute left-2 w-3.5 h-3.5 bg-gold rounded-full border-[3px] border-warm-white shadow-soft z-10" />

                  {/* Content card */}
                  <div className="w-full card-garden rounded-2xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-0.5">
                    <span className="inline-block bg-primary/10 text-primary px-3 py-0.5 rounded-full text-xs font-sans font-semibold mb-2">
                      {event.time}
                    </span>
                    <h3 className="font-serif text-xl text-foreground font-medium mb-1">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;