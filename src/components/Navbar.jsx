import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: '#inicio' },
        { name: 'Proyectos', href: '#proyectos' },
        { name: 'Servicios', href: '#servicios' },
        { name: 'Nosotros', href: '#nosotros' },
        { name: 'Contáctanos', href: '#contactanos' },
    ];

    return (
        <>
            {/* Top Bar - solo desktop */}
            <div className="bg-primary-dark text-white py-2 text-xs lg:text-sm hidden lg:block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="flex space-x-4 xl:space-x-6">
                        <div className="flex items-center space-x-1.5">
                            <Phone size={14} />
                            <span>+57 323 254 0699</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                            <Mail size={14} />
                            <span>info@canariaconstructora.com</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-1.5">
                        <MapPin size={14} />
                        <span>Montería, Córdoba, Colombia</span>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16 md:h-20">

                        {/* Logo */}
                        <a href="#" className="flex items-center gap-2 sm:gap-3 min-w-0 group flex-shrink-0">
                            <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl bg-white border border-gray-100 shadow-sm overflow-hidden flex items-center justify-center p-0.5 transition-transform duration-300 group-hover:scale-105">
                                <img
                                    src="/assets/logo.jpg"
                                    alt="Canaria Constructora"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div className="flex flex-col justify-center min-w-0">
                                <span className="block text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-widest leading-tight">
                                    Constructora
                                </span>
                                <span className="block text-base sm:text-xl md:text-2xl font-bold text-primary leading-tight truncate group-hover:text-primary-light transition-colors">
                                    Canaria
                                </span>
                            </div>
                        </a>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-700 hover:text-primary text-sm font-medium transition-colors relative group whitespace-nowrap"
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                                </a>
                            ))}
                            <a
                                href="#contactanos"
                                className="bg-primary hover:bg-primary-light text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-300 whitespace-nowrap"
                            >
                                Cotizar
                            </a>
                        </div>

                        {/* Mobile / Tablet Menu Button */}
                        <div className="lg:hidden flex-shrink-0">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="p-2 rounded-lg text-gray-700 hover:text-primary hover:bg-gray-100 transition-colors"
                                aria-label="Menu"
                            >
                                {isOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile / Tablet Navigation Dropdown */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-white border-t border-gray-100 shadow-lg"
                        >
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col space-y-1">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="text-gray-700 hover:text-primary hover:bg-gray-50 font-medium py-3 px-2 rounded-lg border-b border-gray-100 last:border-0 transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <a
                                    href="#contactanos"
                                    onClick={() => setIsOpen(false)}
                                    className="mt-2 bg-primary hover:bg-primary-light text-white font-semibold py-3 px-4 rounded-full text-center transition-colors"
                                >
                                    Cotizar
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </>
    );
};

export default Navbar;
