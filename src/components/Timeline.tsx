import React from 'react';
import { Clock, Star, Gift, Utensils, Music, Heart } from 'lucide-react';

interface TimelineItemProps {
  time: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  isLast?: boolean;
}

function TimelineItem({ time, title, description, icon, isLast = false }: TimelineItemProps) {
  return (
    <div className="flex gap-4 md:gap-8 group">
      {/* Icon and Connector Line Column */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-primary-400 group-hover:border-primary-500/50 group-hover:text-primary-300 transition-all duration-300 shadow-md">
          {icon}
        </div>
        {!isLast && (
          <div className="w-[2px] flex-grow bg-gradient-to-b from-white/10 to-transparent my-2 min-h-[50px] group-hover:from-primary-500/20 transition-all duration-300"></div>
        )}
      </div>

      {/* Content Column */}
      <div className="flex-grow pb-8 text-left">
        <span className="inline-block text-xs font-bold text-accent-gold font-mono tracking-widest uppercase mb-1">
          {time}
        </span>
        <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-primary-300 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mt-1">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Timeline() {
  const schedule = [
    {
      time: "3:00 PM",
      title: "Bienvenida y Recepción",
      description: "Recibimiento de todos nuestros queridos invitados en la quinta. ¡Ponte cómodo!",
      icon: <Star className="w-4 h-4" />
    },
    {
      time: "3:30 PM",
      title: "Entrada del Graduado",
      description: "Momento especial con la entrada de Rony, brindis y palabras de agradecimiento.",
      icon: <Gift className="w-4 h-4" />
    },
    {
      time: "4:00 PM",
      title: "El Banquete",
      description: "¡Es hora de cenar! Disfruta de los deliciosos tacos de asada y frijoles charros.",
      icon: <Utensils className="w-4 h-4" />
    },
    {
      time: "5:30 PM",
      title: "Pastel y Postres",
      description: "Partida de pastel y apertura oficial de la barra de postres y snacks.",
      icon: <Heart className="w-4 h-4" />
    },
    {
      time: "6:30 PM",
      title: "Música y Diversión",
      description: "Juegos, música en vivo y espacio para bailar y divertirse hasta el final del evento.",
      icon: <Music className="w-4 h-4" />
    },
    {
      time: "9:00 PM",
      title: "Fin de la Celebración",
      description: "Agradecimiento y despedida de los invitados. ¡Gracias por compartir esta alegría!",
      icon: <Clock className="w-4 h-4" />
    }
  ];

  return (
    <section className="relative py-16 px-4 max-w-2xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-10 w-48 h-48 rounded-full bg-primary-500/5 blur-3xl -z-10 animate-pulse-slow"></div>

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
          Programa de la Fiesta
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-gold mx-auto rounded-full"></div>
        <p className="text-slate-400 mt-4 text-sm md:text-base font-light">
          No te pierdas de ningún momento especial. Aquí tienes el itinerario de actividades.
        </p>
      </div>

      <div className="mt-8 flex flex-col justify-start">
        {schedule.map((item, index) => (
          <TimelineItem
            key={index}
            time={item.time}
            title={item.title}
            description={item.description}
            icon={item.icon}
            isLast={index === schedule.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
