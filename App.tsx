
import React, { useState, useEffect } from 'react';
import { IMAGES, TRACKS, IMPORTANT_DATES } from './constants';
import Countdown from './components/Countdown';
import ChatAssistant from './components/ChatAssistant';
import RegistrationModal from './components/RegistrationModal';

const App: React.FC = () => {
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent background scrolling when an overlay is active
  useEffect(() => {
    if (isMenuOpen || isRegModalOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isMenuOpen, isRegModalOpen]);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Committee', href: '#committee' }
  ];

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col w-full">
      {/* Top Bar */}
      <div className="hidden sm:block bg-primary text-white/90 px-4 py-2 border-b border-white/5 shrink-0">
        <div className="max-w-[1200px] mx-auto flex justify-between items-center">
          <div className="text-[10px] md:text-xs font-medium flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px]">mail</span>
              <span>contact@gardencity.university</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="material-symbols-outlined text-[14px]">call</span>
              <span>+91 80 6648 7600</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {['public', 'photo_camera', 'close', 'business_center', 'smart_display'].map((icon, i) => (
              <a key={i} href="#" className="hover:text-accent transition-colors">
                <span className="material-symbols-outlined text-[14px] md:text-[16px]">{icon}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300 transform-gpu sticky-header">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-10 h-16 md:h-20 lg:h-24 flex items-center justify-between">
          <div className="h-10 md:h-14 lg:h-20 flex items-center">
            <img 
              alt="Garden City University Logo" 
              className="h-full w-auto object-contain" 
              src={IMAGES.logo} 
            />
          </div>
          
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                className="text-[#111318] text-sm font-semibold hover:text-primary transition-colors uppercase tracking-wider" 
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-6">
            <button 
              onClick={() => setIsRegModalOpen(true)}
              className="flex items-center justify-center rounded h-10 md:h-12 px-4 md:px-6 lg:px-8 bg-primary hover:bg-primary-light transition-all text-white text-[11px] md:text-xs lg:text-sm font-bold shadow-md uppercase tracking-widest whitespace-nowrap active:scale-95"
            >
              Register Now
            </button>
            
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden flex items-center justify-center rounded-lg size-10 md:size-12 text-primary hover:bg-gray-50 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-2xl md:text-3xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-background-dark text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40 z-10"></div>
          <div 
            className="w-full h-full bg-cover bg-center scale-105 transform-gpu" 
            style={{ backgroundImage: `url('${IMAGES.hero}')` }}
          />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 py-24 md:py-32 lg:py-40 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/20 mb-8 backdrop-blur-md">
            <span className="material-symbols-outlined text-accent text-sm">calendar_month</span>
            <span className="text-sm font-medium text-gray-100">April 9-10, 2026</span>
            <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-accent/60"></span>
            <span className="hidden sm:inline text-sm font-medium text-gray-100">Bengaluru, India</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black leading-[1.05] tracking-tight mb-8 max-w-4xl">
            Innovations in <br/><span className="text-accent">Sustainable Technology</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 max-w-2xl mb-12 font-light leading-relaxed">
            Join leading academics, researchers, and industry experts at Garden City University to explore cutting-edge advancements shaping our sustainable future.
          </p>
          <div className="flex flex-wrap gap-5 mb-20 w-full md:w-auto">
            <button 
              onClick={() => setIsRegModalOpen(true)}
              className="w-full sm:w-auto min-w-[180px] md:min-w-[220px] rounded h-14 md:h-16 px-10 bg-accent hover:bg-accent-hover text-white text-base font-bold shadow-xl shadow-accent/20 transition-all transform hover:-translate-y-1 uppercase tracking-widest active:translate-y-0"
            >
              Register Now
            </button>
            <button className="w-full sm:w-auto min-w-[180px] md:min-w-[220px] rounded h-14 md:h-16 px-10 bg-white/5 hover:bg-white/10 border border-white/30 text-white text-base font-bold backdrop-blur-sm transition-all uppercase tracking-widest active:scale-95">
              Submit Paper
            </button>
          </div>
          
          <Countdown />
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 py-24 space-y-32 w-full">
        {/* Tracks Section */}
        <section id="about">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-primary text-3xl md:text-4xl font-black leading-tight mb-6 flex items-center gap-4">
                <span className="w-1.5 h-10 bg-accent rounded-full"></span>
                Conference Tracks
              </h2>
              <p className="text-gray-800 text-lg leading-relaxed font-medium">
                Explore our comprehensive tracks designed to foster interdisciplinary dialogue and innovation at the forefront of global sustainability.
              </p>
            </div>
            <a className="text-primary font-bold hover:text-accent transition-all flex items-center gap-2 border-b-2 border-primary/10 hover:border-accent pb-1" href="#schedule">
              View Full Schedule <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {TRACKS.map(track => (
              <div key={track.id} className="group relative flex flex-col gap-6 rounded-2xl border border-gray-100 bg-white p-8 md:p-10 hover:shadow-2xl transition-all transform-gpu hover:-translate-y-2">
                <div className="size-16 md:size-20 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-2 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <span className="material-symbols-outlined text-[36px] md:text-[42px]">{track.icon}</span>
                </div>
                <h3 className="text-primary text-2xl font-bold">{track.title}</h3>
                <p className="text-slate-700 leading-relaxed text-base font-medium">
                  {track.description}
                </p>
                <div className="mt-auto pt-6 flex gap-3">
                  {track.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-primary/60 bg-primary/5 px-3 py-1.5 rounded border border-primary/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Dates & Speaker Highlight - Vertical Stack Update */}
        <section className="grid grid-cols-1 gap-16 md:gap-20 items-start">
          {/* Important Dates Card */}
          <div className="bg-white px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16 rounded-3xl shadow-xl shadow-primary/10 border border-gray-200 relative group overflow-visible">
            {/* Background Icon Decoration */}
            <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none overflow-hidden">
                <span className="material-symbols-outlined text-[150px] md:text-[200px] -rotate-12">calendar_today</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-black mb-14 text-primary flex items-center gap-3 relative z-10 pl-2 md:pl-4">
                <span className="material-symbols-outlined text-accent text-3xl sm:text-4xl">event_upcoming</span>
                Important Dates
            </h3>

            <div className="relative ml-8 sm:ml-10 md:ml-6 border-l-2 border-gray-200 space-y-16 overflow-visible">
              {IMPORTANT_DATES.map((d, i) => (
                <div key={d.id} className="relative group/item overflow-visible">
                  <div className={`absolute -left-[21px] size-10 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white transition-all duration-300 z-20 ${d.isActive ? 'bg-primary text-white scale-110' : 'bg-white border-2 border-primary text-primary group-hover/item:bg-primary/5'}`}>
                    {d.isActive && <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></div>}
                    <span className="material-symbols-outlined text-[20px]">{d.icon}</span>
                  </div>
                  
                  <div className="flex flex-col max-w-full overflow-visible pl-14 md:pl-20">
                    <span className={`text-[10px] md:text-[11px] font-black uppercase tracking-[0.15em] mb-4 px-4 py-1.5 rounded w-fit border shadow-sm ${d.isActive ? 'bg-accent text-white border-accent' : 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                        {d.date}
                    </span>
                    <h4 className="text-lg md:text-2xl font-black text-primary group-hover/item:text-accent transition-colors leading-tight break-words pr-4">
                      {d.title}
                    </h4>
                    <p className="text-slate-600 text-sm md:text-base mt-3 leading-relaxed max-w-2xl font-medium opacity-90 break-words pr-4">
                      {d.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Speaker Highlight Card - Now Below Dates */}
          <div id="speakers" className="relative h-full min-h-[400px] md:min-h-[500px] rounded-3xl overflow-hidden group shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent z-10"></div>
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-1000 transform-gpu group-hover:scale-110" 
              style={{ backgroundImage: `url('${IMAGES.speaker}')` }}
            />
            <div className="absolute bottom-0 left-0 p-8 md:p-14 z-20 text-white w-full">
              <span className="material-symbols-outlined text-[40px] md:text-[56px] text-accent mb-4 md:mb-6 opacity-80">format_quote</span>
              <blockquote className="text-2xl md:text-4xl font-black leading-tight mb-6 italic max-w-3xl">
                "Sustainability is no longer about doing less harm. It's about doing more good."
              </blockquote>
              <p className="text-base md:text-xl text-gray-300 mb-8 font-medium tracking-wide">— Dr. Sarah Chen, Keynote Speaker</p>
              <button className="bg-white text-primary px-8 py-4 rounded font-bold text-sm hover:bg-accent hover:text-white transition-all duration-300 inline-flex items-center gap-3 uppercase tracking-widest shadow-xl active:scale-95">
                View All Speakers <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile/Tablet Menu Drawer */}
      <div className={`fixed inset-0 z-[100] lg:hidden transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className={`absolute right-0 top-0 bottom-0 w-[280px] md:w-[380px] bg-white shadow-2xl transition-transform duration-300 ease-out transform-gpu ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="p-6 md:p-10 flex justify-between items-center border-b border-gray-100">
              <img alt="GCU Logo" className="h-8 md:h-12 w-auto object-contain" src={IMAGES.logo} />
              <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-3xl md:text-4xl">close</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-8 px-6 md:px-10 space-y-6 md:space-y-10">
              {navItems.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href} 
                  onClick={handleNavClick}
                  className="block text-xl md:text-3xl font-bold text-primary hover:text-accent transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="p-6 md:p-10 border-t border-gray-100 bg-gray-50">
              <button 
                onClick={() => { setIsRegModalOpen(true); setIsMenuOpen(false); }}
                className="w-full bg-primary text-white py-4 md:py-6 rounded font-bold uppercase tracking-widest shadow-lg active:scale-95 transition-all text-sm md:text-lg"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white pt-24 pb-10 border-t-4 border-accent shrink-0">
        <div className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 md:gap-x-16 gap-y-16 mb-20">
            <div className="col-span-1 order-1">
              <div className="flex items-center mb-8 bg-white p-4 rounded shadow-inner w-fit">
                <img 
                  alt="Garden City University Logo" 
                  className="h-12 md:h-14 w-auto object-contain" 
                  src={IMAGES.logo} 
                />
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-8">
                An institution of heritage and excellence. Garden City University is committed to fostering innovation that addresses global challenges through rigorous academic inquiry.
              </p>
              <div className="flex gap-5">
                {['public', 'photo_camera', 'close'].map(icon => (
                  <a key={icon} className="text-gray-400 hover:text-accent transition-colors" href="#">
                    <span className="material-symbols-outlined text-[20px]">{icon}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="col-span-1 order-4 md:order-2 lg:order-4">
              <h3 className="font-black text-base uppercase tracking-[0.2em] mb-8 text-white flex items-center gap-2">
                Location
                <span className="w-8 h-[2px] bg-accent"></span>
              </h3>
              <div className="w-full h-44 md:h-48 lg:h-44 rounded-xl overflow-hidden bg-primary-light relative shadow-inner group">
                <div 
                  className="w-full h-full bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700" 
                  style={{ backgroundImage: `url('${IMAGES.map}')` }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <a href="https://maps.app.goo.gl/uZTct1CB7gANPRxQA" target="_blank" rel="noopener noreferrer" className="bg-primary/80 backdrop-blur-md border border-white/10 text-white px-5 py-2.5 rounded text-[10px] font-black uppercase tracking-widest hover:bg-accent transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">map</span>
                    Explore Map
                  </a>
                </div>
              </div>
            </div>
            <div className="col-span-1 order-2 md:order-3 lg:order-2">
              <h3 className="font-black text-base uppercase tracking-[0.2em] mb-8 text-white flex items-center gap-2">
                Quick Links
                <span className="w-8 h-[2px] bg-accent"></span>
              </h3>
              <ul className="space-y-4 text-sm text-gray-300">
                {['Call for Papers', 'Registration Guidelines', 'Conference Program', 'Venue & Accommodation', 'Contact Us'].map(link => (
                  <li key={link}><a className="hover:text-accent hover:translate-x-1 transition-all inline-block py-0.5" href="#">{link}</a></li>
                ))}
              </ul>
            </div>
            <div className="col-span-1 order-3 md:order-4 lg:order-3">
              <h3 className="font-black text-base uppercase tracking-[0.2em] mb-8 text-white flex items-center gap-2">
                Contact Info
                <span className="w-8 h-[2px] bg-accent"></span>
              </h3>
              <ul className="space-y-6 text-sm text-gray-300">
                <li className="flex items-start gap-4">
                  <a href="https://maps.app.goo.gl/uZTct1CB7gANPRxQA" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group/loc">
                    <span className="material-symbols-outlined text-accent text-[22px] group-hover/loc:scale-110 transition-transform">location_on</span>
                    <span className="leading-relaxed group-hover/loc:text-accent transition-colors">Garden City University,<br/>16th KM, Old Madras Road,<br/>Bengaluru, 560049</span>
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-accent text-[22px]">call</span>
                  <span>+91 80 6648 7600</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-accent text-[22px]">mail</span>
                  <span className="break-all">conference@gardencity.university</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 text-center md:text-left">
            <p>© 2026 Garden City University. Excellence in Education.</p>
            <div className="flex gap-8">
              <a className="hover:text-accent transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-accent transition-colors" href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chat Assistant */}
      <ChatAssistant />

      {/* Registration Modal */}
      <RegistrationModal isOpen={isRegModalOpen} onClose={() => setIsRegModalOpen(false)} />
    </div>
  );
};

export default App;
