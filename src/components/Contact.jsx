import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contactanos" className="py-16 sm:py-20 lg:py-24 bg-gray-50 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">Contáctanos</p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Empieza Tu Proyecto Hoy</h2>
                    <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-primary text-white rounded-2xl p-8 sm:p-10 shadow-xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full -ml-10 -mb-10 blur-2xl" />

                        <h3 className="text-xl sm:text-2xl font-bold mb-4 relative z-10">Información de Contacto</h3>
                        <p className="text-blue-100 mb-8 relative z-10 leading-relaxed text-sm sm:text-base">
                            Estamos listos para escuchar tus ideas y hacerlas realidad.
                            Visítanos, llámanos o escríbenos.
                        </p>

                        <div className="space-y-6 relative z-10">
                            <div className="flex items-start space-x-4">
                                <div className="bg-white/20 p-2.5 rounded-xl flex-shrink-0">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="font-bold text-sm sm:text-base">Teléfono</p>
                                    <p className="text-blue-100 text-sm">+57 323 254 0699</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-white/20 p-2.5 rounded-xl flex-shrink-0">
                                    <Mail size={20} />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-bold text-sm sm:text-base">Email</p>
                                    <p className="text-blue-100 text-sm break-all">info@canariaconstructora.com</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-white/20 p-2.5 rounded-xl flex-shrink-0">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="font-bold text-sm sm:text-base">Ubicación</p>
                                    <p className="text-blue-100 text-sm">Montería, Córdoba, Colombia</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-gray-100"
                    >
                        <form className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                                        Nombre Completo
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-sm"
                                        placeholder="Tu nombre"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                                        Teléfono
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-sm"
                                        placeholder="300 000 0000"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                                    Correo Electrónico
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-sm"
                                    placeholder="tucorreo@ejemplo.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                                    Mensaje
                                </label>
                                <textarea
                                    id="message"
                                    rows="4"
                                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-sm resize-none"
                                    placeholder="¿En qué podemos ayudarte?"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-primary-light text-white font-bold py-3 sm:py-4 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 transform flex justify-center items-center gap-2 text-sm sm:text-base"
                            >
                                <span>Enviar Mensaje</span>
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
