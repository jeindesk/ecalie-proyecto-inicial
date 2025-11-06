import { MapPin, Leaf, Flame, Sparkles } from 'lucide-react';
import coffeePlant1 from '../assets/Foto 2.JPG';
import coffeePlant2 from '../assets/Foto 3.png';

export default function CoffeeInfo() {
  const features = [
    {
      icon: MapPin,
      label: 'Origen',
      value: 'Finca Santa Elena, Cordillera del Bálsamo',
    },
    {
      icon: Leaf,
      label: 'Variedades',
      value: 'Bourbon de especialidad, Blend de altura',
    },
    {
      icon: Flame,
      label: 'Tueste',
      value: 'Medio / Americano - dulzor y cuerpo balanceado',
    },
    {
      icon: Sparkles,
      label: 'Perfil Sensorial',
      value: 'Tonos cítricos y frutales suaves',
    },
  ];

  return (
    <section id="coffee" className="py-24 bg-gradient-to-b from-[#79252B] to-[#5a1c20] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif mb-4">
            Tu Próximo Café
          </h2>
          <div className="w-24 h-1 bg-white mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="grid grid-cols-2 gap-4">
            <img
              src={coffeePlant1}
              alt="Planta de café con granos"
              className="rounded-2xl shadow-2xl w-full h-72 object-cover transform hover:scale-105 transition-transform duration-300"
            />
            <img
              src={coffeePlant2}
              alt="Granos de café en la planta"
              className="rounded-2xl shadow-2xl w-full h-72 object-cover transform hover:scale-105 transition-transform duration-300 mt-8"
            />
          </div>

          <div className="space-y-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.label}</h3>
                    <p className="text-white/80 leading-relaxed">{feature.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-xl text-white/90 italic">
            Cada taza cuenta la historia de nuestra tierra
          </p>
        </div>
      </div>
    </section>
  );
}