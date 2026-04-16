import { motion } from "framer-motion";

const projects = [
  { title: "Portfolio Website", desc: "React + Tailwind portfolio" },
  { title: "E-Commerce UI", desc: "Modern shopping interface" },
  { title: "Dashboard App", desc: "Analytics UI system" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">

      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 p-6 rounded-xl
                       hover:border-cyan-500 transition"
          >
            <h3 className="text-cyan-400 font-semibold">{p.title}</h3>
            <p className="text-gray-400 mt-2">{p.desc}</p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}