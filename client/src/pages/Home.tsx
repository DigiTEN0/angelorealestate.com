import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Home as HomeIcon, Users, Award, TrendingUp, Building2, MapPin, ShieldCheck, Heart, BarChart3, Clock } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { ContactForm } from "@/components/ContactForm";
import { useQuery } from "@tanstack/react-query";
import type { Property } from "@shared/schema";
import heroVideo from "@assets/generated_images/montreal_aerial.mov";
import angeloHeadshot from "@assets/generated_images/Angelo_Randazzo_professional_headshot_92ad9969.png";

export default function Home() {
  const { data: properties, isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const featuredProperties = properties?.filter(p => p.status === 'active').slice(0, 3) || [];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Discover Your Dream Home in Montreal
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
            Expert guidance and personalized service for luxury real estate in Montreal's finest neighborhoods
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/properties">
              <Button 
                size="lg" 
                className="text-base backdrop-blur-md bg-primary/90 hover:bg-primary border border-primary-border h-14 px-8"
                data-testid="button-view-properties"
              >
                View Available Properties
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                size="lg" 
                className="text-base backdrop-blur-md bg-white/10 hover:bg-white/20 border-white/30 text-white h-14 px-8"
                data-testid="button-schedule-consultation"
              >
                Schedule Consultation
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">15+</p>
              <p className="text-sm text-white/80 uppercase tracking-wider">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">500+</p>
              <p className="text-sm text-white/80 uppercase tracking-wider">Properties Sold</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">98%</p>
              <p className="text-sm text-white/80 uppercase tracking-wider">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Work With Angelo Randazzo Inc?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expertise, dedication, and results-driven service for all your real estate needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-8 border-card-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Trusted Expertise</h3>
              <p className="text-muted-foreground leading-relaxed">
                Over 15 years of experience in Montreal's luxury real estate market with proven results
              </p>
            </Card>

            <Card className="p-8 border-card-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Personalized Service</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every client receives tailored attention and customized strategies for their unique needs
              </p>
            </Card>

            <Card className="p-8 border-card-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Market Knowledge</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deep understanding of Montreal neighborhoods, market trends, and property values
              </p>
            </Card>

            <Card className="p-8 border-card-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Always Available</h3>
              <p className="text-muted-foreground leading-relaxed">
                Dedicated support throughout your journey with quick responses and proactive communication
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Featured Properties</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of luxury properties in Montreal's most desirable locations
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="h-96 animate-pulse bg-muted" />
              ))}
            </div>
          ) : featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No properties available at the moment. Check back soon!</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/properties">
              <Button size="lg" variant="outline" data-testid="button-view-all">
                View All Properties
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Montreal Neighborhoods */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Discover Montreal's Finest Neighborhoods</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From historic charm to modern luxury, find your perfect location
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden border-card-border group cursor-pointer hover:shadow-xl transition-shadow">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Building2 className="w-16 h-16 text-primary" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Downtown & Old Montreal</h3>
                <p className="text-muted-foreground mb-4">
                  Historic architecture meets modern amenities in the heart of the city
                </p>
                <Link href="/properties">
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:bg-transparent">
                    View Properties <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </Card>

            <Card className="overflow-hidden border-card-border group cursor-pointer hover:shadow-xl transition-shadow">
              <div className="aspect-[4/3] bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                <MapPin className="w-16 h-16 text-accent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Westmount & Outremont</h3>
                <p className="text-muted-foreground mb-4">
                  Prestigious neighborhoods with elegant homes and tree-lined streets
                </p>
                <Link href="/properties">
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:bg-transparent">
                    View Properties <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </Card>

            <Card className="overflow-hidden border-card-border group cursor-pointer hover:shadow-xl transition-shadow">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <HomeIcon className="w-16 h-16 text-primary" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Plateau & Mile End</h3>
                <p className="text-muted-foreground mb-4">
                  Vibrant culture, artistic community, and diverse dining options
                </p>
                <Link href="/properties">
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:bg-transparent">
                    View Properties <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <img
                src={angeloHeadshot}
                alt="Angelo Randazzo"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-semibold mb-6">
                Your Trusted Montreal Real Estate Expert
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                With over 15 years of experience in Montreal's real estate market, I provide personalized service and expert guidance to help you find your perfect property or sell your home for the best price.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                My deep knowledge of Montreal's neighborhoods, combined with a commitment to exceptional client service, ensures a smooth and successful real estate experience.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Licensed Broker</p>
                    <p className="text-sm text-muted-foreground">Certified real estate professional</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Client-Focused</p>
                    <p className="text-sm text-muted-foreground">Your goals are my priority</p>
                  </div>
                </div>
              </div>

              <Link href="/about">
                <Button size="lg" data-testid="button-learn-more">
                  Learn More About Angelo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get answers to common questions about buying and selling real estate in Montreal
            </p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                What areas of Montreal do you serve?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                I serve all areas of Montreal and the surrounding regions, including Downtown, Old Montreal, Westmount, Outremont, Plateau Mont-Royal, Mile End, and more. My extensive knowledge of each neighborhood helps me guide you to the perfect location for your needs.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How long does it typically take to buy a home?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                The timeline varies depending on market conditions and your specific situation. On average, the process takes 2-3 months from starting your search to closing. This includes property viewings, making an offer, negotiating, home inspection, and finalizing financing. I work efficiently to ensure a smooth and timely process.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                What should I look for when viewing a property?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Beyond the aesthetics, consider the property's location, nearby amenities, natural light, storage space, and overall condition. I'll guide you through each viewing, pointing out important details like the quality of construction, potential renovation needs, and any red flags. It's also important to think about your long-term needs and how the property fits your lifestyle.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Do I need a pre-approved mortgage before house hunting?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                While not mandatory, getting pre-approved for a mortgage is highly recommended. It gives you a clear understanding of your budget, makes you a more attractive buyer to sellers, and speeds up the closing process once you find your dream home. I can connect you with trusted mortgage professionals if needed.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                What are the costs involved in buying a property?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Beyond the purchase price, budget for closing costs (typically 1.5-4% of the purchase price), which include notary fees, land transfer taxes, home inspection, and moving expenses. If purchasing a condo, also consider monthly condo fees. I'll provide a detailed breakdown of all expected costs early in the process so there are no surprises.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How do you determine the right listing price for my property?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                I conduct a comprehensive market analysis, examining recent sales of comparable properties in your neighborhood, current market trends, your property's unique features, and its condition. This data-driven approach ensures your property is competitively priced to attract serious buyers while maximizing your return.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                What documents do I need to sell my property?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                You'll need your property title, recent tax bills, condo documents (if applicable), mortgage information, and any relevant warranties or inspection reports. I'll provide you with a complete checklist and help you gather everything needed to ensure a smooth transaction.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="border border-card-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How is your commission structured?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                My commission is competitive with industry standards and is only paid upon successful closing of the sale. The exact rate depends on the property value and services required. I'm happy to discuss this in detail during our initial consultation to ensure complete transparency.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Find Your Dream Home</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to start your real estate journey? Get in touch and let's discuss how I can help you achieve your goals.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
