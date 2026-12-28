
import { useState } from "react";

function Link({ to, children, className, onClick }) {
  return (
    <span
      onClick={() => {
        window.location.assign(to);
        onClick?.();
      }}
      className={`cursor-pointer ${className || ""}`}
    >
      {children}
    </span>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", to: "/" },
    { name: "Explore", to: "/explore" },
    { name: "Profile", to: "/profile" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">

          <Link
            to="/"
            className="text-3xl font-black tracking-wider text-white"
          >
            ANIME<span className="text-red-500">X</span>
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="text-gray-300 font-medium hover:text-red-500 transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-white hover:text-red-500 transition">
              Sign In
            </button>

            <button className="px-6 py-2.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition">
              Get Started
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-3xl"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden flex flex-col gap-5 pb-6 pt-3 border-t border-white/10">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-red-500 transition"
              >
                {link.name}
              </Link>
            ))}

            <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
