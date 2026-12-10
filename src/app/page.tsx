import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Patterns } from "@/components/Patterns";
import { UxCases } from "@/components/UxCases";

export default function Home() {
  return (
    <>
      <Patterns />
      <main>
        <Hero />
        <About />
        <UxCases />
      </main>
      <Footer />
    </>
  );
}
