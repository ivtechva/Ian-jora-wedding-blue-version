import { Calendar, Clock } from "lucide-react";
import ijMonogram from "@/assets/ij-monogram.png";
import { GOOGLE_CALENDAR_URL } from "@/lib/calendar";

const WeddingDetails = () => {
  const details = [
    {
      icon: Calendar,
      title: "Wedding Date",
      content: "February 6, 2027",
      subtitle: "Saturday",
    },
    {
      icon: Clock,
      title: "Wedding Time",
      content: "1:30 PM",
      subtitle: "Please arrive by 1:00 PM",
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-section-cream overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/Invitations_458847b9.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_60%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 44%, rgba(247, 250, 253, 0.92) 0%, rgba(244, 247, 251, 0.68) 46%, rgba(235, 242, 249, 0.42) 100%)",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
          Wedding Details
        </h2>
        <img 
          src={ijMonogram} 
          alt="Ian & Joradyl Wedding Monogram" 
          referrerPolicy="no-referrer"
          className="w-64 sm:w-72 mx-auto mb-10 mix-blend-multiply"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {details.map((detail) => (
            <div
              key={detail.title}
              className="card-garden rounded-2xl p-8 transition-transform hover:-translate-y-1 duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-sage-light/50 rounded-full flex items-center justify-center">
                <detail.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-muted-foreground mb-2">
                {detail.title}
              </h3>
              <p className="font-serif text-3xl text-foreground font-semibold mb-1">
                {detail.content}
              </p>
              <p className="text-muted-foreground">{detail.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Add to Google Calendar"
            className="inline-flex items-center gap-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-8 py-3 rounded-full transition-all duration-300 hover:shadow-elevated tracking-wide uppercase text-xs sm:text-sm cursor-pointer shadow-md hover:scale-105 active:scale-95"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Add to Google Calendar</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default WeddingDetails;
