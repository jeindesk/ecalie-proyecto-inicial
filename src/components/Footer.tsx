import { Mail, Phone, Instagram, Linkedin, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#79252B] to-[#5a1c20] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="text-center md:text-left">
            <img
              src="/ecalie_logo_nombre.png"
              alt="Ecalié Logo"
              className="h-24 w-auto mb-4 mx-auto md:mx-0 brightness-0 invert"
            />
            <p className="text-white/80 leading-relaxed">
              Rescatando la esencia del buen café salvadoreño
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 text-center md:text-left">Contacto</h3>
            <div className="space-y-4">
              <a
                href="https://wa.me/50370450768"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors duration-200 justify-center md:justify-start group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-all duration-200">
                  <Phone size={20} />
                </div>
                <span>+503 7045 0768</span>
              </a>

              <a
                href="mailto:ecaliecafe@gmail.com"
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors duration-200 justify-center md:justify-start group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-all duration-200">
                  <Mail size={20} />
                </div>
                <span>ecaliecafe@gmail.com</span>
              </a>

              <div className="flex items-center gap-3 text-white/80 justify-center md:justify-start">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <span>El Salvador</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 text-center md:text-left">Síguenos</h3>
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://instagram.com/ecalie.sv"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://linkedin.com/company/ecalie"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/70 text-lg font-serif italic">
            ECALIÉ — Rescatando la esencia del buen café.
          </p>
          <p className="text-white/50 text-sm mt-2">
            © {new Date().getFullYear()} Ecalié. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}