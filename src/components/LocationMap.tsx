import { useState } from 'react';
import { MapPin, ExternalLink, Navigation } from 'lucide-react';

export default function LocationMap() {
  const mapUrl = import.meta.env.VITE_MAP_URL || '';
  const [iframeError, setIframeError] = useState(!mapUrl);

  const handleOpenMap = () => {
    if (mapUrl) {
      window.open(mapUrl.replace('/embed', '').replace('pb=', ''), '_blank');
    } else {
      window.open('https://maps.google.com', '_blank');
    }
  };

  return (
    <section className="relative py-16 px-4 max-w-4xl mx-auto">
      {/* Background blur decoration */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full bg-accent-gold/5 blur-3xl -z-10 animate-pulse-slow"></div>

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
          ¿Cómo llegar?
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-gold mx-auto rounded-full"></div>
        <p className="text-slate-400 mt-4 text-sm md:text-base font-light">
          Te esperamos en el lugar del evento. Aquí tienes la dirección exacta.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch">
        {/* Address and details panel */}
        <div className="md:col-span-2 flex flex-col justify-between glass-panel rounded-2xl p-6 border border-white/5 relative overflow-hidden">
          <div>
            <div className="w-10 h-10 rounded-lg bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-6 text-primary-400">
              <MapPin className="w-5 h-5" />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-3">Dirección de la Fiesta</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6 font-medium">
              Quinta "Las Flores"<br />
              Calle de la Amistad #456, Col. San Jerónimo,<br />
              Monterrey, N.L.
            </p>
            
            <p className="text-slate-400 text-xs leading-relaxed mb-6">
              *Nota: Habrá estacionamiento disponible dentro de la quinta para todos los invitados.
            </p>
          </div>

          <button
            onClick={handleOpenMap}
            className="w-full py-3 px-4 rounded-xl bg-slate-900 border border-white/10 text-white font-medium hover:bg-slate-800 transition-colors duration-200 flex items-center justify-center gap-2 group text-sm shadow-md"
          >
            <Navigation className="w-4 h-4 text-accent-gold group-hover:translate-x-0.5 transition-transform" />
            <span>Ver en Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>

        {/* Map iframe panel */}
        <div className="md:col-span-3 min-h-[300px] rounded-2xl overflow-hidden border border-white/5 relative glass-panel flex items-center justify-center">
          {!iframeError ? (
            <iframe
              src={mapUrl}
              title="Google Maps Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onError={() => setIframeError(true)}
              className="absolute inset-0 w-full h-full opacity-80 hover:opacity-100 transition-opacity duration-300"
            ></iframe>
          ) : (
            <div className="text-center p-8 flex flex-col items-center max-w-sm">
              <div className="w-16 h-16 rounded-full bg-slate-950/80 border border-white/5 flex items-center justify-center text-slate-500 mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h4 className="text-white font-bold mb-2">No se pudo cargar el mapa</h4>
              <p className="text-slate-400 text-xs leading-relaxed mb-6">
                El mapa interactivo no está disponible temporalmente, pero puedes ver la ubicación en tu aplicación de mapas favorita usando el botón de dirección.
              </p>
              <button
                onClick={handleOpenMap}
                className="py-2.5 px-5 rounded-lg bg-primary-500 hover:bg-primary-600 text-white text-xs font-semibold shadow-lg transition-colors flex items-center gap-2"
              >
                <span>Mostrar en el mapa</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
