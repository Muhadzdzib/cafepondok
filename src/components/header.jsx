import React, { useState, useEffect, useRef } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);

  const menus = [
    { label: "Stories", link: "stories" },
    { label: "Menu", link: "menu" },
    { label: "Gallery", link: "gallery" },
    { label: "Contact Us", link: "contact" },
  ];

  // Scrollspy effect
  useEffect(() => {
    const handleScroll = () => {
      // Scrollspy
      const sections = menus
        .filter((menu) => menu.link !== "#")
        .map((menu) => document.getElementById(menu.link));
      for (let section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom >= 80) {
            setActiveSection(section.id);
            break;
          }
        }
      }

      // Show/hide header on scroll
      if (window.scrollY < 10) {
        setShowHeader(true);
        lastScrollY.current = window.scrollY;
        return;
      }
      if (window.scrollY < lastScrollY.current) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
      }
      lastScrollY.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-400000 transition-transform duration-300 ${
        showHeader ? "translate-y-0" : "-translate-y-full "
      } bg-white/30 backdrop-blur-md`}
      style={{
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <div className="flex justify-between items-center px-8 py-4 relative font-antic text-[#552729]">
        {/* Logo */}
        <div className="font-bold text-4xl">
          Cafe <span className="text-xl">Pondok Cinta</span>{" "}
        </div>
        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {menus.map((menu, idx) => (
            <a
              key={idx}
              href={menu.link !== "#" ? `#${menu.link}` : "#"}
              className={`relative pb-1 font-medium transition border-t-2 ${
                activeSection === menu.link
                  ? "border-[#552729] text-[#552729]"
                  : "border-transparent text-[#552729] hover:border-[#552729]"
              }`}
            >
              {menu.label}
            </a>
          ))}
        </nav>
        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-7 h-1 bg-[#552729] rounded"></span>
          <span className="block w-7 h-1 bg-[#552729] rounded"></span>
          <span className="block w-7 h-1 bg-[#552729] rounded"></span>
        </button>
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-full right-0 w-48 bg-white/80 backdrop-blur-md shadow-md rounded-b z-20 flex flex-col py-4 px-6 md:hidden animate-fade-in">
            {menus.map((menu, idx) => (
              <a
                key={idx}
                href={menu.link !== "#" ? `#${menu.link}` : "#"}
                className={`py-2 font-medium transition ${
                  activeSection === menu.link
                    ? "text-[#552729]"
                    : "text-gray-800 hover:text-[#09DCD5]"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {menu.label}
              </a>
            ))}
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setLang("Ind")}
                className={`px-3 py-1 rounded ${
                  lang === "Ind" ? "bg-gray-900 text-white" : "text-gray-900"
                }`}
              >
                Ind
              </button>
              <button
                onClick={() => setLang("Eng")}
                className={`px-3 py-1 rounded ${
                  lang === "Eng" ? "bg-gray-900 text-white" : "text-gray-900"
                }`}
              >
                Eng
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
