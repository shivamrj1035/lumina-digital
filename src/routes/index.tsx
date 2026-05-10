import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Products } from "@/components/site/Products";
import { WhyUs } from "@/components/site/WhyUs";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { TechStack } from "@/components/site/TechStack";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { CursorGlow } from "@/components/site/CursorGlow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexora — Future-Ready Digital Experiences" },
      { name: "description", content: "Nexora is an IT studio engineering web, mobile, AI and cloud products with cinematic design and production-grade architecture." },
      { property: "og:title", content: "Nexora — Future-Ready Digital Experiences" },
      { property: "og:description", content: "Web, mobile, AI and cloud products engineered for ambitious teams." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <CursorGlow />
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <WhyUs />
      <Process />
      <Testimonials />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  );
}
