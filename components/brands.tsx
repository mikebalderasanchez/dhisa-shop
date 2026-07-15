import { Brand, brands } from "@/lib/brands";
import Image from "next/image";

export function Brands() {
  return (
    <section
      className="pb-16 pt-28 bg-white border-b border-gray-100"
      id="marcas"
    >
      <div className="container mx-auto px-4 mb-8 text-center">
        <p className="text-sm font-semibold text-dhisa-primary uppercase tracking-wider mb-2">
          Calidad Certificada
        </p>
        <h3 className="text-2xl font-bold text-dhisa-dark">
          Trabajamos con las mejores marcas del mercado
        </h3>
      </div>

      <div className="relative w-full overflow-hidden mask-gradient">
        <div className="absolute inset-0 z-10 pointer-events-none bg-linear-to-r from-white via-transparent to-white w-full h-full" />

        <div className="flex w-max animate-scroll hover:paused">
          <div className="flex items-center gap-16 px-8">
            {brands.map((brand, index) => (
              <LogoItem key={`brand-1-${index}`} brand={brand} />
            ))}
          </div>

          <div className="flex items-center gap-16 px-8">
            {brands.map((brand, index) => (
              <LogoItem key={`brand-2-${index}`} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoItem({ brand }: { brand: Brand }) {
  return (
    <div className="relative w-32 h-32 flex items-center justify-center group cursor-pointer">
      <div className="relative w-full h-full opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
        <div className="flex items-center justify-center w-full h-full text-xl font-bold text-gray-400 group-hover:text-dhisa-primary">
          <Image
            src={brand.path}
            alt={brand.name}
            width={120}
            height={120}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
