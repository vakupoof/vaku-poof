import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { Lineup } from '@/components/sections/Lineup';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Explore } from '@/components/sections/Explore';
import { WaterTest } from '@/components/sections/WaterTest';
import { Details } from '@/components/sections/Details';
import { HowTo } from '@/components/sections/HowTo';
import { Catalog } from '@/components/sections/Catalog';
import { Specs } from '@/components/sections/Specs';
import { Waitlist } from '@/components/sections/Waitlist';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Lineup />
        <BeforeAfter />
        <HowTo />
        <Explore />
        <WaterTest />
        <Details />
        <Catalog />
        <Specs />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
