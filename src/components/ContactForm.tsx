import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const { error } = await supabase.from('leads').insert([
        {
          full_name: formData.fullName,
          company_name: formData.companyName,
          email: formData.email,
          phone: formData.phone,
        },
      ]);

      if (error) throw error;

      setStatus('success');
      setMessage('¡Gracias por tu interés! Te contactaremos pronto.');
      setFormData({ fullName: '', companyName: '', email: '', phone: '' });

      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setMessage('Hubo un error al enviar el formulario. Por favor intenta de nuevo.');
      console.error('Error submitting form:', error);

      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-serif text-[#79252B] mb-4">
            Hablemos de Café
          </h2>
          <div className="w-24 h-1 bg-[#79252B] mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            ¿Buscas ofrecer café de calidad en tu empresa? Déjanos tus datos y te contactaremos
            para preparar algo especial para tu equipo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-[#f9f5f0] to-white p-10 rounded-2xl shadow-xl">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre completo *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#79252B] focus:ring-2 focus:ring-[#79252B]/20 outline-none transition-all duration-200"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label htmlFor="companyName" className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre de la empresa *
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#79252B] focus:ring-2 focus:ring-[#79252B]/20 outline-none transition-all duration-200"
                placeholder="Nombre de tu empresa"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Correo electrónico *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#79252B] focus:ring-2 focus:ring-[#79252B]/20 outline-none transition-all duration-200"
                placeholder="correo@empresa.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                Número de teléfono *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#79252B] focus:ring-2 focus:ring-[#79252B]/20 outline-none transition-all duration-200"
                placeholder="+503 0000 0000"
              />
            </div>
          </div>

          {status !== 'idle' && (
            <div
              className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                status === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : status === 'error'
                  ? 'bg-red-50 text-red-800 border border-red-200'
                  : 'bg-blue-50 text-blue-800 border border-blue-200'
              }`}
            >
              {status === 'success' ? (
                <CheckCircle size={24} />
              ) : status === 'error' ? (
                <AlertCircle size={24} />
              ) : (
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-800 border-t-transparent"></div>
              )}
              <span>{message || 'Enviando...'}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-[#79252B] hover:bg-[#5a1c20] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none inline-flex items-center justify-center gap-3"
          >
            <Send size={24} />
            {status === 'loading' ? 'Enviando...' : 'Enviar solicitud'}
          </button>
        </form>
      </div>
    </section>
  );
}