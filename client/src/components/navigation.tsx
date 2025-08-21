import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./logo";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-sm fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Logo variant="full" className="h-8 w-auto" />
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("solution")}
              className="text-brand-gray hover:text-brand-blue transition-colors font-medium"
              data-testid="nav-solution"
            >
              วิธีการทำงาน
            </button>
            <button 
              onClick={() => scrollToSection("benefits")}
              className="text-brand-gray hover:text-brand-blue transition-colors font-medium"
              data-testid="nav-benefits"
            >
              ผลประโยชน์
            </button>
            <button 
              onClick={() => scrollToSection("process")}
              className="text-brand-gray hover:text-brand-blue transition-colors font-medium"
              data-testid="nav-process"
            >
              ขั้นตอน
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-brand text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
              data-testid="nav-contact"
            >
              ติดต่อเรา
            </Button>
          </nav>
          
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMenuOpen ? (
              <X className="text-brand-gray text-xl" />
            ) : (
              <Menu className="text-brand-gray text-xl" />
            )}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-fade-in">
            <div className="space-y-4">
              <button 
                onClick={() => scrollToSection("solution")}
                className="block text-brand-gray hover:text-brand-blue transition-colors font-medium"
                data-testid="mobile-nav-solution"
              >
                วิธีการทำงาน
              </button>
              <button 
                onClick={() => scrollToSection("benefits")}
                className="block text-brand-gray hover:text-brand-blue transition-colors font-medium"
                data-testid="mobile-nav-benefits"
              >
                ผลประโยชน์
              </button>
              <button 
                onClick={() => scrollToSection("process")}
                className="block text-brand-gray hover:text-brand-blue transition-colors font-medium"
                data-testid="mobile-nav-process"
              >
                ขั้นตอน
              </button>
              <Button 
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-brand text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 w-full"
                data-testid="mobile-nav-contact"
              >
                ติดต่อเรา
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
