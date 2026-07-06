import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";
import Hero from "@/components/hero"
import FeaturedProducts from "@/components/FeaturedProducts";
import FeaturedCategories from "@/components/FeaturedCategories";
import ContactCTA from "@/components/ContactCTA";

export default function HomePage() {

  return (
    <main className="p-10">

      <Hero />
      
      <Suspense fallback={<div>Loading products...</div>}>
        <FeaturedCategories />
        <FeaturedProducts />
      </Suspense>
      <ContactCTA />
    </main>
  );
}