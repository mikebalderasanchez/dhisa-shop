"use client";

import {
  MapPin,
  Navigation,
  Phone,
  Copy,
  ExternalLink,
  Globe,
  CheckCircle2,
} from "lucide-react";

export function Location() {
  const handleCopyAddress = () => {
    navigator.clipboard.writeText(
      "Cerro de Mendiola 803, Las Americas III, 76121 Santiago de Querétaro, Qro.",
    );
    // TODO - Toast notification
  };

  return (
    <section
      className="py-24 bg-white relative font-sans border-t border-slate-100"
      id="ubicacion"
    >
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 pb-8">
          <div>
            <span className="flex items-center gap-2 text-blue-700 font-bold text-xs uppercase tracking-widest mb-2">
              <Globe size={14} /> Cobertura Nacional
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-none">
              Ubicación{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-700 to-cyan-600">
                Estratégica
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Nuestra ubicación nos permite una{" "}
              <span className="font-bold text-slate-900">rapida conexión</span>{" "}
              con las principales zonas industriales en Querétaro y sus
              alrededores.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-0 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50">
          <div className="lg:col-span-4 p-10 flex flex-col justify-between bg-white relative z-10">
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2">
                <MapPin className="text-blue-600" /> Sede Corporativa
              </h3>

              <div className="space-y-8">
                <div className="relative group">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Dirección Física
                  </p>
                  <p className="text-slate-900 font-medium leading-relaxed">
                    Cerro de mendiola #803.
                    <br />
                    Las Americas III.
                    <br />
                    Santiago de Querétaro, Qro. CP 76121.
                  </p>
                  <button
                    onClick={handleCopyAddress}
                    className="mt-3 text-xs font-bold text-blue-600 flex items-center gap-1 hover:text-blue-800 transition-colors"
                  >
                    <Copy size={12} /> Copiar Dirección
                  </button>
                </div>

                {/* Bloque Horarios */}
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Horario de Operaciones
                  </p>
                  <ul className="space-y-2">
                    <li className="flex justify-between text-sm">
                      <span className="text-slate-600">Lunes - Viernes</span>
                      <span className="font-bold text-slate-900">
                        09:00 - 18:30
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Bloque Contacto Rápido */}
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Contacto Directo
                  </p>
                  <a
                    href="tel:+524421234567"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        +52 442 264 5910
                      </p>
                      <p className="text-xs text-slate-500">
                        Ventas y Soporte{" "}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs text-green-600 font-bold bg-green-50 w-fit px-3 py-1 rounded-full border border-green-100">
                <CheckCircle2 size={14} /> Estacionamiento de Carga Disponible
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 relative min-h-125 bg-slate-200 group overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1866.9847620225644!2d-100.422199!3d20.630099!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d35bbacb19e191%3A0xb6e6559bcbdd7ce!2sDhisa%20Distribuidora%20de%20Herramientas%20Industriales!5e0!3m2!1ses-419!2smx!4v1778629309988!5m2!1ses-419!2smx"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full contrast-125"
            ></iframe>

            <div className="absolute inset-0 bg-blue-900/5 pointer-events-none group-hover:opacity-0 transition-opacity duration-500" />

            <div className="absolute bottom-8 right-8 z-20">
              <a
                href="https://maps.app.goo.gl/VYbNgy1f7Dv7EeSu7" // Poner link real aquí
                target="_blank"
                className="flex items-center gap-3 bg-white text-slate-900 px-6 py-4 rounded-xl shadow-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 font-bold border border-slate-100"
              >
                <Navigation size={20} />
                <span>Trazar Ruta en Maps</span>
                <ExternalLink size={16} className="opacity-50" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
