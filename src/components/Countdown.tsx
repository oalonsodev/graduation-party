import { useCountdown } from '../hooks/useCountdown';
import { Calendar } from 'lucide-react';

export default function Countdown() {
  const targetDate = import.meta.env.VITE_EVENT_DATE || '';
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate);

  // Formatter for two digits
  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <section className="relative py-8 px-4 flex flex-col items-center">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent -z-10"></div>
      
      <div className="w-full max-w-2xl px-6 py-10 rounded-2xl glass-panel glow-accent border border-primary-500/10 text-center relative overflow-hidden">
        {/* Floating accent light */}
        <div className="absolute -top-20 -left-20 w-40 h-40 rounded-full bg-accent-gold/10 blur-2xl"></div>

        {!isExpired ? (
          <>
            <h3 className="text-slate-400 font-medium tracking-widest text-xs uppercase mb-6 flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4 text-primary-400" />
              <span>Cuenta Regresiva para la Fiesta</span>
            </h3>
            
            <div className="grid grid-cols-4 gap-3 md:gap-6 justify-center">
              {/* Days */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-xl bg-slate-950/80 border border-white/5 shadow-inner text-2xl md:text-5xl font-bold font-mono text-white">
                  {formatNumber(days)}
                </div>
                <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-widest mt-2 font-medium">Días</span>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-xl bg-slate-950/80 border border-white/5 shadow-inner text-2xl md:text-5xl font-bold font-mono text-white">
                  {formatNumber(hours)}
                </div>
                <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-widest mt-2 font-medium">Horas</span>
              </div>

              {/* Minutes */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-xl bg-slate-950/80 border border-white/5 shadow-inner text-2xl md:text-5xl font-bold font-mono text-white">
                  {formatNumber(minutes)}
                </div>
                <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-widest mt-2 font-medium">Minutos</span>
              </div>

              {/* Seconds */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-xl bg-slate-950/80 border border-white/5 shadow-inner text-2xl md:text-5xl font-bold font-mono text-primary-400 animate-pulse-slow">
                  {formatNumber(seconds)}
                </div>
                <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-widest mt-2 font-medium">Segundos</span>
              </div>
            </div>
          </>
        ) : (
          <div className="py-6 flex flex-col items-center justify-center animate-fade-in">
            <span className="text-6xl mb-4 animate-bounce-subtle">🎉</span>
            <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-white to-accent-gold tracking-tight">
              ¡Hoy es la fiesta, a celebrar!
            </h2>
            <p className="text-slate-400 mt-2 text-sm md:text-base font-light">
              ¡Acompáñanos a festejar este gran día con toda la actitud!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
