import React from 'react';
import { Target, Eye, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="nosotros" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            NOSOTROS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Más que un gimnasio, somos tu compañero en la transformación hacia la mejor versión de ti mismo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Audaces Gym Interior"
              className="rounded-lg shadow-2xl w-full h-96 object-cover"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-black mb-6">Nuestra Historia</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Desde 2016, Audaces Gym se ha establecido como el centro de fitness más prestigioso de Huancayo. 
              Nacimos con la visión de crear un espacio donde cada persona pudiera alcanzar su máximo potencial físico 
              y mental, sin importar su nivel de experiencia.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Con más de 8 años de experiencia, hemos ayudado a transformar la vida de cientos de personas, 
              convirtiéndonos en una referencia de excelencia, profesionalismo y resultados reales en la región.
            </p>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center group hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Target className="w-8 h-8 text-black" />
            </div>
            <h4 className="text-2xl font-bold text-black mb-4">MISIÓN</h4>
            <p className="text-gray-600 leading-relaxed">
              Transformar vidas a través del fitness, proporcionando las mejores instalaciones, 
              equipamiento de última generación y el acompañamiento profesional más especializado.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center group hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Eye className="w-8 h-8 text-black" />
            </div>
            <h4 className="text-2xl font-bold text-black mb-4">VISIÓN</h4>
            <p className="text-gray-600 leading-relaxed">
              Ser el referente nacional en centros de fitness, expandiendo nuestra influencia positiva 
              y creando una comunidad más saludable y fuerte en todo el Perú.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center group hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-8 h-8 text-black" />
            </div>
            <h4 className="text-2xl font-bold text-black mb-4">VALORES</h4>
            <p className="text-gray-600 leading-relaxed">
              Excelencia, compromiso, respeto, innovación y pasión por ayudar a cada miembro 
              a superar sus límites y alcanzar sus objetivos de fitness.
            </p>
          </div>
        </div>

        {/* Differentiators */}
        <div className="mt-16 bg-black rounded-lg p-8 md:p-12">
          <h3 className="text-3xl font-bold text-white text-center mb-8">¿Qué nos hace diferentes?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <Award className="w-8 h-8 text-green-400 mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Equipamiento Premium</h4>
              <p className="text-gray-300 text-sm">Máquinas de última generación importadas</p>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 text-green-400 mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Staff Certificado</h4>
              <p className="text-gray-300 text-sm">Entrenadores con certificaciones internacionales</p>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 text-green-400 mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Ambiente Premium</h4>
              <p className="text-gray-300 text-sm">Instalaciones modernas y espaciosas</p>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 text-green-400 mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Resultados Garantizados</h4>
              <p className="text-gray-300 text-sm">Metodologías probadas y efectivas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;