import floralDivider from "@/assets/floral-divider.png";
import attireNinongSuit from "@/assets/images/attire_ninong_suit_1797584950936.jpg";
import attireNinangGown from "@/assets/images/attire_ninang_gown_1797584952252.jpg";
import attireGuestLady from "@/assets/images/attire_guest_lady_1797584952171.jpg";
import attireGuestGentleman from "@/assets/images/attire_guest_gentleman_1797584953344.jpg";
import { Check, XCircle, AlertCircle, Sparkles } from "lucide-react";

const AttireGuide = () => {
  const colors = [
    { name: "Dusty Blue", color: "bg-[#7198bf]" },
    { name: "Slate Blue", color: "bg-[#51769d]" },
    { name: "Soft Sky", color: "bg-[#bcd3e6]" },
    { name: "Steel Blue", color: "bg-[#6287a2]" },
  ];

  return (
    <section id="attire" className="relative py-20 px-4 bg-section-cream overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/JECO0548_865debb6.JPG"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-[#f4f7fb]/58" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-script text-5xl md:text-6xl text-primary mb-3">
          Attire Guide
        </h2>
        <p className="font-serif text-xl md:text-2xl text-foreground/90 font-medium tracking-wide mb-3">
          Formal / Semi-Formal Attire
        </p>
        <img
          src={floralDivider}
          alt="Decorative divider"
          className="w-40 mx-auto mb-10 opacity-70"
        />

        <div className="card-garden rounded-2xl p-6 sm:p-8 md:p-12 shadow-sm">
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8 text-base md:text-lg">
            We kindly request our beloved guests to dress in{" "}
            <strong className="text-foreground font-semibold">Formal / Semi-Formal</strong> attire
            in solid shades of blue, and our{" "}
            <strong className="text-foreground font-semibold">
              Godparents (Ninongs &amp; Ninangs)
            </strong>{" "}
            in <strong className="text-foreground font-semibold">Formal / Elegant</strong> attire.
          </p>

          {/* Outfit Visual Lookbook Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Godparents Card */}
            <div className="bg-secondary/35 rounded-xl p-5 border border-border/80 text-center">
              <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-primary mb-1">
                Godparents
              </p>
              <p className="text-xs text-muted-foreground mb-1">Ninongs &amp; Ninangs</p>
              <p className="font-serif text-base font-semibold text-foreground mb-1">
                Formal / Elegant Attire
              </p>
              <p className="text-[11px] text-muted-foreground leading-snug mb-4 max-w-xs mx-auto">
                Classic black suit with white collared shirt &amp; dark tie for Ninongs; formal
                dusty blue gown for Ninangs.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-white border border-border/60 shadow-soft">
                  <img
                    src={attireNinongSuit}
                    alt="Formal black suit attire for Ninongs"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-white border border-border/60 shadow-soft">
                  <img
                    src={attireNinangGown}
                    alt="Formal dusty blue gown attire for Ninangs"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Guests & Families Card */}
            <div className="bg-secondary/35 rounded-xl p-5 border border-border/80 text-center">
              <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-primary mb-1">
                Guests &amp; Families
              </p>
              <p className="text-xs text-muted-foreground mb-1">Intended for Guests</p>
              <p className="font-serif text-base font-semibold text-foreground mb-1">
                Formal / Semi-Formal Attire
              </p>
              <p className="text-[11px] text-muted-foreground leading-snug mb-4 max-w-xs mx-auto">
                Shades of Blue • Solid colors only • No floral prints.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-white border border-border/60 shadow-soft">
                  <img
                    src={attireGuestLady}
                    alt="Solid dusty blue semi-formal cocktail dress for ladies"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-white border border-border/60 shadow-soft">
                  <img
                    src={attireGuestGentleman}
                    alt="Dusty blue long-sleeved dress shirt and slacks for gentlemen"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Attire Recommendations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 text-left">
            {/* Gentlemen */}
            <div className="bg-white/85 rounded-xl p-6 border border-border shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif font-bold text-sm">
                    G
                  </span>
                  <h4 className="font-serif text-xl text-foreground font-medium">Gentlemen</h4>
                </div>
                <ul className="text-muted-foreground text-sm space-y-2.5">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>Godparents (Ninongs):</strong> Classic black suit with white collared
                      shirt, dark tie, and leather dress shoes.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>Guests:</strong> Long-sleeved button-down dress shirts or collared
                      shirts in shades of blue with slacks / dress trousers (tailored blazer or
                      suit jacket optional).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>Footwear:</strong> Leather dress shoes or smart loafers.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Ladies */}
            <div className="bg-white/85 rounded-xl p-6 border border-border shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif font-bold text-sm">
                    L
                  </span>
                  <h4 className="font-serif text-xl text-foreground font-medium">Ladies</h4>
                </div>
                <ul className="text-muted-foreground text-sm space-y-2.5">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>Formal gowns, cocktail dresses, or midi dresses</strong> in solid
                      blue tones (no floral prints).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>Dressy pantsuits, chic jumpsuits,</strong> or coordinated separates in
                      solid blue.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Comfortable block heels, wedges, or dressy flats suitable for garden grounds.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Color Palette */}
          <div className="mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <h4 className="font-serif text-lg text-foreground font-medium">
                Wedding Color Palette
              </h4>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              We exclusively invite you to dress in our shades of blue:
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {colors.map((item) => (
                <div key={item.name} className="flex flex-col items-center gap-2">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${item.color} shadow-md border-2 border-white ring-1 ring-border/50`}
                  />
                  <span className="text-xs sm:text-sm font-medium text-foreground/85">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* What to Avoid / Reminders Notice Box */}
          <div className="bg-amber-50/75 border border-amber-200/80 rounded-xl p-5 sm:p-6 text-left">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
              <h4 className="font-serif text-lg text-amber-900 font-semibold">
                Dress Code Reminders &amp; What to Avoid
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-amber-900/85">
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>No Barong Tagalog:</strong> Gentlemen are kindly asked to wear a suit,
                  blazer, or long-sleeved dress shirt instead.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>No Sneakers / Slippers:</strong> Sneakers, rubber shoes, slippers,
                  flip-flops, or casual slides are strictly not permitted.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>No Sleepwear / Loungewear:</strong> Please avoid pajamas, sleepwear, or
                  casual lounge clothes.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>No Shorts or T-shirts:</strong> Kindly refrain from wearing casual denim,
                  shorts, or graphic shirts.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>No Floral Dresses:</strong> Please strictly avoid wearing floral dresses
                  or floral prints; solid blue tones are preferred.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Colors Reserved for the Bride:</strong> Please strictly avoid wearing
                  all-white, ivory, or bridal cream dresses.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AttireGuide;
