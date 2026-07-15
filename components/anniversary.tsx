"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Award, X } from "lucide-react";

export function AnniversarySplash({
  onFinishAction,
}: {
  onFinishAction: () => void;
}) {
  useEffect(() => {
    const duration = 4000;
    const animationEnd = Date.now() + duration;
    let skew = 1;
    const colors = ["#C5A059", "#0077c8", "#94a3b8"];

    (function frame() {
      const timeLeft = animationEnd - Date.now();
      const ticks = Math.max(200, 500 * (timeLeft / duration));
      skew = Math.max(0.8, skew - 0.001);

      confetti({
        particleCount: 3,
        startVelocity: 0,
        ticks: ticks,
        origin: { x: Math.random(), y: Math.random() * skew - 0.2 },
        colors: colors,
        shapes: ["square", "circle"],
        gravity: 0.6,
        scalar: 0.8,
        drift: 0.3,
        disableForReducedMotion: true,
        zIndex: 10000,
      });

      if (timeLeft > 0) requestAnimationFrame(frame);
    })();

    const autoCloseTimer = setTimeout(() => {
      onFinishAction();
    }, 7000);

    return () => clearTimeout(autoCloseTimer);
  }, [onFinishAction]);

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      exit={{ y: "-100%", opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-9999 bg-white flex flex-col items-center justify-center overflow-hidden"
    >
      <button
        onClick={onFinishAction}
        className="absolute top-6 right-6 z-50 p-2 rounded-full text-gray-400 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
        aria-label="Cerrar animación"
      >
        <X size={28} />
      </button>

      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute inset-0 bg-slate-50/50" />
        <div className="absolute top-[-10%] right-[-10%] size-200 rounded-full bg-blue-100/60 blur-[120px] mix-blend-multiply animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] size-150 rounded-full bg-yellow-100/30 blur-[120px] mix-blend-multiply" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0077c805_1px,transparent_1px),linear-gradient(to_bottom,#0077c805_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 bg-white border border-blue-100 px-2 py-2 pr-6 rounded-full shadow-sm mb-8"
        >
          <div className="w-10 h-10 rounded-full bg-linear-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white shadow-md">
            <Award size={20} />
          </div>
          <span className="text-sm text-yellow-600 font-bold uppercase tracking-widest">
            aniversario
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          className="flex flex-col items-center"
        >
          <svg
            width="250"
            height="223.44"
            viewBox="0 0 143 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M61.5834 93.2674L85.5967 93.149C86.065 94.3397 89.0052 101.454 96.2667 103.883C103.854 106.425 113.06 102.805 118.146 94.6596C124.524 82.2429 118.946 68.7184 110.001 65.4069C103.611 63.0432 95.3064 65.8156 89.675 72.3439C83.4865 70.5904 77.3038 68.8369 71.1152 67.0834L85.1462 0.278429L142.568 0L142.669 21.048L105.336 20.1771L98.4066 44.1516C100.819 43.3044 111.501 39.8448 123.208 45.0816C137.103 51.3018 141.27 64.7671 141.845 66.7398C130.168 86.9939 118.49 107.254 106.812 127.508C103.439 127.55 85.2944 127.455 72.1111 113.208C65.2942 105.838 62.6622 97.7756 61.5715 93.2615L61.5834 93.2674Z"
              fill="url(#paint0_linear_2007_6)"
            />
            <path
              d="M0 23.2813C7.05995 23.2399 14.1199 23.1984 21.1858 23.1569C21.3518 57.7176 21.5237 92.2841 21.6897 126.845L48.5839 126.714L47.9733 0.462097C35.8392 0.521337 23.7051 0.580579 11.571 0.639819C7.71795 8.18699 3.85897 15.7342 0.00593354 23.2813H0Z"
              fill="url(#paint1_linear_2007_6)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_2007_6"
                x1="61.458"
                y1="64.0647"
                x2="142.898"
                y2="63.6665"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#22325C" />
                <stop offset="1" stopColor="#0C79BD" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_2007_6"
                x1="0.210606"
                y1="63.8189"
                x2="48.29"
                y2="63.5838"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#0C79BD" />
                <stop offset="1" stopColor="#22325C" />
              </linearGradient>
            </defs>
          </svg>

          <h2 className="text-3xl md:text-6xl font-black text-[#22325C] tracking-tighter mt-5 md:mt-10">
            AÑOS DE{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-br from-yellow-400 to-yellow-600">
              SOLUCIONES
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-gray-500 font-medium text-lg md:text-2xl max-w-2xl"
        >
          No solo vendemos herramientas, llevamos 15 años brindando soluciones
          para la industria metalmecánica.
        </motion.p>
      </div>
    </motion.div>
  );
}

export function AnniversaryReplayButton({
  onReplayAction,
}: {
  onReplayAction: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.8 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.9 }}
      onClick={onReplayAction}
      className="fixed bottom-6 right-6 z-9990 flex items-center gap-2.5 bg-white border border-yellow-200 p-2 pr-5 rounded-full shadow-lg shadow-yellow-500/10 cursor-pointer backdrop-blur-sm hover:border-yellow-300 transition-colors"
      title="Ver animación de 15 Aniversario"
    >
      <div className="w-10 h-10 rounded-full bg-linear-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white shadow-md shadow-yellow-500/20">
        <Award size={20} />
      </div>

      <div className="flex flex-col items-start">
        <span className="text-[10px] text-yellow-700 font-bold uppercase tracking-widest leading-none mb-0.5">
          15 AÑOS
        </span>
        <span className="text-gray-800 font-bold text-sm leading-none">
          DE SOLUCIONES
        </span>
      </div>
    </motion.button>
  );
}

type AnniversaryStatus = "idle" | "showing_splash" | "finished";

export function AnniversaryWorkflow() {
  const [status, setStatus] = useState<AnniversaryStatus>("idle");

  useEffect(() => {
    const hasSeenSplash = localStorage.getItem("dhisa_anniversary_seen");

    if (hasSeenSplash) {
      setStatus("finished");
    } else {
      setStatus("showing_splash");
      localStorage.setItem("dhisa_anniversary_seen", "true");
    }
  }, []);

  const handleSplashFinished = () => {
    setStatus("finished");
  };

  const handleReplay = () => {
    setStatus("showing_splash");
  };

  if (status === "idle") return null;

  return (
    <>
      <AnimatePresence mode="wait">
        {status === "showing_splash" && (
          <AnniversarySplash
            key="splash"
            onFinishAction={handleSplashFinished}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {status === "finished" && (
          <AnniversaryReplayButton
            key="replay-btn"
            onReplayAction={handleReplay}
          />
        )}
      </AnimatePresence>
    </>
  );
}
