import { Heart, Globe, Users, Award } from 'lucide-react';

export default function Purpose() {
  const purposes = [
    {
      icon: Heart,
      title: 'Experiencia Auténtica',
      description: 'Ofrecemos más que café: una experiencia que rescata la esencia y el orgullo del buen café salvadoreño.',
    },
    {
      icon: Award,
      title: 'Conservar la Tradición',
      description: 'Mantenemos vivas las técnicas y el conocimiento de generaciones de caficultores salvadoreños.',
    },
    {
      icon: Users,
      title: 'Transmitir Cultura',
      description: 'Compartimos el orgullo cafetalero con las nuevas generaciones, creando un legado duradero.',
    },
    {
      icon: Globe,
      title: 'Reconocimiento Mundial',
      description: 'Posicionar nuevamente a El Salvador como tierra de café reconocida en el mundo.',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-[#79252B] mb-4">
            Nuestro Propósito
          </h2>
          <div className="w-24 h-1 bg-[#79252B] mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Transformar percepciones y revivir la historia cafetalera de nuestro país,
            transmitiendo cultura y orgullo a las nuevas generaciones.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {purposes.map((purpose, index) => {
            const Icon = purpose.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-[#f9f5f0] to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-[#79252B] rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#79252B] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-[#79252B] mb-4">
                    {purpose.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {purpose.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}