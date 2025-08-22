import { Search, ShoppingCart, User, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useCart } from "@/contexts/CartContext";
import CartDrawer from "@/components/CartDrawer";

const Header = () => {
  const { getTotalItems } = useCart();
  const navigationItems = [
    {
      title: "Home Decor",
      items: ["Brass Items", "Wall Art", "Lamps & Lighting", "Traditional Decor"]
    },
    {
      title: "Textiles",
      items: ["Silk Scarves", "Traditional Fabrics", "Embroidered Items", "Handwoven Textiles"]
    },
    {
      title: "Jewelry",
      items: ["Traditional Jewelry", "Modern Designs", "Wedding Collection", "Silver Jewelry"]
    },
    {
      title: "Handicrafts",
      items: ["Wooden Items", "Pottery", "Metal Crafts", "Handmade Art"]
    },
    {
      title: "Gifts",
      items: ["Festival Gifts", "Corporate Gifts", "Wedding Gifts", "Special Occasions"]
    }
  ];

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 text-center text-sm">
          Free Shipping on Orders Over ₹5,000 | Authentic Indian Craftsmanship
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">
              Silver <span className="text-accent">Shrine</span>
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search Indian goods, handicrafts, textiles..."
              className="pl-10 pr-4 py-2 w-full"
            />
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <CartDrawer>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </CartDrawer>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-4">
          <div className="hidden md:flex items-center justify-center gap-8">
            {navigationItems.map((category) => (
              <DropdownMenu key={category.title}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-foreground hover:text-accent">
                    {category.title}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-card border-border">
                  {category.items.map((item, index) => (
                    <DropdownMenuItem key={item} className="cursor-pointer hover:bg-muted">
                      {item}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;