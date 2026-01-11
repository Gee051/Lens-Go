// app/shop/[id]/page.tsx (FIXED for Next.js 14+ App Router)

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { glassesData } from "@/data/glasses";

interface Props {
  params: { id: string };
}

// Generate all valid product pages at build time
export async function generateStaticParams() {
  return glassesData.map((glass) => ({
    id: glass.id,
  }));
}

// Optional: Only allow pre-generated params (recommended for static data)
export const dynamicParams = false;

export default async function ProductPage({ params }: Props) {
  // IMPORTANT: In App Router, params is a Promise in server components
  // You MUST await it when using async server components
  const { id } = await params;

  const glass = glassesData.find((g) => g.id === id);

  if (!glass) {
    notFound();
  }

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <Link href="/shop" className="inline-block mb-8 text-cyan-400 hover:text-cyan-300 transition">
          ← Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Large Image */}
          <div className="relative aspect-square bg-gray-900 rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={glass.imageUrl}
              alt={glass.name}
              fill
              priority
              className="object-contain p-12"
            />
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-black tracking-wider mb-4">
                {glass.name}
              </h1>
              <p className="text-4xl font-bold text-cyan-400 mb-6">{glass.price}</p>
              <div className="flex gap-4 text-lg">
                <span className="px-4 py-2 bg-gray-800 rounded-full">{glass.color}</span>
                <span className="px-4 py-2 bg-gray-800 rounded-full">{glass.shape}</span>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Description</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {glass.description || "Premium quality eyewear crafted for style and comfort."}
              </p>
            </div>

            <div className="pt-8">
              <Link
                href="/contact"
                className="inline-block px-10 py-5 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xl rounded-full transition transform hover:scale-105 shadow-lg"
              >
                Contact to Purchase
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Optional: SEO metadata (also needs to be async)
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const glass = glassesData.find((g) => g.id === id);

  return {
    title: glass ? `${glass.name} - Lens&Go` : "Product Not Found",
    description: glass?.description || "Premium eyewear from Lens&Go",
  };
}