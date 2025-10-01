export default function ContactPage() {
  return (
    <main className="min-h-screen px-6 py-20 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6">Contact Me</h2>
      <p className="text-gray-700 mb-8">
        I’d love to hear from you! Fill out the form below or connect with me directly through my links.
      </p>

      {/* Contact Form */}
      <form className="space-y-4 max-w-md mx-auto mb-12">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg"
        />
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
          Send Message
        </button>
      </form>

      {/* Contact Links */}
      <div className="mt-10 space-y-4">
        <a
          href="mailto:areeba@example.com"
          className="block text-indigo-600 font-medium hover:underline"
        >
          📧 Email: areebayaqoob2421gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/areeba"
          target="_blank"
          rel="noopener"
          className="block text-indigo-600 font-medium hover:underline"
        >
          💼 LinkedIn: linkedin.com/in/areeba
        </a>
        <a
          href="https://github.com/areeba"
          target="_blank"
          rel="noopener"
          className="block text-indigo-600 font-medium hover:underline"
        >
          🐙 GitHub: https://github.com/areeba2421
        </a>
      </div>
    </main>
  );
}
