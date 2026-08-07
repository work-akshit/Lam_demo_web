import Hero from "@/components/sections/Hero";
import NightCare from "@/components/sections/NightCare";
import AppShowcase from "@/components/sections/AppShowcase";
import CtaBand from "@/components/sections/CtaBand";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <NightCare />
      <AppShowcase />
      <CtaBand />
    </main>
  );
}
