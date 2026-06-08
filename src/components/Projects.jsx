import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Home, Trees, X, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            id: 1,
            name: "Conjunto Residencial Canaria 74",
            location: "Zona Norte, Montería",
            type: "Conjunto Residencial",
            image: "/assets/ImagenesCanaria/Canaria74.jpeg",
            icon: <Home size={20} />
        },
        {
            id: 2,
            name: "La Castellana",
            location: "Montería",
            type: "Casas",
            image: "/assets/ImagenesCanaria/CassasLaCastellana.jpeg",
            icon: <Home size={20} />
        },
        {
            id: 3,
            name: "Urbanización Monteverde",
            location: "Montería",
            type: "Casas",
            image: "/assets/ImagenesCanaria/UrbMonteverde.jpeg",
            icon: <Home size={20} />
        },
        {
            id: 4,
            name: "Urb. Guadalupe",
            location: "Montería",
            type: "Casas",
            image: "/assets/ImagenesCanaria/UrbGuadalupe.jpeg",
            icon: <Home size={20} />
        },
        {
            id: 5,
            name: "Lotes Campestres",
            location: "Zona Norte, Montería",
            type: "Lotes",
            image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            icon: <Trees size={20} />
        }
    ];

    return (
        <section id="proyectos" className="py-16 sm:py-20 lg:py-24 bg-white w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">Nuestro Portafolio</p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Proyectos Destacados</h2>
                    <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white cursor-pointer"
                        >
                            <div className="h-52 sm:h-60 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                            </div>

                            <div className="absolute top-3 left-3 bg-primary text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                                {project.type}
                            </div>

                            <div className="p-4 sm:p-6 relative">
                                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1.5 group-hover:text-primary transition-colors leading-tight">
                                    {project.name}
                                </h3>
                                <div className="flex items-center text-gray-500 mb-4">
                                    <MapPin size={14} className="mr-1 flex-shrink-0" />
                                    <span className="text-xs sm:text-sm truncate">{project.location}</span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-primary font-bold text-xs uppercase tracking-wider group-hover:underline">
                                        Ver Detalles
                                    </span>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedProject(project);
                                        }}
                                        className="flex items-center gap-1 bg-gray-100 hover:bg-primary hover:text-white text-gray-700 text-xs font-bold px-3 py-2 rounded-full transition-all duration-300"
                                    >
                                        <MapPin size={12} />
                                        Ver Mapa
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-10 sm:mt-12">
                    <a
                        href="#contactanos"
                        className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white px-7 sm:px-10 py-3 rounded-full font-bold text-sm sm:text-base transition-all duration-300"
                    >
                        Ver Todos los Proyectos
                    </a>
                </div>
            </div>

            {/* Map Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex justify-between items-center p-4 sm:p-5 border-b">
                                <div className="min-w-0">
                                    <h3 className="text-base sm:text-xl font-bold text-gray-800 truncate">{selectedProject.name}</h3>
                                    <p className="text-xs sm:text-sm text-gray-500 flex items-center mt-0.5">
                                        <MapPin size={12} className="mr-1 flex-shrink-0" />
                                        {selectedProject.location}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="ml-3 p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                                >
                                    <X size={20} className="text-gray-500" />
                                </button>
                            </div>

                            <div className="h-56 sm:h-80 md:h-96 w-full bg-gray-100 relative">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight="0"
                                    marginWidth="0"
                                    src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedProject.name + " " + selectedProject.location)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                    className="absolute inset-0"
                                    title={`Mapa de ${selectedProject.name}`}
                                />
                                <div className="absolute bottom-3 right-3">
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedProject.name + " " + selectedProject.location)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white text-primary px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg shadow-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-gray-50 transition-colors"
                                    >
                                        <ExternalLink size={14} />
                                        Abrir en Google Maps
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
