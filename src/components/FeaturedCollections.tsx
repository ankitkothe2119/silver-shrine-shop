import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star } from "lucide-react";
import yachtStatue from "@/assets/silver-yacht-statue.jpg";
import sailboatStatue from "@/assets/silver-sailboat-statue.jpg";
import anchorStatue from "@/assets/silver-anchor-statue.jpg";

const FeaturedCollections = () => {
  const collections = [
    {
      title: "Luxury Yachts",
      description: "Elegant yacht sculptures capturing the essence of modern sailing",
      image: yachtStatue,
      price: "$289",
      originalPrice: "$389",
      badge: "Bestseller",
      badgeVariant: "default" as const
    },
    {
      title: "Classic Sailboats", 
      description: "Traditional sailboat designs with intricate detail work",
      image: sailboatStatue,
      price: "$189",
      badge: "New",
      badgeVariant: "secondary" as const
    },
    {
      title: "Maritime Anchors",
      description: "Symbol of strength and stability in nautical tradition",
      image: anchorStatue,
      price: "$159",
      badge: "Limited",
      badgeVariant: "destructive" as const
    }
  ];

  const categories = [
    { name: "Racing Yachts", count: 24, trending: true },
    { name: "Historic Ships", count: 18, trending: false },
    { name: "Modern Designs", count: 31, trending: true },
    { name: "Compass Collection", count: 12, trending: false },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-accent mb-4">
            <Star className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">
              Featured Collections
            </span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-4">
            Handcrafted Maritime Excellence
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each statue is meticulously crafted by skilled artisans, bringing the spirit 
            of the sea into your home or office.
          </p>
        </div>

        {/* Featured Products Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {collections.map((item, index) => (
            <Card key={index} className="group overflow-hidden border-border hover:shadow-[var(--shadow-card)] transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge 
                  variant={item.badgeVariant}
                  className="absolute top-4 left-4"
                >
                  {item.badge}
                </Badge>
                {item.originalPrice && (
                  <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-2 py-1 rounded text-sm font-medium">
                    Save ${parseInt(item.originalPrice.substring(1)) - parseInt(item.price.substring(1))}
                  </div>
                )}
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">{item.price}</span>
                    {item.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">{item.originalPrice}</span>
                    )}
                  </div>
                  
                  <Button variant="maritime-outline" size="sm" className="group">
                    View Details
                    <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-[var(--shadow-card)] transition-all duration-300 cursor-pointer group">
              <CardContent className="p-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-primary group-hover:text-accent transition-colors">
                    {category.name}
                  </h4>
                  {category.trending && (
                    <Badge variant="secondary" className="text-xs">
                      Trending
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {category.count} pieces available
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="maritime" size="lg">
            View All Collections
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;