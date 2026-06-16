import Hero from './components/Hero';
import Countdown from './components/Countdown';
import EventDetails from './components/EventDetails';
import LocationMap from './components/LocationMap';
import Timeline from './components/Timeline';
import RSVPButton from './components/RSVPButton';
import { CalendarClock } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-between pb-12 selection:bg-primary-500/30 selection:text-primary-200">
      {/* Decorative Top Accent Bar */}
      <div className="w-full h-1.5 bg-gradient-to-r from-primary-500 via-accent-gold to-emerald-500"></div>

      {/* Main Single Page Container */}
      <main className="w-full max-w-5xl px-4 flex flex-col gap-8 md:gap-16">
        
        {/* HERO SECTION */}
        <Hero />

        {/* COUNTDOWN SECTION */}
        <Countdown />

        {/* DETAILS SECTION */}
        <EventDetails />

        {/* TIMELINE SECTION */}
        <Timeline />

        {/* LOCATION SECTION */}
        <LocationMap />

        {/* RSVP SECTION */}
        <RSVPButton />

      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mt-16 pt-8 border-t border-white/5 text-center text-xs text-slate-500 px-4">
        <div className="flex items-center justify-center gap-1.5 mb-2 text-slate-400 font-medium">
          <CalendarClock className="w-3.5 h-3.5 text-accent-gold" />
          <span>¡No faltes! Te esperamos con los brazos abiertos.</span>
        </div>
        <p>© 2026 Rony's Graduation Invite. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
