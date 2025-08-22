import { Button } from "@/components/ui/button";
import { ArrowRight, Anchor } from "lucide-react";
import heroImage from "@/assets/hero-indian-goods.jpg";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-b from-maritime-coastal-mist to-background py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-accent">
                <Anchor className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">
                  Authentic Indian Crafts
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-primary leading-tight">
                Exquisite
                <span className="block text-accent">Indian Goods</span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Discover our handcrafted collection of premium Indian goods. 
                Each piece captures the rich heritage and artistry of Indian craftsmanship.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="maritime" size="lg" className="group">
                Shop Collection
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="maritime-outline" size="lg">
                View Catalog
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Unique Pieces</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25+</div>
                <div className="text-sm text-muted-foreground">Years Crafting</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Countries Shipped</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-[var(--shadow-maritime)]">
              <img
                src={heroImage}
                alt="Premium Indian handicrafts and traditional goods collection"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute top-6 right-6 bg-maritime-gold text-maritime-ocean-deep px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
              Premium Quality
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;