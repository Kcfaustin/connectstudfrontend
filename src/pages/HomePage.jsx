import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { toast } from 'react-toastify';
import AuthModal from '../components/auth/AuthModal';

function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'login' });

  // Afficher le message de redirection si présent et ouvrir le modal si demandé
  useEffect(() => {
    if (location.state?.message) {
      toast.info(location.state.message);
      
      // Ouvrir le modal d'authentification si demandé
      if (location.state?.showAuthModal) {
        setAuthModal({ isOpen: true, mode: 'login' });
      }
      
      // Nettoyer le state pour éviter de re-afficher le message
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname]);

  const services = [
    { 
      name: "Design UI UX", 
      description: "Création d'interfaces utilisateur modernes et intuitives",
      color: "#4A90E2",
      icon: "🎨"
    },
    { 
      name: "Développement web", 
      description: "Solutions web complètes et performantes",
      color: "#5CB3CC", 
      icon: "💻"
    },
    { 
      name: "Développement web", 
      description: "Applications web sur mesure",
      color: "#4A6FA5",
      icon: "🔧"
    },
    { 
      name: "Rédaction web", 
      description: "Contenu optimisé pour le web",
      color: "#6B73FF",
      icon: "✍️"
    },
    { 
      name: "Développement web", 
      description: "Solutions techniques avancées",
      color: "#4A6FA5",
      icon: "⚡"
    }
  ];

  const handleLogin = () => {
    setAuthModal({ isOpen: true, mode: 'login' });
  };

  const handleSignup = () => {
    setAuthModal({ isOpen: true, mode: 'signup' });
  };

  const handleAuthSuccess = () => {
    setAuthModal({ isOpen: false, mode: 'login' });
    navigate('/dashboard');
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'login' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">ConnectStud</span>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                Services
              </a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                À propos de nous
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                Témoignages
              </a>
              <a href="#seller" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
                Devenir vendeur
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={handleLogin}
                className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Connexion
              </button>
              <button 
                onClick={handleSignup}
                className="bg-white hover:bg-gray-50 text-slate-700 border border-slate-700 px-6 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Inscription
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-gray-700 p-2">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="max-w-xl">
              <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-8">
                La plateforme qui révèle les talents étudiants
              </h1>
              <p className="text-lg text-gray-700 mb-10 leading-relaxed">
                Une solution pensée pour connecter les étudiants talentueux à ceux qui ont besoin de leurs compétences, le tout sur une même plateforme.
              </p>
              
              {/* Search Bar */}
              <div className="relative mb-8">
                <input 
                  type="text" 
                  placeholder="Quel est votre projet ? Besoin d'un logo ? d'un site vitrine?"
                  className="w-full px-6 py-4 rounded-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-gray-700 text-base shadow-sm"
                />
                <button className="absolute right-2 top-2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>

              {/* User Stats */}
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-red-400 border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">A</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-teal-400 border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">B</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-blue-400 border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">C</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-green-400 border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">D</span>
                  </div>
                </div>
                <span className="text-sm text-gray-600">Déjà plus de 3500+ étudiants ont trouvé leur client.</span>
              </div>
            </div>

            {/* Right Content - Illustrations */}
            <div className="relative flex justify-center items-center">
              <div className="relative">
                {/* Guy Hawkins */}
                <div className="absolute -top-16 left-0 text-center">
                  <div className="w-28 h-28 bg-blue-100 rounded-full flex items-center justify-center mb-3 mx-auto shadow-lg">
                    <span className="text-3xl">👨‍💻</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-md" style={{
                    marginTop: "-8rem",
                    marginLeft: "-1rem"
                  }}>
                    <p className="text-sm font-semibold text-gray-800">Guy Hawkins</p>
                    <p className="text-xs text-blue-600">Software Engineer</p>
                  </div>
                </div>

                {/* Leslie Alexander */}
                <div className="relative z-10 text-center ml-32">
                  <div className="w-36 h-36 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg">
                    <span className="text-4xl">👩‍💼</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-md">
                    <p className="text-sm font-semibold text-gray-800">Leslie Alexander</p>
                    <p className="text-xs text-blue-600">HR Manager, Google</p>
                  </div>
                </div>

                {/* Decorative wave */}
                <div className="absolute bottom-0 right-0 w-20 h-8 opacity-30">
                  <svg viewBox="0 0 100 20" className="w-full h-full text-blue-300">
                    <path d="M0,10 Q25,0 50,10 T100,10" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Services les plus demandés
            </h2>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.slice(0, 5).map((service, index) => (
              <div 
                key={index}
                className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 h-48"
                style={{ backgroundColor: service.color }}
              >
                <div className="p-6 text-white relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-2xl mb-3">{service.icon}</div>
                    <h3 className="text-lg font-bold mb-2">{service.name}</h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/10 rounded-full translate-y-6 -translate-x-6"></div>
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>

          {/* Navigation Arrow */}
          <div className="flex justify-center mt-12">
            <button className="bg-gray-100 hover:bg-gray-200 p-4 rounded-full transition-colors shadow-md">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div 
            className="relative rounded-3xl overflow-hidden px-12 py-16 text-center"
            style={{
              background: 'linear-gradient(135deg, #4A6FA5 0%, #6B8CAD 100%)'
            }}
          >
            <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
              Rejoignez notre newsletter pour découvrir les nouveaux talents<br />
              chaque semaine.
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mt-8">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Enter email to get started"
                  className="w-full px-4 py-3 rounded-lg border-none outline-none text-gray-700 text-sm"
                />
              </div>
              <button 
                className="px-6 py-3 bg-white text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                S'abonner
              </button>
            </div>

            {/* Decorative wave element */}
            <div className="absolute bottom-0 right-0 opacity-20">
              <svg width="200" height="100" viewBox="0 0 200 100" className="text-white">
                <path
                  d="M0,50 Q50,20 100,50 T200,50 L200,100 L0,100 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Logo and Description */}
            <div className="md:col-span-1">
              <div className="flex items-center mb-4">
                <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
                <span className="text-xl font-bold text-gray-900">ConnectStud</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Une solution pensée pour connecter les étudiants talentueux à ceux qui ont besoin de leurs compétences.
              </p>
              
              {/* Social Media Dots */}
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                CATÉGORIE
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Design & Graphisme</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Site et développement</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">SEO & communication</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Rédaction</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Réseau sociaux</a></li>
              </ul>
            </div>

            {/* Pages */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                PAGES
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Accueil</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">A propos de nous</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Témoignages</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Devenir vendeur</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                RESSOURCES
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Free eBooks</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Development Tutorial</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">How to - Blog</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Youtube Playlist</a></li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm">
                © Copyright 2025, All Rights Reserved by ConnectStud
              </p>
              
              {/* Social Media Icons */}
              <div className="flex space-x-2 mt-4 md:mt-0">
                <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModal.isOpen}
        mode={authModal.mode}
        onClose={closeAuthModal}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}

export default HomePage;