import { useState } from "react";

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rotate-45"></div>
          <div className="w-3 h-3 bg-blue-400 rotate-45 -ml-1"></div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <li className="hover:text-white cursor-pointer">Feature</li>
          <li className="hover:text-white cursor-pointer">Pricing & Plans</li>
        </ul>

        {/* Right Side Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <select className="bg-black text-gray-300 text-sm outline-none">
            <option>English</option>
          </select>

          <button className="border border-gray-600 px-4 py-1 rounded-md text-sm hover:bg-white hover:text-black transition">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black px-6 pb-4 space-y-4 text-gray-300">
          <p className="hover:text-white cursor-pointer">Feature</p>
          <p className="hover:text-white cursor-pointer">Pricing & Plans</p>

          <select className="w-full bg-black border border-gray-600 p-2 rounded text-sm">
            <option>English</option>
          </select>

          <button className="w-full border border-gray-600 py-2 rounded-md text-sm hover:bg-white hover:text-black transition">
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
};

export default Nav;
