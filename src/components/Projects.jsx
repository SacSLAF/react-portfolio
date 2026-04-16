const projects = [
  {
    title: "Portfolio Website",
    desc: "Modern responsive portfolio using React + Tailwind",
  },
  {
    title: "E-Commerce UI",
    desc: "Frontend design for online store with clean UX",
  },
  {
    title: "Dashboard App",
    desc: "Analytics dashboard with charts and data views",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">

      <h2 className="text-3xl font-bold mb-10">
        Projects
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6
                       hover:border-cyan-500 transition duration-300"
          >
            <h3 className="text-cyan-400 font-semibold text-lg">
              {p.title}
            </h3>

            <p className="text-gray-400 mt-2">
              {p.desc}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}