import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6">About Me</h2>
      <p className="text-lg text-gray-700 mb-10">
        My name is Areeba. I love coding and creating beautiful, functional, and responsive websites.
        Skilled in React, Next.js, and TailwindCSS, I aim to deliver great user experiences.
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        <Image src="/c.jpg" alt="About 1" width={500} height={350} className="rounded-xl shadow-lg" />
        <Image src="/d.jpg" alt="About 2" width={500} height={350} className="rounded-xl shadow-lg" />
      </div>
    </main>
  );
}
