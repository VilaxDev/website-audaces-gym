import React from "react";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url('https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20 md:mt-0">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            <span className="block">AUDACES</span>
            <span className="block text-green-400">GYM</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
            El gimnasio más prestigioso de Huancayo. Transforma tu cuerpo,
            fortalece tu mente, conquista tus límites.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection("planes")}
            className="bg-green-400 hover:bg-green-500 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 shadow-lg"
          >
            <span>ÚNETE AHORA</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => scrollToSection("nosotros")}
            className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>CONOCE MÁS</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center">
          <div className="text-white">
            <div className="text-3xl font-bold text-green-400">500+</div>
            <div className="text-sm uppercase tracking-wide">
              Miembros Activos
            </div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-green-400">8</div>
            <div className="text-sm uppercase tracking-wide">
              Años de Experiencia
            </div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-green-400">15+</div>
            <div className="text-sm uppercase tracking-wide">
              Entrenadores Certificados
            </div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-green-400">24/7</div>
            <div className="text-sm uppercase tracking-wide">
              Disponibilidad
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
