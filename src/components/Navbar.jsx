export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-cyan-400 font-bold text-xl">
          DevPortfolio
        </h1>

        <nav className="hidden md:flex gap-6 text-sm text-gray-300">
          <a href="#hero" className="hover:text-white">Home</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>

      </div>
    </header>
  );
}