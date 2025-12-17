import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { Wrench, Zap, Settings, Activity, CheckCircle, Phone, Mail, MapPin, Menu, X, ChevronRight, Gauge, Shield, Award } from 'lucide-react';

const KhalilMechanic = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [bookingStep, setBookingStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleType: '',
    service: '',
    date: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { icon: <Activity className="w-8 h-8" />, title: 'Engine Diagnostics', desc: 'Advanced computer diagnostics and engine performance analysis', color: 'from-red-600 to-orange-600' },
    { icon: <Shield className="w-8 h-8" />, title: 'Brake & Suspension', desc: 'Safety-critical systems serviced to precision standards', color: 'from-orange-600 to-yellow-600' },
    { icon: <Zap className="w-8 h-8" />, title: 'Performance Tuning', desc: 'ECU remapping and performance enhancement', color: 'from-yellow-600 to-red-600' },
    { icon: <Settings className="w-8 h-8" />, title: 'Electrical & ECU', desc: 'Complex electrical repairs and programming', color: 'from-red-600 to-pink-600' },
    { icon: <Wrench className="w-8 h-8" />, title: 'General Maintenance', desc: 'Routine servicing to keep your vehicle at peak condition', color: 'from-gray-600 to-gray-800' },
    { icon: <Gauge className="w-8 h-8" />, title: 'Transmission Service', desc: 'Automatic and manual transmission specialists', color: 'from-blue-600 to-purple-600' }
  ];

  const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '12K+', label: 'Cars Serviced' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Support Available' }
  ];

  const testimonials = [
    { name: 'Thabo M.', text: 'Best service in Joburg. My BMW drives like new.', rating: 5 },
    { name: 'Sarah K.', text: 'Professional, transparent, and affordable. Highly recommend!', rating: 5 },
    { name: 'David L.', text: 'They diagnosed my engine issue in minutes. Saved me thousands.', rating: 5 }
  ];

  const vehicleTypes = ['Sedan', 'SUV', 'Truck', 'Sports Car', 'Luxury', 'Electric'];

  const HomePage = () => (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden" style={{ backgroundImage: 'url(/hero%20image.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-red-900 opacity-70"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        ></div>
        
        <div className="relative z-10 text-center px-4 max-w-6xl">
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <Gauge className="w-24 h-24 text-red-500 animate-pulse" />
              <div className="absolute inset-0 bg-red-500 blur-xl opacity-50 animate-pulse"></div>
            </div>
          </div>
          <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter">
            <span className="bg-gradient-to-r from-white via-gray-300 to-red-500 bg-clip-text text-transparent">
              PRECISION
            </span>
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-gray-400 tracking-wider">
            POWER · PERFORMANCE
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Premium automotive service where engineering meets excellence
          </p>
          <button 
            onClick={() => setCurrentPage('booking')}
            className="group relative px-12 py-5 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50"
          >
            <span className="relative z-10 flex items-center gap-3">
              BOOK SERVICE NOW
              <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-white rotate-90" />
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-b from-black to-gray-900 py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div 
              key={i}
              className="text-center transform hover:scale-110 transition-transform duration-300"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 font-semibold tracking-wider text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Preview */}
      <div className="bg-gray-900 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black text-center mb-4 tracking-tighter text-white">
            SERVICES
          </h2>
          <p className="text-center text-gray-400 text-xl mb-16">
            Engineered solutions for every automotive need
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div 
                key={i}
                className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 cursor-pointer overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="mb-4 text-red-500 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {service.desc}
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-red-500 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage('services')}
              className="px-10 py-4 bg-transparent border-2 border-red-500 text-red-500 font-bold rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-105"
            >
              VIEW ALL SERVICES
            </button>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-black py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black text-center mb-16 tracking-tighter text-white">
            CLIENT STORIES
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <div 
                key={i}
                className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-red-500 transition-all duration-300 hover:scale-105"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Award key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-300 text-lg mb-6 italic">"{test.text}"</p>
                <p className="text-red-500 font-bold">— {test.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-white tracking-tighter">
            READY TO EXPERIENCE EXCELLENCE?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Book your service today and discover the difference precision makes
          </p>
          <button 
            onClick={() => setCurrentPage('booking')}
            className="px-12 py-5 bg-black text-white font-bold text-lg rounded-full hover:scale-105 transition-all duration-300 hover:shadow-2xl"
          >
            BOOK NOW
          </button>
        </div>
      </div>
    </div>
  );

  const ServicesPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white text-center">
          OUR SERVICES
        </h1>
        <p className="text-center text-gray-400 text-xl mb-20 max-w-3xl mx-auto">
          From routine maintenance to complex diagnostics, we deliver precision engineering for every automotive challenge
        </p>

        <div className="space-y-12">
          {services.map((service, i) => (
            <div 
              key={i}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center bg-gradient-to-br from-gray-900 to-black p-8 md:p-12 rounded-3xl border border-gray-800 hover:border-red-500 transition-all duration-500 group`}
            >
              <div className="flex-1">
                <div className="text-red-500 mb-6 group-hover:scale-110 transition-transform duration-500 inline-block">
                  {React.cloneElement(service.icon, { className: 'w-16 h-16' })}
                </div>
                <h3 className="text-4xl font-black mb-4 text-white group-hover:text-red-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-lg mb-6">
                  {service.desc}
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>State-of-the-art diagnostic equipment</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Certified technicians with 15+ years experience</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span>Premium parts and manufacturer warranties</span>
                  </li>
                </ul>
              </div>
              <div className="flex-1 relative">
                <div className={`w-full h-64 rounded-2xl bg-gradient-to-br ${service.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  {React.cloneElement(service.icon, { className: 'w-32 h-32 text-white/20 group-hover:scale-110 transition-transform duration-500' })}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button 
            onClick={() => setCurrentPage('booking')}
            className="px-12 py-5 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-lg rounded-full hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/50"
          >
            BOOK A SERVICE
          </button>
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white text-center">
          OUR STORY
        </h1>
        <p className="text-center text-gray-400 text-xl mb-20 max-w-3xl mx-auto">
          Built on passion, driven by precision, trusted by thousands
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-white">Excellence in Every Detail</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              For over 15 years, we've been South Africa's trusted name in premium automotive service. Our workshop combines cutting-edge technology with old-school craftsmanship.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              From luxury sedans to performance vehicles, we treat every car with the same level of precision and care. Our team of certified technicians undergoes continuous training to stay ahead of automotive innovation.
            </p>
          </div>
          <div className="relative">
            <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-red-600 to-orange-600 opacity-20"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Settings className="w-48 h-48 text-white/20 animate-spin-slow" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: <Shield />, title: 'Certified Experts', desc: 'Factory-trained technicians' },
            { icon: <Award />, title: 'Premium Quality', desc: 'Only OEM and premium parts' },
            { icon: <Zap />, title: 'Fast Turnaround', desc: 'Same-day service available' }
          ].map((item, i) => (
            <div key={i} className="text-center p-8 bg-gray-900 rounded-2xl border border-gray-800 hover:border-red-500 transition-all duration-300 group">
              <div className="inline-block text-red-500 mb-4 group-hover:scale-110 transition-transform">
                {React.cloneElement(item.icon, { className: 'w-12 h-12' })}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience the Difference?</h2>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="px-12 py-5 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-lg rounded-full hover:scale-105 transition-all duration-300"
          >
            GET IN TOUCH
          </button>
        </div>
      </div>
    </div>
  );

  const BookingPage = () => {
    const handleSubmit = (e) => {
      e.preventDefault();
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setBookingStep(1);
        setFormData({ name: '', phone: '', email: '', vehicleType: '', service: '', date: '' });
      }, 3000);
    };

    if (isSubmitted) {
      return (
        <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center px-4">
          <div className="text-center animate-fadeIn">
            <div className="mb-8 flex justify-center">
              <CheckCircle className="w-32 h-32 text-green-500 animate-bounce" />
            </div>
            <h2 className="text-5xl font-black text-white mb-4">BOOKING CONFIRMED!</h2>
            <p className="text-xl text-gray-400">We'll contact you shortly to confirm your appointment.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white text-center">
            BOOK SERVICE
          </h1>
          <p className="text-center text-gray-400 text-xl mb-12">
            Step {bookingStep} of 3
          </p>

          <div className="bg-gradient-to-br from-gray-900 to-black p-8 md:p-12 rounded-3xl border border-gray-800">
            <form onSubmit={handleSubmit} className="space-y-8">
              {bookingStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <h2 className="text-3xl font-bold text-white mb-6">Your Information</h2>
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-all"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-all"
                  />
                </div>
              )}

              {bookingStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <h2 className="text-3xl font-bold text-white mb-6">Vehicle Type</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {vehicleTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({...formData, vehicleType: type})}
                        className={`p-6 rounded-xl border-2 font-bold transition-all duration-300 ${
                          formData.vehicleType === type
                            ? 'bg-red-600 border-red-600 text-white scale-105'
                            : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-red-500'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-red-500 focus:outline-none transition-all"
                  >
                    <option value="">Select Service Type</option>
                    {services.map((s) => (
                      <option key={s.title} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <h2 className="text-3xl font-bold text-white mb-6">Preferred Date</h2>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-red-500 focus:outline-none transition-all"
                  />
                  <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Booking Summary</h3>
                    <div className="space-y-2 text-gray-400">
                      <p><span className="text-white font-semibold">Name:</span> {formData.name}</p>
                      <p><span className="text-white font-semibold">Phone:</span> {formData.phone}</p>
                      <p><span className="text-white font-semibold">Vehicle:</span> {formData.vehicleType}</p>
                      <p><span className="text-white font-semibold">Service:</span> {formData.service}</p>
                      <p><span className="text-white font-semibold">Date:</span> {formData.date}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-6">
                {bookingStep > 1 && (
                  <button
                    type="button"
                    onClick={() => setBookingStep(bookingStep - 1)}
                    className="flex-1 px-8 py-4 bg-gray-800 border border-gray-700 text-white font-bold rounded-xl hover:bg-gray-700 transition-all"
                  >
                    BACK
                  </button>
                )}
                {bookingStep < 3 ? (
                  <button
                    type="button"
                    onClick={() => setBookingStep(bookingStep + 1)}
                    disabled={
                      (bookingStep === 1 && (!formData.name || !formData.phone || !formData.email)) ||
                      (bookingStep === 2 && (!formData.vehicleType || !formData.service))
                    }
                    className="flex-1 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    NEXT
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex-1 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:scale-105 transition-all"
                  >
                    CONFIRM BOOKING
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const ContactPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white text-center">
          CONTACT US
        </h1>
        <p className="text-center text-gray-400 text-xl mb-20">
          Get in touch with South Africa's premier automotive service
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-red-500 transition-all group">
              <Phone className="w-12 h-12 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-2">Call Us</h3>
              <p className="text-gray-400 text-lg">+27 11 123 4567</p>
              <p className="text-gray-500 mt-2">Mon - Fri: 8am - 6pm | Sat: 9am - 2pm</p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-red-500 transition-all group">
              <Mail className="w-12 h-12 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-2">Email Us</h3>
              <p className="text-gray-400 text-lg">service@modernmechanic.co.za</p>
              <p className="text-gray-500 mt-2">Response within 2 hours</p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-red-500 transition-all group">
              <MapPin className="w-12 h-12 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-2">Visit Us</h3>
              <p className="text-gray-400 text-lg">123 Performance Drive, Sandton, Johannesburg</p>
              <p className="text-gray-500 mt-2">GPS: -26.1076, 28.0567</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800">
            <h2 className="text-3xl font-bold text-white mb-6">Quick Message</h2>
            <form className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-all"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-all"
              />
              <textarea
                placeholder="Your Message"
                rows="6"
                className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-all resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-xl hover:scale-105 transition-all"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 p-12 rounded-3xl text-center">
          <h2 className="text-4xl font-black text-white mb-4">READY TO GET STARTED?</h2>
          <p className="text-white/90 text-xl mb-8">Book your service and experience precision engineering</p>
          <button 
            onClick={() => setCurrentPage('booking')}
            className="px-12 py-5 bg-black text-white font-bold text-lg rounded-full hover:scale-105 transition-all"
          >
            BOOK NOW
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-black/95 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Gauge className="w-10 h-10 text-red-500" />
            <span className="text-2xl font-black tracking-tighter">KHALIL MECHANIC</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['home', 'services', 'about', 'booking', 'contact'].map((page) => (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  setMenuOpen(false);
                }}
                className={`font-bold uppercase tracking-wider transition-all hover:text-red-500 ${currentPage === page ? 'text-red-500' : 'text-gray-400'}`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage('booking')}
            className="hidden md:block px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-full hover:scale-105 transition-all"
          >
            BOOK NOW
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white"
          >
            {menuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black border-t border-gray-800 animate-fadeIn">
            <div className="px-4 py-6 space-y-4">
              {['home', 'services', 'about', 'booking', 'contact'].map((page) => (
                <button
                  key={page}
                  onClick={() => {
                    setCurrentPage(page);
                    setMenuOpen(false);
                  }}
                  className={`block w-full text-left font-bold uppercase tracking-wider py-3 transition-all ${currentPage === page ? 'text-red-500' : 'text-gray-400'}`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Floating Book Button */}
      {currentPage !== 'booking' && (
        <button
          onClick={() => setCurrentPage('booking')}
          className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all animate-pulse hover:animate-none"
        >
          <Phone className="w-8 h-8 text-white" />
        </button>
      )}

      {/* Page Content */}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'services' && <ServicesPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'booking' && <BookingPage />}
      {currentPage === 'contact' && <ContactPage />}

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Gauge className="w-12 h-12 text-red-500" />
            <span className="text-3xl font-black tracking-tighter">KHALIL MECHANIC</span>
          </div>
          <p className="text-gray-400 mb-6">Precision · Power · Performance</p>
          <div className="flex justify-center gap-6 mb-6">
            <Phone className="w-6 h-6 text-gray-600 hover:text-red-500 cursor-pointer transition-colors" />
            <Mail className="w-6 h-6 text-gray-600 hover:text-red-500 cursor-pointer transition-colors" />
            <MapPin className="w-6 h-6 text-gray-600 hover:text-red-500 cursor-pointer transition-colors" />
          </div>
          <p className="text-gray-600 text-sm">© 2025 Khalil Mechanic. Premium Automotive Service.</p>
          <p className="text-gray-600 text-sm mt-4">
            Made by <a href="https://www.khulisamedia.co.za" target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-400 transition-colors">KhulisaMedia</a>
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default KhalilMechanic;