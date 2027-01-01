import { Link } from "react-router-dom";
import LocationPageTemplate from "@/components/LocationPageTemplate";
import { Helmet } from "react-helmet-async";

const ShowerDoorsSummerlin = () => {
  const installationContent = (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-6">Frameless Shower Door Installation Summerlin NV</h2>
      <p className="text-lg text-muted-foreground mb-6">
        Looking for professional <strong>frameless shower door installation in Summerlin</strong>? Baja Glass provides expert installation services throughout Summerlin's luxury communities including The Ridges, Red Rock Country Club, and Tournament Hills. Our team specializes in high-end frameless systems with premium low-iron glass and designer hardware finishes.
      </p>
      <p className="text-muted-foreground mb-6">
        From premium local installations to the full range of <Link to="/shower-doors-las-vegas" className="text-primary underline hover:text-primary/80">shower doors Las Vegas</Link> options, we handle projects of all sizes across Summerlin. For work across the valley, see our <Link to="/shower-door-installation-las-vegas" className="text-primary underline hover:text-primary/80">shower door installation in Las Vegas</Link> page.
      </p>
    </div>
  );

  const citySpecificFaqs = [
    {
      question: "Do you offer frameless shower door installation in Summerlin?",
      answer: "Yes! Baja Glass provides expert frameless shower door installation throughout Summerlin including The Ridges, Red Rock Country Club, The Trails, and all Summerlin neighborhoods. We specialize in luxury installations with premium glass and hardware."
    },
    {
      question: "What makes Summerlin shower door installation unique?",
      answer: "Summerlin's luxury homes often feature large master bathrooms with unique layouts, high ceilings, and premium finishes. We offer specialized solutions including low-iron ultra-clear glass, brass hardware, and custom configurations for upscale spaces."
    },
    {
      question: "How do I find shower door installers near me in Summerlin?",
      answer: "Baja Glass serves all Summerlin communities with professional shower door installation. We offer free in-home consultations and measurements. Call (702) 383-0779 to schedule."
    }
  ];

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": citySpecificFaqs.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })}
        </script>
      </Helmet>
      <LocationPageTemplate
      city="Summerlin"
      coordinates={{
        latitude: "36.1699",
        longitude: "-115.3267"
      }}
      heroImage="/images/corner-shower-enclosure-black-hardware.webp"
      description="Luxury frameless shower door installation throughout Summerlin. Serving The Ridges, Red Rock Country Club, and all Summerlin neighborhoods with premium glass and expert installation."
      neighborhoods={[
        "The Ridges",
        "Red Rock Country Club",
        "The Trails",
        "The Hills",
        "Summerlin Centre",
        "Sun City Summerlin",
        "The Pueblo",
        "Tournament Hills"
      ]}
      // TODO(owner): supply REAL verified testimonials for this city.
      // Previous entries were placeholder copy, not genuine reviews. The template
      // hides this section entirely while the list is empty — do not refill with
      // invented names.
      testimonials={[]}
      projectImages={[
        {
          src: "/images/bypass-sliding-glass-doors.webp",
          alt: "Luxury frameless shower door installation Summerlin with elegant tile work",
          caption: "The Ridges estate - Frameless enclosure with polished brass hardware"
        },
        {
          src: "/images/corner-shower-enclosure-black-hardware.webp",
          alt: "Custom corner shower enclosure Summerlin installation with matte black hardware",
          caption: "Red Rock Country Club - Custom neo-angle with low-iron glass"
        },
        {
          src: "/images/custom-corner-shower-enclosure-summerlin-installation.webp",
          alt: "Premium frameless shower glass installation Summerlin master bath",
          caption: "The Trails - Steam-ready enclosure with architectural detailing"
        }
      ]}
      localInfo={{
        homeStyles: "Summerlin's luxury homes showcase Mediterranean, Spanish Revival, and contemporary modern architecture. Our frameless shower door installation services complement high-end finishes with low-iron glass options and premium hardware finishes including brass and matte black.",
        hardWater: "Summerlin's master-planned community features treated water, but hard water minerals are still present. We recommend hydrophobic coatings for easier maintenance and offer specialized care guidance for luxury glass installations."
      }}
      metaDescription="Frameless shower door installation in Summerlin, NV. Professional installers serving The Ridges, Red Rock Country Club. Premium low-iron glass. Free quotes: (702) 383-0779."
      additionalContent={installationContent}
      citySpecificFaqs={citySpecificFaqs}
    />
    </>
  );
};

export default ShowerDoorsSummerlin;
