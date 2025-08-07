import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'María González',
      age: '32 años',
      role: 'Empresaria',
      image: 'https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      text: 'Audaces Gym cambió completamente mi vida. En 6 meses logré perder 15 kg y ganar una confianza que nunca pensé tener. Los entrenadores son increíbles.',
      rating: 5,
      achievement: 'Perdió 15kg en 6 meses'
    },
    {
      name: 'Carlos Mendoza',
      age: '28 años',
      role: 'Ingeniero',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      text: 'Las instalaciones son de primera. Equipos modernos, ambiente limpio y profesional. Vale cada sol invertido. Mi rendimiento ha mejorado notablemente.',
      rating: 5,
      achievement: 'Aumentó 8kg de masa muscular'
    },
    {
      name: 'Ana Lucia Vega',
      age: '25 años',
      role: 'Doctora',
      image: 'https://images.pexels.com/photos/1898555/pexels-photo-1898555.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      text: 'Como médica, valoro la seguridad y profesionalismo. En Audaces encontré exactamente eso. El seguimiento personalizado es excepcional.',
      rating: 5,
      achievement: 'Mejoró su resistencia 200%'
    },
    {
      name: 'Roberto Silva',
      age: '45 años',
      role: 'Contador',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      text: 'Después de años sin ejercitarme, Audaces me ayudó a retomar el fitness de manera gradual y segura. Los resultados hablan por sí solos.',
      rating: 5,
      achievement: 'Recuperó su forma física después de 10 años'
    }
  ];

  return (
    <section id="testimonios" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            TESTIMONIOS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Historias reales de transformación que nos motivan cada día a seguir siendo los mejores.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-start mb-6">
                <Quote className="w-8 h-8 text-green-400 mr-4 flex-shrink-0 mt-1" />
                <p className="text-gray-600 italic leading-relaxed text-lg">
                  "{testimonial.text}"
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="text-black font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.age} • {testimonial.role}</p>
                    <div className="flex items-center mt-1">
                      {[...Array(testimonial.rating)].map((_, starIndex) => (
                        <Star key={starIndex} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-green-400 text-black px-3 py-1 rounded-full text-xs font-bold">
                    RESULTADO
                  </div>
                  <p className="text-sm text-gray-600 mt-2 max-w-32">
                    {testimonial.achievement}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 bg-black rounded-lg p-8">
          <h3 className="text-3xl font-bold text-white text-center mb-8">Resultados que Hablan por Nosotros</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">98%</div>
              <div className="text-white text-sm uppercase tracking-wide">Satisfacción del Cliente</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">500+</div>
              <div className="text-white text-sm uppercase tracking-wide">Transformaciones Exitosas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">4.9</div>
              <div className="text-white text-sm uppercase tracking-wide">Calificación Promedio</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">85%</div>
              <div className="text-white text-sm uppercase tracking-wide">Renovación de Membresía</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;