import { Waves } from "lucide-react";

const Footer = () => {
  const exploreLinks = [
    { name: "Marine Life", href: "#marine-life" },
    { name: "Conservation", href: "#conservation" },
    { name: "Expeditions", href: "#expeditions" },
    { name: "About Us", href: "#about" },
  ];

  const connectLinks = [
    { name: "Contact", href: "#" },
    { name: "Write for Us", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-1.5 rounded-full">
                <Waves size={18} className="text-white" />
              </div>
              <span className="text-lg font-semibold text-white font-heading">
                DeepBlue
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Dedicated to exploring and preserving the wonders of our oceans.
              Educate, inspire, protect.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Explore</h4>
            <ul className="space-y-2">
              {exploreLinks.map(function (link) {
                return (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-500 text-sm hover:text-primary transition duration-300"
                    >
                      {link.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              {connectLinks.map(function (link) {
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-500 text-sm hover:text-primary transition duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            &copy; 2026 DeepBlue Blog. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Made with <span className="text-blue-400">&hearts;</span> for the
            Ocean
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
