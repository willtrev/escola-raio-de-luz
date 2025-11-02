import { Activities } from "@/components/Activities";
import { Education } from "@/components/Education";
import { Family } from "@/components/Family";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Instagram } from "@/components/Instagram";
import { Map } from "@/components/Map";
import { PedagogicalProposal } from "@/components/PedagogicalProposal";
import { School } from "@/components/School";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <School />
      <PedagogicalProposal />
      <Activities />
      <Education />
      <Instagram />
      <Family />
      <Map />
      <Footer />
    </main>
  );
}
