import { Capabilities } from "@/components/Capabilities";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Spine } from "@/components/Spine";
import { Studio } from "@/components/Studio";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="lg:flex">
        <Spine />
        <div className="min-w-0 flex-1">
          <Header />
          <main id="main">
            <Hero />
            <Studio />
            <Capabilities />
            <Work />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
