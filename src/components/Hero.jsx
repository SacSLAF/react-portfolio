export default function Hero() {
  return (
    <section id="hero" className="py-28 text-center">

      <h1 className="text-4xl md:text-6xl font-bold leading-tight">
        Hi, I’m <span className="text-cyan-400">Your Name</span>
      </h1>

      <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
        I build fast, responsive and modern web applications using React and Tailwind CSS.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
        <a href="#projects"
           className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-medium">
          View Projects
        </a>

        <a href="#contact"
           className="px-6 py-3 border border-gray-600 rounded-lg hover:border-cyan-400">
          Contact Me
        </a>
      </div>

    </section>
  );
}