import { motion } from 'framer-motion';

const Hero = () => {
    const heroImage = "/assets/MonteriaAerero.jpeg";

    return (
        <section id="inicio" className="relative w-full min-h-[85vh] flex items-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImage}
                    alt="Montería aérea"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    <p className="text-sm sm:text-base md:text-lg font-light mb-3 text-blue-200 uppercase tracking-widest">
                        Construyendo el Futuro de Montería
                    </p>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
                        Calidad, Innovación y{' '}
                        <span className="text-blue-300">Confianza</span>
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-8 max-w-xl leading-relaxed">
                        En Canaria Constructora transformamos espacios y creamos hogares.
                        Especialistas en proyectos residenciales, lotes campestres y urbanismo
                        en la región de Córdoba.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <a
                            href="#proyectos"
                            className="bg-white text-primary hover:bg-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base text-center transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 transform"
                        >
                            Ver Proyectos
                        </a>
                        <a
                            href="#contactanos"
                            className="border-2 border-white text-white hover:bg-white/15 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base text-center transition-all backdrop-blur-sm"
                        >
                            Contáctanos
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-secondary to-transparent z-10" />
        </section>
    );
};

export default Hero;
