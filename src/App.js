import React from 'react';
import { useState, useEffect } from 'react';
import {
  Flame,
  ArrowRight,
  Check,
  Target,
  Lock,
  Dumbbell,
  Smartphone,
} from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 24 * 60 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white">
      {/* HEADER */}
      <header className="border-b border-zinc-900 bg-black/50 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-red-600 animate-pulse" />
            <span className="font-black tracking-tighter text-xl text-zinc-100">
              THE REAL YOU
            </span>
          </div>
          <a
            href="#join"
            className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-4 py-2 rounded-lg text-sm font-bold tracking-wide transition-all uppercase"
          >
            Acceso Beta
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative px-6 pt-24 pb-20 md:pt-32 md:pb-28 max-w-5xl mx-auto text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-red-500 uppercase mb-8">
          <Target className="w-3.5 h-3.5" /> El fin de la gratificación
          instantánea
        </div>

        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-zinc-100 mb-8 uppercase leading-none">
          RECUPERÁ TU <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500">
            POTENCIAL REAL
          </span>
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
          Pasás horas scrolleando como un zombie mientras tus metas mueren.
          Diseñamos la única aplicación que te bloquea el celular y te exige
          penalizaciones físicas reales si perdés el tiempo.
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 bg-zinc-900/50 p-2 rounded-xl border border-zinc-800/80 backdrop-blur-sm mb-6"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu email principal..."
            required
            className="bg-transparent text-zinc-100 px-4 py-3 rounded-lg focus:outline-none flex-grow text-base placeholder:text-zinc-600 font-medium"
          />
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-bold px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all tracking-wide uppercase text-sm shrink-0"
          >
            Unirme a la Resistencia <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {isSubmitted && (
          <p className="text-emerald-500 font-bold text-sm bg-emerald-950/30 border border-emerald-900/50 py-2.5 rounded-lg max-w-md mx-auto">
            ✓ Bienvenido a la resistencia. Tu lugar en la Beta está reservado.
          </p>
        )}

        <div className="mt-16 flex flex-wrap justify-center items-center gap-x-12 gap-y-6 text-zinc-600 font-bold uppercase tracking-widest text-xs">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-zinc-700" /> Cifrado Estricto
          </div>
          <div className="flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-zinc-700" /> Foco Absoluto
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-zinc-700" /> Cero Distracciones
          </div>
        </div>
      </section>

      <hr className="border-zinc-950 max-w-6xl mx-auto" />

      {/* METRIC / COUNTER SECTION */}
      <section className="bg-zinc-950/30 py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mb-3">
            EL TIEMPO SE AGOTA
          </p>
          <div className="text-4xl md:text-6xl font-mono font-black text-red-600 tracking-wider mb-4 select-none">
            {formatTime(timeLeft)}
          </div>
          <p className="text-zinc-400 text-sm max-w-md mx-auto font-medium">
            Los accesos para la versión Beta Alfa se cierran al completarse el
            contador o llegar a los 500 usuarios.
          </p>
        </div>
      </section>

      <hr className="border-zinc-950 max-w-6xl mx-auto" />

      {/* THE METHOD SECTION */}
      <section className="px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-4 text-zinc-100">
            EL MÉTODO DETRÁS DE LA DISCIPLINA
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto text-base font-medium">
            No necesitas más videos motivacionales. Necesitas consecuencias
            reales.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-zinc-900/20 border border-zinc-900 hover:border-zinc-800 p-8 rounded-2xl transition-all group">
            <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-red-500 border border-zinc-800 mb-6 transition-all">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight mb-3 text-zinc-200">
              1. Bloqueo Inquebrantable
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-medium">
              Configurás tus límites. Una vez consumido el tiempo en Instagram,
              TikTok o YouTube, la app bloquea el acceso de forma total. Sin
              botones de "5 minutos más".
            </p>
          </div>

          <div className="bg-zinc-900/20 border border-zinc-900 hover:border-zinc-800 p-8 rounded-2xl transition-all group">
            <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-orange-500 border border-zinc-800 mb-6 transition-all">
              <Dumbbell className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight mb-3 text-zinc-200">
              2. Penalización Física
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-medium">
              ¿Querés desbloquear la pantalla? La app activa la cámara frontal y
              la IA cuenta tus movimientos. Hacés 20 lagartijas o te quedás
              fuera del mundo digital.
            </p>
          </div>

          <div className="bg-zinc-900/20 border border-zinc-900 hover:border-zinc-800 p-8 rounded-2xl transition-all group">
            <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-yellow-500 border border-zinc-800 mb-6 transition-all">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight mb-3 text-zinc-200">
              3. El Carácter Se Forja
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-medium">
              Sustituimos el golpe de dopamina barata por dopamina real ganada
              con esfuerzo físico. Entrenás tu mente y tu cuerpo cada vez que
              intentás procrastinar.
            </p>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF / MANIFESTO */}
      <section className="bg-zinc-950/50 border-t border-b border-zinc-900 py-24 px-6 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <blockquote className="text-2xl md:text-3xl font-serif italic text-zinc-300 mb-8 leading-relaxed">
            "No es que tengamos poco tiempo, sino que perdemos mucho."
          </blockquote>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">
            — SÉNECA, HACE 2000 AÑOS
          </p>
        </div>
      </section>

      {/* FOOTER CALL TO ACTION */}
      <section id="join" className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 text-zinc-100">
          DEJÁ DE SER UN <br className="sm:hidden" /> ESPECTADOR
        </h2>
        <p className="text-zinc-400 max-w-lg mx-auto mb-10 text-base font-medium">
          Elige si quieres seguir dominado por la pantalla o tomar las riendas
          hoy mismo. Acceso gratuito exclusivo para los primeros miembros.
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 bg-zinc-900/50 p-2 rounded-xl border border-zinc-800/80 backdrop-blur-sm mb-4"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu email..."
            required
            className="bg-transparent text-zinc-100 px-4 py-3 rounded-lg focus:outline-none flex-grow text-base placeholder:text-zinc-600 font-medium"
          />
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-bold px-6 py-3 rounded-lg transition-all tracking-wide uppercase text-sm shrink-0"
          >
            Registrarme
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-950 bg-black py-8 px-6 text-center text-xs font-bold tracking-wider text-zinc-700 uppercase">
        © {new Date().getFullYear()} THE REAL YOU. TODOS LOS DERECHOS
        RESERVADOS.
      </footer>
    </div>
  );
}
