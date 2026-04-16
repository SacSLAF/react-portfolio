export default function Contact() {
  return (
    <section id="contact" className="py-20">

      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <p className="text-gray-300 mb-4">
          Let’s work together — feel free to reach out.
        </p>

        <a
          href="mailto:youremail@example.com"
          className="text-cyan-400 hover:underline"
        >
          youremail@example.com
        </a>

      </div>

    </section>
  );
}