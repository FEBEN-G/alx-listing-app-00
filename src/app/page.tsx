// src/app/page.tsx
import Header from "@/components/layout/Header";
import ListingCard from "@/components/ListingCard";
import { PROPERTYLISTINGSAMPLE } from "@/constants";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <section className="p-6">
        <h1 className="text-2xl font-bold mb-4 text-orange-700">Available Listings</h1>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {PROPERTYLISTINGSAMPLE.map((item, index) => (
            <ListingCard key={index} {...item} />
          ))}
        </div>
      </section>
    </main>
  );
}
