import { GraduationCap, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 px-4 flex flex-col items-center justify-center text-center min-h-[70vh]">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary-500/10 blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 left-1/3 w-60 h-60 rounded-full bg-accent-gold/5 blur-3xl -z-10 animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>

      {/* Graduation Cap Animated Badge */}
      <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-primary-500/20 text-primary-300 text-sm font-medium tracking-wide animate-fade-in">
        <GraduationCap className="w-5 h-5 text-accent-gold animate-bounce-subtle" />
        <span>¡GRADUACIÓN DE PRIMARIA!</span>
        <Sparkles className="w-4 h-4 text-accent-gold animate-pulse" />
      </div>

      {/* Main Titles */}
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-3xl leading-tight mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <span className="bg-gradient-to-r from-primary-400 via-primary-200 to-accent-gold bg-clip-text text-transparent">
          ¡Rony se gradúa!
        </span>
      </h1>
      
      <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-8 leading-relaxed font-light animate-fade-in" style={{ animationDelay: '0.2s' }}>
        Te invito a celebrar este gran logro y compartir juntos un día inolvidable lleno de alegría, comida deliciosa y mucha diversión.
      </p>

      {/* Floating confetti-like shapes */}
      <div className="hidden md:block absolute top-10 left-10 text-primary-500/30 text-3xl animate-bounce-subtle">🎓</div>
      <div className="hidden md:block absolute top-20 right-20 text-accent-gold/30 text-2xl animate-pulse-slow">✨</div>
      <div className="hidden md:block absolute bottom-10 left-20 text-accent-gold/20 text-4xl">🎉</div>
      <div className="hidden md:block absolute bottom-20 right-10 text-primary-400/20 text-3xl animate-bounce-subtle">🎓</div>
    </section>
  );
}
