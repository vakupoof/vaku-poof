import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { ZipperNote } from '@/components/sections/ZipperNote';
import { WaterTest } from '@/components/sections/WaterTest';
import { DetailsHeading } from '@/components/sections/DetailsHeading';
import { Details } from '@/components/sections/Details';
import { HowTo } from '@/components/sections/HowTo';
import { Catalog } from '@/components/sections/Catalog';
import { Specs } from '@/components/sections/Specs';
import { Reviews } from '@/components/sections/Reviews';
import { Delivery } from '@/components/sections/Delivery';
import { Contacts } from '@/components/sections/Contacts';
import { Footer } from '@/components/sections/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';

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
        <Reviews />
        <Delivery />
        <Contacts />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
