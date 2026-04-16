import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-20"
    >
      <h2 className="text-3xl font-bold mb-6">About Me</h2>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-gray-300">
        I am a React developer passionate about building clean, modern and
        responsive web applications with great user experience.
      </div>
    </motion.section>
  );
}