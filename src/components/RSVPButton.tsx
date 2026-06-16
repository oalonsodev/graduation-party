import { MessageCircle, Send } from 'lucide-react';

export default function RSVPButton() {
  const phone = import.meta.env.VITE_RSVP_PHONE || '';
  const rawMessage = import.meta.env.VITE_RSVP_MESSAGE || '';
  
  // Clean phone number (remove any leading + or spaces if there are any)
  const cleanPhone = phone.replace(/[+\s-]/g, '');
  
  // Check if message is already URL-encoded, if not, encode it
  const isEncoded = rawMessage.includes('%') || rawMessage.includes('%20');
  const encodedMessage = isEncoded ? rawMessage : encodeURIComponent(rawMessage);
  
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;

  const handleRSVP = () => {
    if (cleanPhone) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert('Por favor contacte al organizador directamente para confirmar su asistencia.');
    }
  };

  return (
    <section className="relative py-20 px-4 max-w-2xl mx-auto text-center">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl -z-10 animate-pulse-slow"></div>

      <div className="glass-panel rounded-3xl p-8 md:p-12 border border-emerald-500/10 glow-accent relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl"></div>
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-primary-500/10 rounded-full blur-xl"></div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          ¿Nos acompañas?
        </h2>
        
        <p className="text-slate-300 text-sm md:text-base mb-8 leading-relaxed max-w-md mx-auto font-light">
          Agradecemos de corazón que confirmes tu asistencia lo antes posible para poder asegurar tu lugar y preparar lo mejor para ti.
        </p>

        <button
          onClick={handleRSVP}
          disabled={!phone}
          className="relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base md:text-lg shadow-xl shadow-emerald-950/20 active:scale-95 transition-all duration-150 group"
        >
          <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          <span>Confirmar por WhatsApp</span>
          <Send className="w-4 h-4 text-emerald-100 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {!phone && (
          <p className="text-rose-400 text-xs mt-3">
            * Error de configuración: VITE_RSVP_PHONE no definido.
          </p>
        )}
      </div>
    </section>
  );
}
