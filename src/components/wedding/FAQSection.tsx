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
        "The dress code is Semi-Formal attire (intended for guests) in solid shades of blue (Dusty Blue, Slate Blue, Soft Sky, Steel Blue). Gentlemen are requested to wear long-sleeved dress shirts or collared shirts with trousers/slacks (blazers optional; please note: no Barong Tagalog). Ladies are invited to wear cocktail dresses, midi dresses, dressy pantsuits, or coordinated separates in solid blue tones (please strictly avoid floral dresses or floral prints). Please also avoid wearing slippers / flip-flops, sleepwear / loungewear, shorts, casual denim, or all-white/ivory dresses.",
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
    <section className="py-20 px-4 bg-section-sage">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <img 
            src={floralDivider} 
            alt="Decorative divider" 
            className="w-40 mx-auto opacity-70"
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
