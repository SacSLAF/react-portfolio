import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Portfolio Website",
    desc: "Modern React UI with clean design system",
    img: "/projects/p1.png",
  },
  {
    title: "E-Commerce UI",
    desc: "High-performance shopping experience",
    img: "/projects/p2.png",
  },
  {
    title: "Dashboard App",
    desc: "Analytics UI with real-time insights",
    img: "/projects/p3.png",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >

      {/* BACKGROUND SLIDES */}
      <div className="absolute inset-0 overflow-hidden">

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.9 }}
          >

            <img
              src={slides[index].img}
              className="w-full h-full object-cover object-center"
              alt="slide"
            />

            <div className="absolute inset-0 bg-black/60"></div>

          </motion.div>
        </AnimatePresence>

      </div>

      {/* CENTER CONTENT CONTAINER (FIXED) */}
      <div className="relative z-10 max-w-4xl px-6 text-center">

        <motion.h1
          key={slides[index].title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-white"
        >
          {slides[index].title}
        </motion.h1>

        <motion.p
          key={slides[index].desc}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 mt-4 text-lg"
        >
          {slides[index].desc}
        </motion.p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg">
            View Projects
          </a>

          <a className="px-6 py-3 border border-gray-400 hover:border-cyan-400 rounded-lg">
            Contact Me
          </a>
        </div>

      </div>

      {/* DOT NAVIGATION */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-cyan-400" : "w-2 bg-gray-500"
              }`}
          />
        ))}
      </div>

    </section>
  );
}