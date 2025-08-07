import React from 'react';
import { Dumbbell, Users, Target, Clock, Heart, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Dumbbell,
      title: 'Entrenamiento con Pesas',
      description: 'Zona completa de pesas libres y máquinas para desarrollar fuerza y masa muscular.',
      features: ['Pesas libres', 'Máquinas guiadas', 'Racks profesionales']
    },
    {
      icon: Heart,
      title: 'Cardio Avanzado',
      description: 'Equipos cardiovasculares de última generación para mejorar tu resistencia.',
      features: ['Caminadoras premium', 'Elípticas', 'Bicicletas estáticas']
    },
    {
      icon: Target,
      title: 'Entrenamiento Personal',
      description: 'Sesiones individualizadas con entrenadores certificados para objetivos específicos.',
      features: ['Planes personalizados', 'Seguimiento detallado', 'Nutrición incluida']
    },
    {
      icon: Users,
      title: 'Clases Grupales',
      description: 'Variedad de clases dirigidas para todos los niveles y preferencias.',
      features: ['Zumba', 'CrossFit', 'Yoga', 'Spinning']
    },
    {
      icon: Zap,
      title: 'Entrenamiento Funcional',
      description: 'Mejora tu rendimiento atlético con ejercicios funcionales y movimientos naturales.',
      features: ['TRX', 'Kettlebells', 'Ejercicios pliométricos']
    },
    {
      icon: Clock,
      title: 'Acceso 24/7',
      description: 'Entrena cuando quieras con nuestro sistema de acceso las 24 horas del día.',
      features: ['Sin horarios', 'Seguridad total', 'Flexibilidad máxima']
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            SERVICIOS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Todo lo que necesitas para alcanzar tus objetivos de fitness en un solo lugar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-black" />
              </div>
              
              <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-400 to-green-500 p-8 rounded-lg shadow-2xl">
            <h3 className="text-3xl font-bold text-black mb-4">¿Listo para comenzar?</h3>
            <p className="text-black mb-6 text-lg">Agenda una visita gratuita y conoce todas nuestras instalaciones.</p>
            <button className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300">
              AGENDAR VISITA GRATIS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;