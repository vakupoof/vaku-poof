import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { ZipperNote } from '@/components/sections/ZipperNote';
import { WaterTest } from '@/components/sections/WaterTest';
import { DetailsHeading } from '@/components/sections/DetailsHeading';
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
        <HowTo />
        <Specs />
        <Catalog />
        <DetailsHeading />
        <Details />
        <WaterTest />
        <ZipperNote />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
