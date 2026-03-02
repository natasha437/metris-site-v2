import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { CtaBanner } from "@/components/CtaBanner";
import { PlatformIntelligence } from "@/components/PlatformIntelligence";
import { WhySwitch } from "@/components/WhySwitch";
import { Integrations } from "@/components/Integrations";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <CtaBanner />
      <PlatformIntelligence />
      <WhySwitch />
      <Integrations />
    </main>
  );
}

