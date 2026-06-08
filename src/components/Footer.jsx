import { Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary-dark text-white pt-12 sm:pt-16 pb-8 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-11 h-11 sm:w-14 sm:h-14 flex-shrink-0 flex items-center justify-center bg-white rounded-xl p-0.5 shadow-md overflow-hidden">
                                <img
                                    src="/assets/logo.jpg"
                                    alt="Canaria Constructora"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="text-[10px] sm:text-xs font-semibold text-blue-200 uppercase tracking-widest">
                                    Constructora
                                </span>
                                <span className="text-lg sm:text-2xl font-bold text-white">
                                    Canaria
                                </span>
                            </div>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-5 text-sm">
                            Construyendo calidad de vida y futuro en Montería y la región.
                            Compromiso, innovación y excelencia en cada proyecto.
                        </p>
                        <div className="flex space-x-3">
                            <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 border-b border-primary-light pb-2 inline-block">Enlaces Rápidos</h3>
                        <ul className="space-y-2.5 sm:space-y-3">
                            <li><a href="#inicio" className="text-gray-400 hover:text-white transition-colors text-sm">Inicio</a></li>
                            <li><a href="#proyectos" className="text-gray-400 hover:text-white transition-colors text-sm">Proyectos</a></li>
                            <li><a href="#servicios" className="text-gray-400 hover:text-white transition-colors text-sm">Servicios</a></li>
                            <li><a href="#nosotros" className="text-gray-400 hover:text-white transition-colors text-sm">Nosotros</a></li>
                            <li><a href="#contactanos" className="text-gray-400 hover:text-white transition-colors text-sm">Contáctanos</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 border-b border-primary-light pb-2 inline-block">Legal</h3>
                        <ul className="space-y-2.5 sm:space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Política de Privacidad</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Términos y Condiciones</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Tratamiento de Datos</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 border-b border-primary-light pb-2 inline-block">Boletín</h3>
                        <p className="text-gray-400 mb-4 text-sm">Suscríbete para recibir noticias de nuestros nuevos lanzamientos.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Tu correo electrónico"
                                className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                            />
                            <button className="bg-primary hover:bg-primary-light text-white font-bold py-2.5 rounded-xl transition-colors text-sm">
                                Suscribirse
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6 sm:pt-8 text-center text-gray-500 text-xs sm:text-sm">
                    <p>&copy; {currentYear} Canaria Constructora. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
