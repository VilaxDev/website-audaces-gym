import React from 'react';
import { Check, Crown, Star, Zap } from 'lucide-react';

const Plans = () => {
  const plans = [
    {
      name: 'BÁSICO',
      price: '89',
      duration: 'mensual',
      icon: Zap,
      popular: false,
      features: [
        'Acceso a zona de pesas',
        'Área de cardio',
        'Casilleros disponibles',
        'Horario 6am - 10pm',
        'Soporte básico'
      ]
    },
    {
      name: 'PREMIUM',
      price: '149',
      duration: 'mensual',
      icon: Star,
      popular: true,
      features: [
        'Todo lo del plan Básico',
        'Acceso 24/7',
        'Clases grupales ilimitadas',
        'Entrenamiento funcional',
        '2 sesiones de entrenamiento personal',
        'Plan nutricional básico'
      ]
    },
    {
      name: 'VIP',
      price: '249',
      duration: 'mensual',
      icon: Crown,
      popular: false,
      features: [
        'Todo lo del plan Premium',
        'Entrenamiento personal ilimitado',
        'Plan nutricional personalizado',
        'Seguimiento corporal mensual',
        'Acceso a área VIP',
        'Toallas y amenities incluidos',
        'Estacionamiento exclusivo'
      ]
    }
  ];

  return (
    <section id="planes" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            PLANES Y MEMBRESÍAS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Elige el plan que mejor se adapte a tus objetivos y estilo de vida. Sin permanencia mínima.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl p-8 ${
                plan.popular ? 'border-4 border-green-400 transform scale-105' : 'border border-gray-200'
              } hover:shadow-2xl transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-green-400 text-black px-6 py-2 rounded-full text-sm font-bold">
                    MÁS POPULAR
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  plan.popular ? 'bg-green-400' : 'bg-gray-100'
                }`}>
                  <plan.icon className={`w-8 h-8 ${plan.popular ? 'text-black' : 'text-gray-600'}`} />
                </div>
                
                <h3 className="text-2xl font-bold text-black mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-black">S/. {plan.price}</span>
                  <span className="text-gray-600">/{plan.duration}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                plan.popular
                  ? 'bg-green-400 hover:bg-green-500 text-black'
                  : 'bg-black hover:bg-gray-800 text-white'
              }`}>
                SELECCIONAR PLAN
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-black mb-4">Beneficios incluidos en todos los planes</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-black" />
                </div>
                <p className="font-medium text-black">Sin matrícula</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-black" />
                </div>
                <p className="font-medium text-black">Evaluación gratuita</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-black" />
                </div>
                <p className="font-medium text-black">Congelamiento incluido</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-black" />
                </div>
                <p className="font-medium text-black">WiFi gratuito</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;