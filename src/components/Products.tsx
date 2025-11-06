import { Package, MessageSquare } from 'lucide-react';

export default function Products() {
  const products = [
    {
      type: 'Grano',
      weight: '400 g',
      roasts: ['Tueste Americano', 'Tueste Francés'],
      image: 'https://images.pexels.com/photos/4226880/pexels-photo-4226880.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      type: 'Molido',
      weight: '400 g',
      roasts: ['Tueste Americano', 'Tueste Francés'],
      image: 'https://images.pexels.com/photos/5946619/pexels-photo-5946619.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#f9f5f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-[#79252B] mb-4">
            Presentaciones
          </h2>
          <div className="w-24 h-1 bg-[#79252B] mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Café premium para tu empresa. Precio especial para compras mayoristas a partir de 100 unidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={product.image}
                  alt={`Café ${product.type}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-serif text-white mb-2">
                    {product.type}
                  </h3>
                  <p className="text-white/90 text-lg">{product.weight}</p>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4 text-[#79252B]">
                  <Package size={24} />
                  <span className="font-semibold text-lg">Opciones de tueste:</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {product.roasts.map((roast, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <div className="w-2 h-2 bg-[#79252B] rounded-full"></div>
                      {roast}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={scrollToContact}
            className="bg-[#79252B] hover:bg-[#5a1c20] text-white px-12 py-5 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl inline-flex items-center gap-3"
          >
            <MessageSquare size={24} />
            Solicitar cotización para tu empresa
          </button>
          <p className="mt-6 text-gray-600">
            Precio especial para órdenes de 100+ unidades
          </p>
        </div>
      </div>
    </section>
  );
}