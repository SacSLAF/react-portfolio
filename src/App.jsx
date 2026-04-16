import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">

      <Navbar />

      {/* FULL WIDTH HERO (IMPORTANT FIX) */}
      <Hero />

      {/* CONTAINED CONTENT */}
      <main className="max-w-6xl mx-auto px-6">
        <Projects />
        <About />
        <Contact />
      </main>

      <footer className="text-center text-gray-500 py-10 text-sm">
        © {new Date().getFullYear()} Your Name. Built with React + Tailwind.
      </footer>

    </div>
  );
}

export default App;