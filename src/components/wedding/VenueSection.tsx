import { useState } from "react";
import { MapPin, X, ZoomIn } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogClose,
} from "@/components/ui/dialog";
import churchImage from "@/assets/church.jpg";
import venueImage from "@/assets/venue.jpg";
import img1 from "@/assets/flors-gallery/flors-1.jpg";
import img2 from "@/assets/flors-gallery/flors-2.jpg";
import img3 from "@/assets/flors-gallery/flors-3.jpg";
import img4 from "@/assets/flors-gallery/flors-4.jpg";
import img5 from "@/assets/flors-gallery/flors-5.jpg";
import img6 from "@/assets/flors-gallery/flors-6.jpg";
import imgEntrance from "@/assets/flors-gallery/flors-entrance.png";

const venues = [
  {
    type: "Ceremony",
    name: "Transfiguration of Christ Parish Church",
    location: "M.L. Quezon Street Extension, Brgy. San Roque, Antipolo City",
    description: "A beautiful sacred space where we will exchange our vows before God and our loved ones.",
    image: churchImage,
    mapUrl: "https://maps.app.goo.gl/ZFjaGYNU8EGMYcfQ6",
  },
  {
    type: "Reception",
    name: "Flor's Garden",
    location: "Sitio Tanza 2, Brgy. San Jose, Antipolo City",
    description: "An enchanting garden setting where we'll celebrate our union with family and friends.",
    image: venueImage,
    mapUrl: "https://maps.app.goo.gl/WC53NqumGTBmFxEU7",
  },
];

const photos = [
  { src: imgEntrance, alt: "Flor's Garden entrance signage" },
  { src: img5, alt: "Garden ceremony aisle with white florals" },
  { src: img3, alt: "Ceremony backdrop with floral arch" },
  { src: img2, alt: "Infinity pool overlooking the mountains" },
  { src: img4, alt: "Flor's Garden villa exterior" },
  { src: img6, alt: "Main house at Flor's Garden" },
  { src: img1, alt: "Spacious lounge area with high ceilings" },
];

const VenueSection = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section className="relative py-20 px-4 bg-[#122334] overflow-hidden" id="venues">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/4_fd309cc0.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_35%]"
        />
        <div className="absolute inset-0 bg-[#0f1d2e]/56" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-white mb-4 drop-shadow-sm">
            Ceremony &amp; Reception
          </h2>
          <p className="text-white/85 font-serif text-lg max-w-2xl mx-auto">
            Join us as we celebrate our love in these beautiful venues
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {venues.map((venue) => (
            <div
              key={venue.type}
              className="card-garden rounded-2xl overflow-hidden transition-all hover:shadow-elevated duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                {venue.type === "Reception" ? (
                  <Carousel opts={{ align: "start", loop: true }} className="w-full h-full">
                    <CarouselContent className="h-64 ml-0">
                      {photos.map((photo, i) => (
                        <CarouselItem key={i} className="pl-0 h-64">
                          <button
                            type="button"
                            onClick={() => setSelectedImage(photo)}
                            className="group block w-full h-full overflow-hidden"
                          >
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              loading="lazy"
                              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </button>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2" />
                    <CarouselNext className="right-2" />
                  </Carousel>
                ) : (
                <div
                  className="absolute inset-0 cursor-pointer group"
                  onClick={() => setSelectedImage({ src: venue.image, alt: venue.name })}
                >
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
                )}
                <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-sans tracking-wide">
                  {venue.type}
                </div>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-2xl text-foreground mb-2">
                  {venue.name}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{venue.location}</span>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {venue.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 bg-transparent border-none shadow-none">
          <DialogClose className="absolute right-2 top-2 z-50 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition-colors">
            <X className="h-6 w-6" />
          </DialogClose>
          {selectedImage && (
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default VenueSection;