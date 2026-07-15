import { Hero } from "@/components/hero";
import { Brands } from "@/components/brands";
import { Contact } from "@/components/contact";
import { Location } from "@/components/location";
import { Services } from "@/components/services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Brands />
      <Services />
      <Contact />
      <Location />
    </main>
  );
}
