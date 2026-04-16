import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-20"
    >
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-cyan-500 transition">
        <p className="text-gray-300 mb-3">
          Let’s build something amazing together.
        </p>

        <a href="mailto:you@example.com" className="text-cyan-400 hover:underline">
          you@example.com
        </a>
      </div>

    </motion.section>
  );
}