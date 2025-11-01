import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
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
      <Map />
    </main>
  );
}
