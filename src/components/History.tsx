export default function History() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#f9f5f0] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-[#79252B] mb-4">
            Nuestra Historia
          </h2>
          <div className="w-24 h-1 bg-[#79252B] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              La historia de Ecalié inicia hace más de 50 años con <span className="font-semibold text-[#79252B]">Arnoldo Castro Liebes</span>,
              un apasionado exportador de café salvadoreño, cuyo esfuerzo puso en alto el nombre de nuestra tierra.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Inspirado en su legado y tomando su apellido como estandarte, surge <span className="font-bold text-[#79252B]">ECALIÉ</span>,
              el sueño de un joven que busca revivir la grandeza cafetalera de El Salvador y transmitirla a nuevas generaciones.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Con ECALIÉ, no solo compartimos una bebida, sino un puente entre generaciones:
              un <span className="italic">homenaje al pasado</span>, un <span className="italic">orgullo del presente</span> y
              una <span className="italic">promesa para el futuro</span> del café salvadoreño.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/4503270/pexels-photo-4503270.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Finca de café tradicional"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 rounded-2xl ring-4 ring-[#79252B]/20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}