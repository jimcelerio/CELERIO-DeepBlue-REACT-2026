import { useState } from "react";
import { Waves, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Marine Life", href: "#marine-life" },
    { name: "Conservation", href: "#conservation" },
    { name: "Expeditions", href: "#expeditions" },
    { name: "About Us", href: "#about" },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">

          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("#hero")}>
            <div className="bg-primary p-1.5 rounded-full">
              <Waves size={20} className="text-white" />
            </div>
            <span className="text-lg font-semibold text-text-primary font-heading">DeepBlue</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(function (link) {
              return (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm text-text-secondary hover:text-primary transition duration-300"
                >
                  {link.name}
                </button>
              );
            })}
            <button
              onClick={() => scrollToSection("#newsletter")}
              className="bg-primary text-white text-sm px-5 py-2 rounded-full hover:bg-primary-dark transition duration-300"
            >
              Subscribe
            </button>
          </div>

          <button
            className="md:hidden text-text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t border-gray-100">
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map(function (link) {
                return (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className="text-text-secondary hover:text-primary text-left text-base transition duration-300"
                  >
                    {link.name}
                  </button>
                );
              })}
              <button
                onClick={() => scrollToSection("#newsletter")}
                className="bg-primary text-white text-sm px-5 py-2.5 rounded-full hover:bg-primary-dark transition duration-300 text-center"
              >
                Subscribe
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
