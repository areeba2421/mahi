import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <h2 className="text-4xl font-bold text-indigo-600 mb-6">Welcome to Areeba’s Portfolio</h2>
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-10">
        Hi, I’m Areeba 👩‍💻 – a passionate web developer building modern apps using Next.js and TailwindCSS.
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        <Image src="/a.jpg" alt="Home 1" width={600} height={600} className="rounded-xl shadow-lg" />
        <Image src="/g.jpg" alt="Home 2" width={500} height={500} className="rounded-xl shadow-lg" />
      </div>
    </main>
  );
}
