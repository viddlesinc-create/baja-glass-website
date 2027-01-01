import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link, useNavigate } from "react-router-dom";
import { Star, Phone, Shield, Clock, Users, Award, MapPin, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";
import GoogleMap from "@/components/GoogleMap";
import { WebSiteSchema, SpeakableSchema } from "@/components/StructuredData";
import OptimizedImage from "@/components/OptimizedImage";
import HeroImagePreload from "@/components/HeroImagePreload";
import PhoneNumber from "@/components/PhoneNumber";
import IntroSection from "@/components/IntroSection";
import SiteLinks from "@/components/SiteLinks";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";
import { useStickyMobileCTAPadding } from "@/hooks/useStickyMobileCTAPadding";
const heroImage = "/images/hero-shower-door.jpg";
const installationProcess = "/images/installation-process.jpg";
const slidingDoors = "/images/sliding-doors.jpg";
const customEnclosure = "/images/custom-enclosure.jpg";
const hardwareFinishes = "/images/hardware-finishes.jpg";
  const services = [{
    title: "Frameless Shower Doors",
    description: "Sleek, modern, built with 3/8\" or 1/2\" tempered glass for strength and clarity.",
    href: "/shower-doors-las-vegas/frameless"
  }, {
    title: "Sliding & Hinged Doors",
    description: "Space-saving sliders or classic pivots—precision-installed for smooth operation.",
    href: "/shower-doors-las-vegas/sliding"
  }, {
    title: "Custom Shower Enclosures",
    description: "Inline, neo-angle, alcove, steam—made-to-measure for a perfect fit.",
    href: "/shower-enclosures-las-vegas"
  }, {
    title: "Hardware & Finishes",
    description: "Polished chrome, matte black, brushed nickel, brass—match your design.",
    href: "/resources"
  }, {
    title: "Low-Iron & Protective Coatings",
    description: "Ultra-clear glass and hydrophobic coatings to reduce spotting and simplify cleaning.",
    href: "/resources"
  }];
  const whyChooseUs = ["Precision Measurements: Laser-accurate for a tight, leak-resistant fit.", "Premium Materials: Tempered safety glass, pro-grade hardware, clean silicone work.", "Lead Time: Most projects take about 2 weeks from measurement to installation.", "In-House Installers: Trained, background-checked team—no rushed subcontracting.", "Honest Communication: Clear options and timelines from start to finish.", "Strong Warranty: Robust hardware and workmanship coverage."];
  const faqs = [{
    question: "How long does it take to get a new shower door installed?",
    answer: "Installation timelines depend on several factors, but most projects take about 2 weeks from initial measurement to final installation. Here's what to expect: First, our team visits your home for a precise custom measurement, which typically takes about an hour. We then fabricate your custom glass panels in our Las Vegas shop—this is the longest part of the timeline and depends on complexity and current order volume. Finally, our installation crew arrives and completes the install in a single day, usually within 2–4 hours for a standard shower enclosure. Larger custom projects or those requiring structural modifications may take longer. Baja Glass & Mirror will provide an exact timeline during your free in-home estimate so there are no surprises."
  }, {
    question: "What's the difference between frameless, semi-frameless, and framed?",
    answer: "Frameless shower doors use thicker tempered glass—typically 3/8\" or 1/2\"—with minimal metal hardware, creating a clean, modern aesthetic that makes your bathroom feel more open and spacious. Semi-frameless designs use a partial metal frame around the outer edges while leaving the door itself frameless, offering a balance of sleek style and added structural support at a lower price point. Framed shower doors feature full metal framing around every glass panel, providing maximum durability and the widest range of budget-friendly options. At Baja Glass & Mirror in Las Vegas, we install all three styles and can help you choose the best fit based on your bathroom layout, design preferences, and budget during a free consultation."
  }, {
    question: "Which glass thickness should I choose—3/8\" or 1/2\"?",
    answer: "The right glass thickness depends on your door style and personal preference. 3/8\" tempered glass is the industry standard for most shower door installations—it provides excellent strength, safety, and optical clarity while keeping costs reasonable. 1/2\" glass offers added rigidity, a more substantial feel, and a premium luxury look that many Las Vegas homeowners prefer, especially for larger frameless panels or wide openings where the extra thickness prevents flexing. Both thicknesses meet all safety codes and are made from tempered safety glass that breaks into small, rounded pieces rather than sharp shards. Our team at Baja Glass & Mirror will recommend the ideal thickness based on your enclosure design, panel size, and hardware selection during your free measurement appointment."
  }, {
    question: "Do you offer low-iron glass and protective coatings?",
    answer: "Yes, Baja Glass & Mirror offers both low-iron glass and hydrophobic protective coatings for Las Vegas homeowners. Standard glass has a slight green tint visible along the edges—low-iron glass virtually eliminates this, delivering crystal-clear transparency that showcases your tile work and bathroom design. Hydrophobic coatings (such as ShowerGuard or EnduroShield) create an invisible barrier on the glass surface that causes water to bead and roll off, significantly reducing hard water spots and mineral buildup—a common concern in Las Vegas due to our hard water. This means less scrubbing and easier day-to-day maintenance. We recommend combining low-iron glass with a protective coating for the cleanest, most maintenance-friendly shower enclosure. Ask us about these upgrade options during your free estimate."
  }, {
    question: "Can you replace my existing shower door?",
    answer: "Absolutely. Baja Glass & Mirror specializes in full shower door replacements and upgrades throughout Las Vegas, Henderson, and Summerlin. Whether you have an outdated framed door, a foggy or damaged panel, or simply want to upgrade to a modern frameless design, we handle the entire process. Our team carefully removes your old door, inspects the opening for any water damage or structural issues, and installs your new custom-fabricated glass with fresh hardware, seals, and silicone. We can match existing tile lines and work with out-of-plumb walls to ensure a tight, leak-resistant fit. Most replacement projects are completed in a single visit. Contact us for a free in-home assessment and quote."
  }, {
    question: "What areas do you serve?",
    answer: "Baja Glass & Mirror proudly serves the entire Las Vegas Valley from our shop at 4280 W Reno Ave in Las Vegas. Our service area includes Las Vegas, Henderson, Summerlin, Paradise, Spring Valley, Enterprise, Green Valley, and surrounding communities. As a locally owned and operated company serving Las Vegas since 2010, we know the unique needs of Las Vegas homeowners—from hard water considerations to desert climate factors that affect glass and hardware selection. Whether you're in a new Henderson development or a classic Summerlin home, our team provides the same precise measurements, quality materials, and professional installation. Call (702) 383-0779 for a free estimate anywhere in the valley."
  }];
const Index = () => {
  const navigate = useNavigate();
  useStickyMobileCTAPadding();
  return <div className="min-h-screen">
      <WebSiteSchema />
      <SpeakableSchema 
        name="Baja Glass & Mirror - Las Vegas Shower Door Installation"
        description="Custom frameless shower doors, shower enclosures, and office glass installation in Las Vegas, Henderson, and Summerlin. Family owned, first responder owned. Free quotes: (702) 383-0779"
        url="https://bajaglass.com"
        speakableSelectors={['h1', '.intro-content', '.faq-answer']}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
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
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-charcoal via-primary to-charcoal">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_30%,rgba(255,255,255,0.05)_50%,transparent_70%)]"></div>
        </div>
        
        {/* Hero Image - LCP Optimized with WebP + responsive srcset */}
        <HeroImagePreload src="/images/hero-shower-door-main.webp" width={1920} />
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/hero-shower-door-main.webp"
            alt="Modern frameless sliding shower doors with black hardware and pebble tile flooring by Baja Glass Las Vegas"
            className="w-full h-full object-cover opacity-75"
            width={1920}
            height={1080}
            sizes="100vw"
            priority={true}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-primary/20 to-charcoal/40"></div>
        </div>


        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            {/* Main Heading */}
            <div className="animate-fade-in-up text-left md:text-center lg:text-left lg:ml-16">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl">
                Baja Glass and Mirror –{" "}
                <span className="block bg-gradient-to-r from-white via-chrome-light to-white bg-clip-text text-transparent animate-glow drop-shadow-2xl">Shower Doors Las Vegas</span>{" "}
                <span className="block text-3xl md:text-4xl lg:text-5xl drop-shadow-2xl">
                  & Custom Glass
                </span>
              </h1>
            </div>
            
            {/* Location Badge */}
            <div className="animate-fade-in-up mb-6 text-left md:text-center lg:text-left lg:ml-16" style={{
            animationDelay: '0.2s'
          }}>
              <Badge className="bg-white/15 backdrop-blur-sm text-white border-white/30 text-sm px-4 py-1 font-medium">
                Las Vegas, Nevada
              </Badge>
            </div>

            {/* Subheading */}
            <div className="animate-fade-in-up text-left md:text-center lg:text-left lg:ml-16" style={{
            animationDelay: '0.3s'
          }}>
              <p className="text-lg md:text-xl text-white/95 mb-8 max-w-2xl leading-relaxed font-light drop-shadow-lg">
                Professional glass installation services including custom shower doors, shower enclosures, and office glass—delivered with precision and care.
              </p>
            </div>

            {/* Trust Signals */}
            <div className="animate-fade-in-up mb-8 text-left md:text-center lg:text-left lg:ml-16" style={{
            animationDelay: '0.5s'
          }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1" role="img" aria-label="5 out of 5 stars rating">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />)}
                </div>
                <span className="text-white/90 ml-2 text-lg font-medium">Trusted by Las Vegas homeowners</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 text-left md:justify-center lg:justify-start lg:ml-16 mb-8" style={{
            animationDelay: '0.7s'
          }}>
              <Button variant="hero" size="lg" asChild className="animate-scale-in shadow-xl">
                <Link to="/contact" onClick={() => window.scrollTo(0, 0)}>Get a Fast Quote</Link>
              </Button>
              <Button variant="glass" size="lg" asChild className="animate-scale-in shadow-xl" style={{
              animationDelay: '0.1s'
            }}>
                <PhoneNumber 
                  location="homepage_hero"
                  showIcon={true}
                  showPrefix={true}
                />
              </Button>
            </div>

            {/* Badges */}
            <div className="animate-fade-in-up flex flex-wrap gap-3 text-left md:justify-center lg:justify-start lg:ml-16" style={{
            animationDelay: '0.9s'
          }}>
              {['Licensed', 'Bonded', 'Insured', 'Trusted service in Las Vegas since 2010'].map(badge => <Badge key={badge} className="bg-white/10 backdrop-blur-sm text-white border-white/20 text-xs px-3 py-1 hover:bg-white/20 transition-all duration-300 shadow-lg">
                  {badge}
                </Badge>)}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Intro Section - Keyword Rich */}
      <IntroSection />

      {/* GSC quick win (Nov 2026): homepage ranks 4.5–8.8 for these searches — answer them directly here */}
      <section className="py-16 bg-background" aria-labelledby="glass-shower-doors-las-vegas">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 id="glass-shower-doors-las-vegas" className="text-3xl md:text-4xl font-serif font-bold mb-6 text-center">
              Glass Shower Doors in Las Vegas
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-center">
              Every Baja Glass shower door is measured in your home and cut to fit your opening. Here is how the main options compare.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Custom Shower Doors</h3>
                <p className="text-muted-foreground">
                  Built to your exact opening, including out-of-plumb walls, knee walls and odd angles. Choose the glass,
                  thickness and hardware finish. See <Link to="/shower-enclosures-las-vegas" className="text-primary underline hover:text-primary/80">custom shower enclosures</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Frameless Shower Doors</h3>
                <p className="text-muted-foreground">
                  Heavy 3/8&quot; or 1/2&quot; tempered glass with minimal hardware for an open, modern look and easier cleaning.
                  See <Link to="/shower-doors-las-vegas/frameless" className="text-primary underline hover:text-primary/80">frameless shower doors</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Sliding &amp; Tub Doors</h3>
                <p className="text-muted-foreground">
                  Bypass sliders for tight bathrooms and sliding glass doors that mount on your existing tub.
                  See <Link to="/shower-doors-las-vegas/sliding" className="text-primary underline hover:text-primary/80">sliding shower doors</Link> and <Link to="/shower-doors-las-vegas/tub-sliding-doors" className="text-primary underline hover:text-primary/80">tub doors</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30" aria-labelledby="custom-glass-doors-las-vegas">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 id="custom-glass-doors-las-vegas" className="text-3xl md:text-4xl font-serif font-bold mb-6 text-center">
              Custom Glass Doors in Las Vegas
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-center">
              Beyond the shower, Baja Glass builds custom glass doors for homes and businesses across the valley.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Pivot &amp; Hinged Glass Doors</h3>
                <p className="text-muted-foreground">
                  Pivot doors swing on top and bottom pins instead of side hinges, which suits wide or heavy glass panels.
                  See <Link to="/shower-doors-las-vegas/hinged" className="text-primary underline hover:text-primary/80">hinged and pivot doors</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Commercial &amp; Restaurant Glass Doors</h3>
                <p className="text-muted-foreground">
                  Glass doors and partitions for offices, restaurants and storefront interiors, measured and installed by our team.
                  See <Link to="/glass-company-las-vegas/office-enclosures" className="text-primary underline hover:text-primary/80">commercial office glass</Link>.
                </p>
              </div>
            </div>
            <div className="text-center mt-8">
              <Button variant="outline" asChild>
                <Link to="/contact" onClick={() => window.scrollTo(0, 0)}>Get a Custom Glass Door Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Our Glass Services in Las Vegas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Frameless and semi-frameless shower doors</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Custom shower enclosures & steam showers</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Office glass partitions and enclosures</span>
              </div>
            </div>
            <p className="text-muted-foreground">
              <strong>Licensed, bonded and insured &mdash; serving Las Vegas and Henderson since 2010</strong> – <Link to="/reviews" className="text-primary underline hover:text-primary/80" onClick={() => window.scrollTo(0, 0)}>Read our customer reviews</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gradient-to-br from-secondary/20 via-background to-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Shower Glass Services We Offer</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-accent to-charcoal mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => <Card key={service.title} className="hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-background to-secondary/20 border-0 shadow-lg animate-scale-in group" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                <CardHeader className="relative">
                  <CardTitle className="font-serif group-hover:text-accent transition-colors duration-300">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative">
                  <CardDescription className="mb-6 text-base leading-relaxed">{service.description}</CardDescription>
                  <Button variant="outline" asChild className="w-full group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300">
                    <Link to={service.href} onClick={() => window.scrollTo(0, 0)}>Learn more →</Link>
                  </Button>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Las Vegas Homeowners Choose Baja Glass</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {whyChooseUs.map((point, index) => <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">{point}</p>
                </div>)}
            </div>
            <p className="text-center text-muted-foreground">
              At Baja Glass, we focus on quality, safety, and clean, detail-oriented installs. From measurements to finishing touches, 
              our team delivers showroom results—on time and on your timeline.
            </p>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 bg-gradient-to-br from-background via-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Trusted by Las Vegas Homeowners</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent to-charcoal mx-auto rounded-full mb-6"></div>
            {/* TODO(owner): the "4.6 stars / 27 Google reviews" claim was removed because the
                reviews backing it proved to be placeholder copy, so the count could not be
                trusted either. Restore ONLY after confirming the live figures on the Google
                Business Profile, and keep this number in sync with GBP going forward. */}
            <p className="text-muted-foreground">
              Custom shower doors and glass, measured and installed across the Las Vegas
              Valley since 2010 &mdash; licensed, bonded and insured.
            </p>
          </div>

          {/* TODO(owner): restore with REAL verified Google reviews.
              The three testimonials previously shown here were placeholder copy,
              not genuine customer reviews, and were removed along with the
              Review/AggregateRating JSON-LD they backed. */}

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/reviews" onClick={() => window.scrollTo(0, 0)}>
                Read All Reviews →
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-4">
            Serving the Greater Las Vegas Valley
          </h2>
          <p className="text-lg text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Our full range of <Link to="/shower-doors-las-vegas" onClick={() => window.scrollTo(0, 0)}>custom shower doors in Las Vegas</Link> services reaches Henderson, Summerlin, Paradise, and all surrounding communities. For how a new door is measured and installed across the valley, see <Link to="/shower-door-installation-las-vegas" onClick={() => window.scrollTo(0, 0)}>shower door installation in Las Vegas</Link>.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                city: "Henderson",
                url: "/shower-doors-henderson-nv",
                description: "Your local experts for Henderson shower door installation, frameless enclosures, and shower door replacement."
              },
              {
                city: "Summerlin",
                url: "/shower-doors-summerlin-nv",
                description: "Premium shower door solutions for Summerlin's luxury homes and master bathrooms."
              },
              {
                city: "Paradise",
                url: "/shower-doors-paradise-nv",
                description: "Professional shower glass installation and custom enclosures throughout Paradise, NV."
              },
              {
                city: "Spring Valley",
                url: "/shower-doors-spring-valley-nv",
                description: "Complete shower door services from replacements to custom installations in Spring Valley."
              },
              {
                city: "Enterprise",
                url: "/shower-doors-enterprise-nv",
                description: "Frameless, hinged, and sliding shower doors expertly installed in Enterprise."
              },
              {
                city: "Green Valley",
                url: "/shower-doors-green-valley-nv",
                description: "Quality shower enclosures and glass solutions for Green Valley residences."
              }
            ].map((area) => (
              <Card key={area.city} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {area.city}
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {area.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="link" className="p-0">
                    <Link to={area.url} onClick={() => window.scrollTo(0, 0)}>
                      View {area.city} Services →
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Map Section */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">Visit Our Location</h3>
              <p className="text-muted-foreground">4280 W Reno Ave, Ste A, Las Vegas, NV 89118</p>
            </div>
            <GoogleMap 
              height="350px" 
              location="homepage_service_areas"
              showDirectionsButton={true}
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-br from-background via-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Process</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent to-charcoal mx-auto rounded-full mb-4"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">From consultation to installation, we ensure every step is perfectly executed</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[{
            title: "Consultation & Measure",
            desc: "We visit your home, confirm opening specs, and discuss styles, hardware, and any unique site conditions."
          }, {
            title: "Design & Quote",
            desc: "You'll receive clear options with timelines and recommendations. Ask us anything."
          }, {
            title: "Fabrication",
            desc: "Tempered glass cut to size, edges polished, hardware prepped for a precise fit."
          }, {
            title: "Professional Installation",
            desc: "Clean, careful, code-compliant. Most installs are completed in a single day."
          }, {
            title: "Final Walkthrough & Warranty",
            desc: "We review care tips and stand behind our work with a strong guarantee."
          }].map((step, index) => <div key={step.title} className="text-center animate-fade-in-up" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-charcoal text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto shadow-lg animate-glow">
                    {index + 1}
                  </div>
                  {index < 4 && <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-accent/50 to-transparent"></div>}
                </div>
                <h3 className="font-semibold mb-3 text-lg">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>)}
          </div>
          <div className="text-center mt-16 animate-fade-in">
            <Button variant="cta" size="xl" asChild>
              <Link to="/contact" onClick={() => window.scrollTo(0, 0)}>Schedule My Measurement</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {faqs.map(faq => <div key={faq.question} className="bg-background p-6 rounded-lg">
                <h3 className="font-semibold mb-3">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Beyond Shower Doors</h2>
            <p className="text-lg text-muted-foreground">Commercial office glass for your workspace</p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 max-w-2xl mx-auto">
            <Card className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Office Glass Enclosures
                  <Badge variant="secondary">Commercial</Badge>
                </CardTitle>
                <CardDescription>
                  Transform your workspace with professional glass partitions, conference room enclosures, and private office walls.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/glass-company-las-vegas/office-enclosures" onClick={() => window.scrollTo(0, 0)}>Commercial Glass Solutions</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" asChild>
              <Link to="/glass-company-las-vegas" onClick={() => window.scrollTo(0, 0)}>View All Glass Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Site Links - Internal Linking */}
      <SiteLinks />

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-primary via-charcoal to-primary text-primary-foreground relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Ready to Transform Your Shower?</h2>
            <p className="text-xl md:text-2xl mb-12 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">Get expert advice, clear timelines, and a flawless installation.</p>
          </div>
          
          <div className="animate-fade-in-up flex flex-col sm:flex-row gap-6 justify-center mb-12" style={{
          animationDelay: '0.2s'
        }}>
            <Button variant="hero" size="xl" asChild className="shadow-2xl">
              <Link to="/contact" onClick={() => window.scrollTo(0, 0)}>Get a Fast Quote</Link>
            </Button>
            <Button variant="glass" size="xl" asChild className="shadow-2xl">
              <a href="tel:+17023830779" className="flex items-center gap-3" aria-label="Call Now: (702) 383-0779">
                <Phone className="h-6 w-6" aria-hidden="true" />
                Call Now: (702) 383-0779
              </a>
            </Button>
          </div>
          
          <div className="animate-fade-in-up" style={{
          animationDelay: '0.4s'
        }}>
            <p className="text-primary-foreground/80 text-lg">Free in-home measurements • Licensed & insured • Strong warranty</p>
          </div>
        </div>
      </section>
      <StickyMobileCTA onQuoteClick={() => navigate("/contact")} />
    </div>;
};
export default Index;