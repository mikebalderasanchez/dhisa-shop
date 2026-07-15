"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { ReactNode } from "react";
import { FacebookIcon, InstagramIcon } from "./social-icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-400 relative font-sans overflow-hidden border-t border-slate-800">
      <div className="absolute inset-0 pointer-events-none select-none opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="col-span-3 space-y-6">
            <div className="mb-4">
              <Link
                href="/"
                className="flex items-center gap-2 font-black text-2xl tracking-tight text-dhisa-dark mb-4"
              >
                <Logo size={130} white />
              </Link>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                DHISA DISTRIBUIDORA DE HERRAMIENTAS INDUSTRIALES
              </p>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Distribución de herramientas de corte, maquinaria y equipos de
              medición para la industria metalmecánica.
            </p>

            <div className="flex gap-4 pt-2">
              <SocialLink
                href="https://www.facebook.com/profile.php?id=100063662936712"
                icon={<FacebookIcon size={18} />}
              />
              <SocialLink
                href="https://www.instagram.com/dhisamx"
                icon={<InstagramIcon size={18} />}
              />
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Tienda
            </h4>
            <ul className="space-y-3 text-sm">
              <FooterLink href="/tienda">Catálogo</FooterLink>
              <FooterLink href="/tienda?categoria=carburo">Carburo</FooterLink>
              <FooterLink href="/tienda?categoria=corte-hss">
                Corte HSS
              </FooterLink>
              <FooterLink href="/tienda?categoria=medicion">Medición</FooterLink>
              <FooterLink href="/favoritos">Favoritos</FooterLink>
              <FooterLink href="/carrito">Carrito</FooterLink>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Empresa
            </h4>
            <ul className="space-y-3 text-sm">
              <FooterLink href="/nosotros">Nosotros</FooterLink>
              <FooterLink href="/devoluciones">Devoluciones</FooterLink>
              <FooterLink href="/#contacto">Contacto</FooterLink>
              <FooterLink href="/#ubicacion">Ubicación</FooterLink>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-slate-500 font-medium">
            © {currentYear} DHISA Distribuidora de Herramientas Industriales
            S.A. de C.V. Todos los derechos reservados.
          </div>
          <p className="text-[10px] text-slate-600 uppercase tracking-wider">
            Simulador de tienda en línea
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="hover:text-blue-400 hover:pl-1 transition-all duration-300 flex items-center gap-2 group"
      >
        <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-300 h-px bg-blue-500"></span>
        {children}
      </Link>
    </li>
  );
}

function SocialLink({ href, icon }: { href: string; icon: ReactNode }) {
  return (
    <a
      href={href}
      className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
}
