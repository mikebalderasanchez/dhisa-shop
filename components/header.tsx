"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./logo";
import { CartIcon } from "./shop/cart-icon";
import { FavoritesIcon } from "./shop/favorites-icon";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Productos", href: "/tienda" },
  { name: "Marcas", href: "/#marcas" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Contacto", href: "/#contacto" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md py-4">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-black text-2xl tracking-tight text-dhisa-dark"
        >
          <Logo size={130} />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-gray-600 hover:text-dhisa-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <FavoritesIcon />
          <CartIcon />
          <Link
            href="/tienda"
            className="px-6 py-2.5 text-sm font-bold rounded-full bg-dhisa-primary text-white hover:bg-dhisa-dark transition-all shadow-lg shadow-blue-500/20"
          >
            Comprar Ahora
          </Link>
        </nav>

        <div className="flex md:hidden items-center gap-4">
          <FavoritesIcon />
          <CartIcon />
          <button
            className="text-dhisa-dark"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-18 left-0 w-full h-[calc(100vh-72px)] bg-white flex flex-col items-center justify-start pt-20 gap-8 md:hidden border-t border-gray-100"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold text-dhisa-dark"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/favoritos"
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold text-dhisa-dark"
              >
                Favoritos
              </Link>
              <Link
                href="/carrito"
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold text-dhisa-dark"
              >
                Carrito
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
