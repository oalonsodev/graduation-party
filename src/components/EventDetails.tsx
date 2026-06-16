import { Utensils, Shirt, Info } from 'lucide-react';

export default function EventDetails() {
  return (
    <section className="relative py-16 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
          Detalles del Evento
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-gold mx-auto rounded-full"></div>
        <p className="text-slate-400 mt-4 text-sm md:text-base font-light">
          Preparamos todo con mucho cariño para que disfrutes de una tarde espectacular.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Banquet Detail Card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 relative overflow-hidden transition-all duration-300 hover:border-primary-500/20 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/5 rounded-bl-full -z-10"></div>
          <div className="w-12 h-12 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-6 text-primary-400">
            <Utensils className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Banquete</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Consentiremos tu paladar con unos deliciosos <span className="text-primary-300 font-medium">frijoles charros y tacos de asada</span> preparados al momento, acompañados de ricas salsas.
          </p>
        </div>

        {/* Dress Code Detail Card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 relative overflow-hidden transition-all duration-300 hover:border-primary-500/20 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent-gold/5 rounded-bl-full -z-10"></div>
          <div className="w-12 h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center mb-6 text-accent-gold">
            <Shirt className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Código de Vestir</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            <span className="text-accent-gold font-medium">Semiformal / Casual</span>.<br /> Ven cómodo y listo para divertirte, bailar y celebrar a lo grande con nosotros.
          </p>
        </div>

        {/* Importante / Info Detail Card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 relative overflow-hidden transition-all duration-300 hover:border-primary-500/20 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/5 rounded-bl-full -z-10"></div>
          <div className="w-12 h-12 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-6 text-primary-400">
            <Info className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Detalles Extra</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Tu presencia es nuestro mejor regalo. Si gustas hacernos un detalle, contaremos con una mesa de regalos y buzón para sobres en la recepción. ¡Gracias!
          </p>
        </div>
      </div>
    </section>
  );
}
