import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import floralDivider from "@/assets/floral-divider.png";

const FAQSection = () => {
  const faqs = [
    {
      question: "What is the dress code for the wedding?",
      answer:
        "The dress code is Formal / Semi-Formal attire in solid shades of blue (Dusty Blue, Slate Blue, Soft Sky, Steel Blue), with Formal / Elegant attire for Godparents (Ninongs & Ninangs). Ninongs are requested to wear a classic black suit with white collared shirt and dark tie, and Ninangs in a formal dusty blue gown. Gentlemen guests are requested to wear long-sleeved dress shirts or collared shirts in shades of blue with trousers/slacks (blazers optional; no Barong Tagalog). Ladies are invited to wear formal gowns, cocktail dresses, midi dresses, dressy pantsuits, or coordinated separates in solid blue tones (no floral dresses or prints). Please also avoid sneakers, rubber shoes, slippers / flip-flops, sleepwear / loungewear, shorts, casual denim, or all-white/ivory dresses.",
    },
    {
      question: "Is there parking available at the venue?",
      answer:
        "Yes, ample parking is available near the ceremony area. Our coordinators will guide you to designated parking spaces upon arrival.",
    },
    {
      question: "What time should we arrive at the venue?",
      answer:
        "We recommend arriving at 1:00 PM to give you enough time to find your seat and settle in. The ceremony will start promptly at 1:30 PM, so please don't be late.",
    },
    {
      question: "Are kids allowed at the event?",
      answer:
        "We love your little ones, but due to space limitations, the event is for adults only.",
    },
    {
      question: "Can I bring a +1 guest?",
      answer:
        "We’d love to celebrate with everyone special to us! As we’re keeping our wedding intimate, additional guests are welcome only for those who have been given a +1. If you’re unsure, please feel free to reach out to us before submitting your RSVP.",
    },
    {
      question: "Will there be transportation provided?",
      answer:
        "Transportation between venues is not provided. We recommend arranging your own transportation or coordinating with fellow guests.",
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-[#122334] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/575f5185-fc7e-4022-a347-97a92c21ae46_dababcda.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 bg-[#0f1d2e]/42" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-white mb-4 drop-shadow-sm">
            Frequently Asked Questions
          </h2>
          <img
            src={floralDivider}
            alt="Decorative divider"
            className="w-40 mx-auto opacity-80 brightness-0 invert"
          />
        </div>

        <div className="card-garden rounded-2xl p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border-sage-light"
              >
                <AccordionTrigger className="font-serif text-left text-foreground hover:text-primary hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
