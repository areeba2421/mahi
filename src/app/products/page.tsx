import Image from "next/image";

export default function ProductsPage() {
  return (
    <main className="min-h-screen px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-indigo-600 mb-12 text-center">My Products</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
          <Image src="/web.jpg" alt="Product 1" width={500} height={350} className="rounded-lg mb-4" />
          <h3 className="text-xl font-semibold">Web Design</h3>
          <p className="text-gray-600">Creative and modern web designs tailored for your brand.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
          <Image src="/dev.jpg" alt="Product 2" width={500} height={350} className="rounded-lg mb-4" />
          <h3 className="text-xl font-semibold">Web Development</h3>
          <p className="text-gray-600">Clean, fast, and responsive websites built with Next.js.</p>
        </div>
      </div>
    </main>
  );
}
