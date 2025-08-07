import React from "react";
import { Dumbbell, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-green-400 rounded-full flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-black font-bold" />
              </div>
              <span className="text-2xl font-bold">AUDACES GYM</span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              El gimnasio más prestigioso de Huancayo. Transformamos vidas a
              través del fitness y la dedicación.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://web.facebook.com/TimeGym.GimnasioHuancayo"
                className="w-10 h-10 bg-gray-800 hover:bg-green-400 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/explore/locations/124710945588945/audaces-gym/recent/"
                className="w-10 h-10 bg-gray-800 hover:bg-green-400 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-green-400 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-green-400 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {[
                { name: "Inicio", id: "inicio" },
                { name: "Nosotros", id: "nosotros" },
                { name: "Servicios", id: "servicios" },
                { name: "Galería", id: "galeria" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-green-400 transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-400">Entrenamiento Personal</span>
              </li>
              <li>
                <span className="text-gray-400">Clases Grupales</span>
              </li>
              <li>
                <span className="text-gray-400">Nutrición Deportiva</span>
              </li>
              <li>
                <span className="text-gray-400">Evaluación Corporal</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <div className="space-y-3">
              <p className="text-gray-400">
                <span className="text-green-400">Dirección:</span>
                <br />
                Jirón Omar Yali 145
                <br />
                Huancayo, Perú
              </p>
              <p className="text-gray-400">
                <span className="text-green-400">Teléfono:</span>
                <br />
                +51 912 499 877
              </p>
              <p className="text-gray-400">
                <span className="text-green-400">Email:</span>
                <br />
                info@audacesgym.pe
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Audaces Gym. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-300"
              >
                Política de Privacidad
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-300"
              >
                Términos de Servicio
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
