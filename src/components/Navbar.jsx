import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import logoImage from '../assets/images/final.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", to: "/" },
    { name: "About Us", to: "/about" },
    { 
      name: "Service", 
      to: "#",
      dropdown: [
        { name: "Consultation By Abhijit", to: "/consultation" },
        { name: "Voice Note By Abhijit", to: "/voicenotes" },
        { name: "Numerology Consultation", to: "/numerologycon" },
        { name: "Couple Consultation", to: "/couple" },
        { name: "Affordable Solution On Call", to: "/solution" },
        { name: "Question Of Your Choice", to: "/question" },
        { name: "Numerology", to: "/numerology" },
       
      ]
    },
    { name: "Gallery", to: "/gallery" },
    { name: "Contact Us", to: "/contact" },
    { name: "Online Shop", to: "/products" },
    { name: "Blogs", to: "/blog" },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 w-full">
      <div className="w-full px-4 sm:px-6">
        <div className="flex items-center justify-between min-h-[70px]">
          {/* Logo - Pushed to the left */}
          <div className="flex-shrink-0">
            <div className="flex items-center font-bold text-[#772834] text-base sm:text-lg z-50">
              <img
                src={logoImage}
                alt="Astro ShivAurica Logo"
                className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] object-contain"
              />
              <span className="ml-2 whitespace-nowrap">Astro ShivAurica</span>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 justify-end">
            <nav>
              <ul className="flex gap-2 xl:gap-6">
                {navItems.map((item, idx) => (
                  <li key={idx} className="relative group">
                    <div className="flex items-center">
                      <Link
                        to={item.to}
                        className={`block px-2 xl:px-3 py-2 text-gray-700 hover:text-[#772834] transition-colors duration-200 text-sm xl:text-base whitespace-nowrap ${
                          item.dropdown ? 'flex items-center' : ''
                        }`}
                      >
                        {item.name}
                        {item.dropdown && <span className="ml-1 text-xs  opacity-0 group-hover:opacity-100 transition-opacity"></span>}
                      </Link>
                    </div>
                    {item.dropdown && (
                      <div className="absolute left-0 top-full mt-0 w-64 bg-white shadow-lg rounded-md py-2 z-50 hidden group-hover:block">
                        {item.dropdown.map((subItem, subIdx) => (
                          <Link
                            key={subIdx}
                            to={subItem.to}
                            className="block px-4 py-2 text-start text-sm text-gray-700 hover:bg-gray-100 whitespace-nowrap"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {/* Hamburger */}
          <button
            className="lg:hidden p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors z-50 text-start"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
  <div
    className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 z-30 lg:hidden"
    onClick={() => setIsOpen(false)}
  />
)}


      {/* Mobile Menu */}
      <nav
        className={`${
          isOpen ? "translate-x-0" : "translate-x-full"
        } fixed top-0 right-0 h-full w-[280px] bg-white shadow-2xl z-40 lg:hidden transition-transform duration-300 ease-in-out overflow-y-auto`}
      >
        <div className="pt-20 px-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <li key={idx} className="relative">
                <div className="flex items-center justify-between">
                  <Link
                    to={item.to}
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#772834] rounded-lg transition-colors duration-200 w-full"
                    onClick={() => !item.dropdown && setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.dropdown && (
                    <button 
                      className="px-2 text-gray-500"
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextElement = e.target.closest('li').querySelector('.mobile-dropdown');
                        nextElement.classList.toggle('hidden');
                      }}
                    >
                      ▼
                    </button>
                  )}
                </div>
                {item.dropdown && (
                  <ul className="mobile-dropdown pl-4 hidden">
                    {item.dropdown.map((subItem, subIdx) => (
                      <li key={subIdx}>
                        <Link
                          to={subItem.to}
                          className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                          onClick={() => setIsOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}