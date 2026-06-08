import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
    const aboutImage = "https://images.unsplash.com/photo-1531834685032-c34bf0d84c7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

    const features = [
        "Experiencia comprobada en el sector",
        "Equipo de profesionales calificados",
        "Compromiso con la calidad y los plazos",
        "Diseños modernos y sostenibles"
    ];

    return (
        <section id="nosotros" className="py-16 sm:py-20 lg:py-24 bg-white w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

                    {/* Image */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative">
                            <div className="absolute -top-4 -left-4 w-20 h-20 bg-primary/10 rounded-full z-0" />
                            <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-primary/10 rounded-full z-0" />
                            <motion.img
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                                src={aboutImage}
                                alt="Sobre Nosotros"
                                className="relative z-10 rounded-2xl shadow-xl w-full h-64 sm:h-80 lg:h-[400px] object-cover"
                            />
                        </div>
                    </div>

                    {/* Text */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">Sobre Nosotros</p>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-gray-900 leading-tight">
                                Construimos con Pasión y Excelencia
                            </h2>
                            <p className="text-gray-600 mb-5 leading-relaxed text-sm sm:text-base">
                                En Canaria Constructora, nos dedicamos a hacer realidad tus sueños inmobiliarios.
                                Con una trayectoria sólida en Montería y Córdoba, nos hemos consolidado como
                                líderes en el desarrollo de proyectos residenciales y urbanísticos.
                            </p>
                            <p className="text-gray-600 mb-8 leading-relaxed text-sm sm:text-base">
                                Nuestra misión es entregar hogares de alta calidad que superen las expectativas
                                de nuestros clientes, combinando diseño innovador, materiales de primera y
                                un servicio personalizado.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <CheckCircle className="text-primary mt-0.5 flex-shrink-0" size={18} />
                                        <span className="text-gray-700 font-medium text-sm sm:text-base">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
