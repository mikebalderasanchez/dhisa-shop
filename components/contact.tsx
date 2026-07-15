"use client";

import {
  MapPin,
  Phone,
  Mail,
  Send,
  User,
  AtSign,
  MessageSquare,
  Briefcase,
  Smartphone,
  Check,
  LucideIcon,
  Loader,
} from "lucide-react";
import { ReactNode, useState } from "react";
import { FacebookIcon, InstagramIcon } from "./social-icons";
import { send } from "@/lib/send";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("Cotización");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = async () => {
    try {
      setLoading(true);
      setError("");

      if (!name) return setError("Por favor, ingresa tu nombre.");
      if (!email) return setError("Por favor, ingresa tu correo electrónico.");
      if (!message) return setError("Por favor, ingresa un mensaje.");
      if (!company) return setError("Por favor, ingresa tu empresa.");
      if (!phone) return setError("Por favor, ingresa tu teléfono.");

      const response = await send(email, message, name, phone, reason, company);

      if (!response.success) {
        setError(
          response.message ||
            "Error al enviar el correo. Por favor, inténtalo de nuevo.",
        );
        return;
      }

      setSuccess(true);
    } catch {
      setError(
        "Ocurrió un error inesperado al enviar la solicitud. Por favor, inténtalo de nuevo.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-slate-50 relative font-sans" id="contacto">
      <div className="absolute inset-0 pointer-events-none select-none opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-0 bg-white rounded-2xl shadow-2xl shadow-slate-200 overflow-hidden border border-slate-100">
          <div className="lg:col-span-5 bg-[#0f172a] text-white p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="relative z-10">
              <div className="mb-8">
                <span className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-2 block">
                  Información Corporativa
                </span>
                <h3 className="text-3xl font-bold text-white mb-2">
                  Hablemos de Negocios.
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Nuestros ingenieros están listos para asesorarle con
                  soluciones a medida para su planta.
                </p>
              </div>

              <div className="space-y-8 mt-8">
                <ContactInfoBlock
                  icon={MapPin}
                  title="Oficinas Centrales"
                  content="Cerro de Mendiola 803, Las Americas III, 76121 Santiago de Querétaro, Qro."
                />
                <ContactInfoBlock
                  icon={Phone}
                  title="Línea Directa"
                  content="+52 442 264 5910"
                  sub="Soporte y Ventas"
                />
                <ContactInfoBlock
                  icon={Mail}
                  title="Correo Electrónico"
                  content="ventas@dhisa.com.mx"
                />
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-8 border-t border-slate-700/50 flex gap-4">
              <SocialIcon
                icon={<FacebookIcon size={18} />}
                link="https://www.facebook.com/profile.php?id=100063662936712"
              />
              <SocialIcon
                icon={<InstagramIcon size={18} />}
                link="https://www.instagram.com/dhisamx"
              />
            </div>
          </div>

          <div className="lg:col-span-7 p-10 lg:p-14 bg-white">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-800">
                Envíenos un Mensaje
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                Responderemos a su solicitud en menos de 24 horas hábiles.
              </p>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <InputField
                  label="Nombre Completo"
                  placeholder="Ej. Ing. Juan Pérez"
                  icon={User}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <InputField
                  label="Empresa / Organización"
                  placeholder="Ej. Manufacturas de Querétaro"
                  icon={Briefcase}
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <InputField
                  label="Correo Corporativo"
                  placeholder="juan@empresa.com"
                  icon={AtSign}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <InputField
                  label="Teléfono Móvil"
                  placeholder="+52 442 000 0000"
                  icon={Smartphone}
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 block">
                  ¿Cómo podemos ayudarle?
                </label>
                <div className="flex flex-wrap gap-3">
                  <RadioPill
                    label="Cotización"
                    name="type"
                    defaultChecked
                    value="cotizacion"
                    onChange={() => setReason("Cotización")}
                  />
                  <RadioPill
                    label="Soporte"
                    name="type"
                    value="soporte"
                    onChange={() => setReason("Soporte")}
                  />
                  <RadioPill
                    label="Otro"
                    name="type"
                    value="otro"
                    onChange={() => setReason("Otro")}
                  />
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="text-sm font-bold text-slate-700">
                  Detalle del Requerimiento
                </label>
                <div className="relative">
                  <textarea
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 pl-12 text-sm text-slate-700 font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none placeholder-slate-400"
                    placeholder="Describa los productos, SKUs o servicios que necesita..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2 text-sm text-red-600">{error}</div>

              {success && (
                // Se envio tu correo
                <div className="pt-4 flex items-center justify-end">
                  <div className="bg-green-700 text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-wide hover:bg-green-800 hover:shadow-lg hover:shadow-green-900/20 hover:-translate-y-0.5 transition-all flex items-center gap-3">
                    <Check size={18} />
                    <span>Se envio tu correo</span>
                  </div>
                </div>
              )}

              {!success && (
                <div className="pt-4 flex items-center justify-end">
                  <button
                    onClick={sendEmail}
                    className="bg-blue-700 text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-wide hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-900/20 hover:-translate-y-0.5 transition-all flex items-center gap-3 cursor-pointer"
                    type="button"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        Enviando...{" "}
                        <Loader size={18} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Enviando... <Send size={18} />
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoBlock({
  icon: Icon,
  title,
  content,
  sub,
}: {
  icon: LucideIcon;
  title: string;
  content: string;
  sub?: string;
}) {
  return (
    <div className="flex gap-5 items-start group">
      <div className="bg-white/5 border border-white/10 p-3 rounded-xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-all duration-300 shadow-lg shadow-black/10">
        <Icon size={22} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 group-hover:text-blue-200 transition-colors">
          {title}
        </p>
        <p className="text-white font-semibold text-lg leading-snug">
          {content}
        </p>
        {sub && <p className="text-slate-400 text-sm mt-1">{sub}</p>}
      </div>
    </div>
  );
}

function InputField({
  label,
  placeholder,
  icon: Icon,
  type,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  icon: LucideIcon;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="space-y-2 group">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide group-focus-within:text-blue-600 transition-colors ml-1">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors pointer-events-none">
          <Icon size={20} />
        </div>

        <input
          type={type}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3.5 pl-12 pr-4 text-sm text-slate-800 font-medium placeholder-slate-400 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
}

function RadioPill({
  label,
  name,
  defaultChecked,
  value,
  onChange,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="cursor-pointer relative">
      <input
        type="radio"
        name={name}
        className="peer sr-only"
        defaultChecked={defaultChecked}
        value={value}
        onChange={onChange}
      />
      <div className="px-5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-500 transition-all peer-checked:bg-blue-50 peer-checked:text-blue-700 peer-checked:border-blue-200 peer-checked:shadow-sm hover:bg-slate-100 flex items-center gap-2">
        {/* Checkmark oculto que aparece al seleccionar */}
        <span className="w-0 overflow-hidden transition-all duration-300 peer-checked:w-4">
          <Check size={14} className="opacity-0 peer-checked:opacity-100" />
        </span>
        {label}
      </div>
    </label>
  );
}

function SocialIcon({ icon: icon, link }: { icon: ReactNode; link: string }) {
  return (
    <a
      href={link}
      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white hover:text-blue-900 transition-all"
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
}
