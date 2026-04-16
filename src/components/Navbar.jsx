export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* IMAGE LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="logo"
            className="w-14 h-14 object-contain"
          />

          <span className="text-lg font-bold">
            HSD
          </span>
        </div>

        {/* NAV */}
        <nav className="hidden md:flex gap-6 text-gray-300 text-sm">
          <a href="#hero" className="hover:text-white">Home</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>

      </div>
    </header>
  );
}