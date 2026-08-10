import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";
import { StudioStatement } from "@/components/StudioStatement";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <SelectedWork />

        <Services />

        <StudioStatement />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
