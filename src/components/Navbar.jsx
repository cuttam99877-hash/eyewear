import { ChevronDown, Search, ShoppingBag } from "lucide-react";
import { menuList } from "../utilies/menuData";

function Navbar() {
  return (
    <div className="w-full">
      {/* Top Navbar - Contact Details */}
      <div className="border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-6 flex justify-end items-center gap-6 text-sm text-gray-600">
          <p>Contact: +91 9876543210</p>
          <p>Email: support@example.com</p>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="relative px-6 flex items-center justify-between border-b border-gray-200">
        {/* Logo */}
        <img src="./src/assets/logo.svg" alt="Logo" className="w-45 h-8" />

        {/* Navigation Links */}
        <ul className="flex items-center gap-8">
          {menuList.map((menu) => {
            const isSmall = menu.sections.length === 1;

            return (
              <li key={menu.title} className={`group ${isSmall ? "relative" : ""}`}>
                <button className="flex items-center gap-1 py-5 font-semibold text-sm group-hover:text-teal-600">
                  {menu.title}
                  <ChevronDown size={18} className="group-hover:rotate-180 transition-transform" />
                </button>

                {/* Dropdown */}
                <div
                  className={`absolute left-0 top-full z-50 hidden group-hover:flex group-focus-within:flex justify-center gap-16 bg-white p-8 shadow-lg ${
                    isSmall ? "w-64" : "w-full"
                  }`}
                >
                  {menu.sections.map((section, index) => (
                    <div key={index}>
                      {section.heading && (
                        <h3 className="mb-4 text-sm font-bold uppercase">{section.heading}</h3>
                      )}
                      <ul className="space-y-3">
                        {section.items.map((item) => (
                          <li key={item}>
                            <a href="#" className="text-sm text-gray-700 whitespace-nowrap hover:text-teal-600">
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        {/* Icons */}
        <div className="flex gap-8">
          <Search />
          <ShoppingBag />
        </div>
      </nav>
    </div>
  );
}

export default Navbar;