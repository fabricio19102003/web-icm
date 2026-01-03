import { useState, useEffect } from 'react';
import ThreeBackground from './ThreeBackground';

const LandingPage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Toggle Mobile Menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Scroll Animations
    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal');

        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            const elementVisible = 150;

            reveals.forEach((reveal) => {
                const elementTop = reveal.getBoundingClientRect().top;
                if (elementTop < windowHeight - elementVisible) {
                    reveal.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll(); // Check on load

        return () => window.removeEventListener('scroll', revealOnScroll);
    }, []);

    return (
        <div className="antialiased text-white">
            {/* 3D Background */}
            <ThreeBackground />

            {/* Navigation */}
            <nav className="fixed w-full z-50 glass-nav transition-all duration-300" id="navbar">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <a href="#" className="text-2xl font-bold tracking-wider flex items-center gap-2">
                        <i className="fa-solid fa-church text-amber-400"></i>
                        <span>ICM</span>
                    </a>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#inicio" className="text-gray-300 hover:text-amber-400 transition-colors text-sm uppercase tracking-widest">Inicio</a>
                        <a href="#nosotros" className="text-gray-300 hover:text-amber-400 transition-colors text-sm uppercase tracking-widest">Nosotros</a>
                        <a href="#ministerios" className="text-gray-300 hover:text-amber-400 transition-colors text-sm uppercase tracking-widest">Ministerios</a>
                        <a href="#contacto" className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-full transition-all btn-glow">Visítanos</a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button id="mobile-menu-btn" className="md:hidden text-2xl text-white" onClick={toggleMenu}>
                        <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                <div id="mobile-menu" className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-black border-t border-white/10 absolute w-full`}>
                    <div className="flex flex-col p-6 space-y-4 text-center">
                        <a href="#inicio" className="text-white hover:text-amber-400 py-2" onClick={() => setIsMenuOpen(false)}>Inicio</a>
                        <a href="#nosotros" className="text-white hover:text-amber-400 py-2" onClick={() => setIsMenuOpen(false)}>Nosotros</a>
                        <a href="#ministerios" className="text-white hover:text-amber-400 py-2" onClick={() => setIsMenuOpen(false)}>Ministerios</a>
                        <a href="#contacto" className="text-amber-400 font-bold py-2" onClick={() => setIsMenuOpen(false)}>Visítanos</a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
                <div className="relative z-10 px-6 container mx-auto">
                    <div className="max-w-3xl reveal">
                        <span className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-400 text-sm font-semibold tracking-wider mb-6 border border-amber-500/30">
                            BIENVENIDO A CASA
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                            Iglesia Cristiana <br />
                            <span className="text-gold-gradient">Misionera</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl font-light leading-relaxed">
                            Somos una comunidad apasionada por Jesús, comprometida con llevar luz a las naciones y transformar vidas a través del amor y la verdad.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4">
                            <a href="#contacto" className="px-8 py-4 bg-amber-500 text-slate-900 rounded-full font-bold text-lg hover:bg-amber-400 transition-all btn-glow shadow-lg shadow-amber-500/20 text-center">
                                Nuestros Horarios
                            </a>
                            <a href="#nosotros" className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm text-center">
                                Conócenos
                            </a>
                        </div>
                    </div>
                </div>
                
                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-70 z-20">
                    <i className="fa-solid fa-chevron-down text-2xl"></i>
                </div>
            </header>

            {/* About Section */}
            <section id="nosotros" className="py-24 relative bg-black/80 z-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="reveal relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-amber-500 to-white/20 rounded-2xl blur-lg opacity-20"></div>
                            <div className="relative glass rounded-2xl p-8 md:p-12 overflow-hidden">
                                <i className="fa-solid fa-quote-left text-4xl text-amber-500 mb-6 opacity-50"></i>
                                <h3 className="text-3xl font-bold mb-6">Nuestra Visión</h3>
                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    Ser una iglesia que impacta la ciudad y las naciones, formando discípulos que manifiesten el Reino de Dios en cada área de la sociedad.
                                </p>
                                <h3 className="text-3xl font-bold mb-6">Nuestra Misión</h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Evangelizar, afirmar, discipular y enviar líderes capaces de transformar su entorno con el mensaje de esperanza de Jesucristo.
                                </p>
                            </div>
                        </div>
                        <div className="reveal">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">Fe que mueve <span className="text-amber-400">Montañas</span></h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                En ICM, creemos que cada persona tiene un propósito divino. No somos solo un edificio, somos una familia. Aquí encontrarás un lugar para crecer, servir y conectarte con Dios de una manera genuina.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-4">
                                    <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                                        <i className="fa-solid fa-heart"></i>
                                    </span>
                                    <span className="text-lg">Amor incondicional</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <span className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                                        <i className="fa-solid fa-book-bible"></i>
                                    </span>
                                    <span className="text-lg">Enseñanza Bíblica</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                                        <i className="fa-solid fa-users"></i>
                                    </span>
                                    <span className="text-lg">Comunidad Unida</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ministries Section */}
            <section id="ministerios" className="py-24 bg-neutral-950 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16 reveal">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestros <span className="text-amber-400">Ministerios</span></h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">Hay un lugar especial para ti y tu familia. Conéctate y sirve en el área que más te apasione.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="group reveal cursor-pointer">
                            <div className="glass p-8 rounded-2xl h-full transition-all duration-300 hover:bg-white/5 hover:-translate-y-2 border-t-4 border-white">
                                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white text-3xl mb-6 group-hover:scale-110 transition-transform">
                                    <i className="fa-solid fa-child-reaching"></i>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">ICM Kids</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Un espacio seguro y divertido donde los niños aprenden sobre el amor de Jesús a través de juegos y enseñanzas creativas.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="group reveal cursor-pointer" style={{ transitionDelay: '100ms' }}>
                            <div className="glass p-8 rounded-2xl h-full transition-all duration-300 hover:bg-white/10 hover:-translate-y-2 border-t-4 border-amber-500">
                                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400 text-3xl mb-6 group-hover:scale-110 transition-transform">
                                    <i className="fa-solid fa-fire"></i>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">Jóvenes Radicales</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Una generación apasionada que busca marcar la diferencia, desafiando la cultura actual con los valores del Reino.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="group reveal cursor-pointer" style={{ transitionDelay: '200ms' }}>
                            <div className="glass p-8 rounded-2xl h-full transition-all duration-300 hover:bg-white/5 hover:-translate-y-2 border-t-4 border-white">
                                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white text-3xl mb-6 group-hover:scale-110 transition-transform">
                                    <i className="fa-solid fa-hands-holding-circle"></i>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">Acción Social</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Extendemos nuestras manos a los necesitados, llevando alimentos, ropa y esperanza a nuestra comunidad local.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Verse Section / Parallax Feel */}
            <section className="py-32 relative overflow-hidden flex items-center justify-center z-10 bg-black">
                <div className="absolute inset-0 bg-amber-900/10"></div>
                <div className="relative z-10 container mx-auto px-6 text-center reveal">
                    <i className="fa-solid fa-quote-right text-6xl text-amber-400/30 mb-8 block mx-auto"></i>
                    <h2 className="text-3xl md:text-5xl font-serif italic font-bold leading-tight mb-6">
                        "Por tanto, id, y haced discípulos a todas las naciones..."
                    </h2>
                    <p className="text-xl text-amber-400 font-bold tracking-widest uppercase">Mateo 28:19</p>
                </div>
            </section>

            {/* Schedule & Location */}
            <section id="contacto" className="py-24 bg-neutral-950 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="glass rounded-3xl overflow-hidden shadow-2xl shadow-amber-900/10 border border-white/5">
                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            {/* Info Column */}
                            <div className="p-10 md:p-16 flex flex-col justify-center">
                                <h2 className="text-4xl font-bold mb-8">Te Esperamos</h2>
                                
                                <div className="space-y-8">
                                    <div className="flex items-start gap-4">
                                        <div className="mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-400 shrink-0">
                                            <i className="fa-regular fa-clock"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white">Nuestros Horarios</h4>
                                            <ul className="text-gray-400 mt-2 space-y-1">
                                                <li><strong className="text-white">Domingos:</strong> 10:00 AM (Culto General)</li>
                                                <li><strong className="text-white">Miércoles:</strong> 7:30 PM (Estudio Bíblico)</li>
                                                <li><strong className="text-white">Viernes:</strong> 8:00 PM (Reunión de Jóvenes)</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-400 shrink-0">
                                            <i className="fa-solid fa-map-location-dot"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white">Ubicación</h4>
                                            <p className="text-gray-400 mt-2">
                                                Av. Principal #123, Zona Centro<br />
                                                Tu Ciudad, País
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-amber-400 shrink-0">
                                            <i className="fa-solid fa-phone"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white">Contáctanos</h4>
                                            <p className="text-gray-400 mt-2">+123 456 7890</p>
                                            <p className="text-gray-400">info@icm-iglesia.com</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 flex gap-4">
                                    <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                                        <i className="fa-brands fa-facebook-f"></i>
                                    </a>
                                    <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-amber-500 hover:border-amber-500 transition-all">
                                        <i className="fa-brands fa-instagram"></i>
                                    </a>
                                    <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-red-600 hover:border-white transition-all">
                                        <i className="fa-brands fa-youtube"></i>
                                    </a>
                                </div>
                            </div>

                            {/* Map/Image Placeholder Column */}
                            <div className="relative bg-neutral-900 min-h-[400px] lg:min-h-full flex items-center justify-center p-8 group overflow-hidden">
                                <div className="absolute inset-0 bg-black opacity-60 z-0"></div>
                                <div className="relative z-10 text-center">
                                    <i className="fa-solid fa-location-dot text-6xl text-white mb-4 drop-shadow-lg"></i>
                                    <h3 className="text-2xl font-bold">Ven a Conocernos</h3>
                                    <button className="mt-6 px-6 py-2 bg-white text-slate-900 rounded-full font-bold hover:bg-gray-200 transition-colors">
                                        Ver en Google Maps
                                    </button>
                                </div>
                                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-amber-500 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 border-t border-white/5 text-center text-gray-500 text-sm bg-black z-10 relative">
                <p>&copy; 2024 ICM - Iglesia Cristiana Misionera. Todos los derechos reservados.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
