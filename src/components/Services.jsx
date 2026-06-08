import { motion } from 'framer-motion';
import { Home, Ruler, HardHat, TrendingUp } from 'lucide-react';

const Services = () => {
    const services = [
        {
            icon: <Home size={36} />,
            title: "Construcción Residencial",
            description: "Desarrollamos conjuntos residenciales y casas a medida, enfocados en el confort y el estilo de vida moderno."
        },
        {
            icon: <Ruler size={36} />,
            title: "Diseño Arquitectónico",
            description: "Creamos diseños innovadores y funcionales que aprovechan al máximo cada espacio y luz natural."
        },
        {
            icon: <HardHat size={36} />,
            title: "Gerencia de Proyectos",
            description: "Gestionamos integralmente obras civiles, asegurando el cumplimiento de cronogramas y presupuestos."
        },
        {
            icon: <TrendingUp size={36} />,
            title: "Venta de Lotes",
            description: "Ofrecemos lotes campestres y urbanos en zonas de alta valorización en Montería."
        }
    ];

    return (
        <section id="servicios" className="py-16 sm:py-20 lg:py-24 bg-gray-50 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">Nuestros Servicios</p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Soluciones Integrales en Construcción</h2>
                    <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group"
                        >
                            <div className="mb-5 text-primary group-hover:scale-110 transition-transform duration-300 bg-primary/5 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto">
                                {service.icon}
                            </div>
                            <h3 className="text-base sm:text-lg font-bold mb-3 text-gray-800 text-center">{service.title}</h3>
                            <p className="text-gray-600 text-center leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
