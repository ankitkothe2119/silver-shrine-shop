import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import brassItems from "@/assets/indian-brass-items.jpg";
import textiles from "@/assets/indian-textiles.jpg";
import jewelry from "@/assets/indian-jewelry.jpg";

const FeaturedCollections = () => {
  const { addToCart } = useCart();
  const collections = [
    {
      id: "brass-decor-1",
      title: "Brass Decor",
      description: "Handcrafted brass items with intricate traditional patterns",
      image: brassItems,
      price: "₹2,890",
      originalPrice: "₹3,890",
      badge: "Bestseller",
      badgeVariant: "default" as const
    },
    {
      id: "traditional-textiles-1",
      title: "Traditional Textiles", 
      description: "Vibrant fabrics and silk scarves with authentic Indian designs",
      image: textiles,
      price: "₹1,890",
      badge: "New",
      badgeVariant: "secondary" as const
    },
    {
      id: "indian-jewelry-1",
      title: "Indian Jewelry",
      description: "Elegant traditional jewelry pieces with exquisite craftsmanship",
      image: jewelry,
      price: "₹1,590",
      badge: "Limited",
      badgeVariant: "destructive" as const
    }
  ];

  const handleAddToCart = (item: typeof collections[0]) => {
    addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
    });
  };

  const categories = [
    { name: "Handicrafts", count: 24, trending: true },
    { name: "Home Decor", count: 18, trending: false },
    { name: "Clothing & Textiles", count: 31, trending: true },
    { name: "Jewelry & Accessories", count: 12, trending: false },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-accent mb-4">
            <Star className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">
              Featured Indian Collections
            </span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-4">
            Handcrafted Indian Excellence
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each piece is meticulously crafted by skilled Indian artisans, bringing the rich 
            cultural heritage and traditional artistry into your home.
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
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="maritime" 
                      size="sm" 
                      onClick={() => handleAddToCart(item)}
                      className="group"
                    >
                      <ShoppingCart className="h-3 w-3 mr-1" />
                      Add to Cart
                    </Button>
                    <Button variant="maritime-outline" size="sm" className="group">
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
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