
import React, { useState, useEffect, useRef } from 'react';
import { TRACKS } from '../constants';

const TracksPage: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [showHint, setShowHint] = useState(true);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);

    // Track scroll position to update active index
    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const scrollLeft = scrollContainerRef.current.scrollLeft;
            const cardWidth = scrollContainerRef.current.offsetWidth * 0.8; // Approximate card width
            const index = Math.round(scrollLeft / cardWidth);
            if (index !== activeIndex) {
                setActiveIndex(index);
            }
            if (scrollLeft > 50 && showHint) {
                setShowHint(false);
            }
        }
    };

    // Auto-scroll logic
    const startAutoScroll = () => {
        stopAutoScroll();
        autoScrollTimer.current = setInterval(() => {
            if (scrollContainerRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
                const maxScroll = scrollWidth - clientWidth;
                
                if (scrollLeft >= maxScroll - 10) {
                    scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    const cardWidth = scrollContainerRef.current.querySelector('.track-card')?.clientWidth || 400;
                    scrollContainerRef.current.scrollBy({ left: cardWidth + 32, behavior: 'smooth' });
                }
            }
        }, 5000);
    };

    const stopAutoScroll = () => {
        if (autoScrollTimer.current) {
            clearInterval(autoScrollTimer.current);
        }
    };

    useEffect(() => {
        startAutoScroll();
        return () => stopAutoScroll();
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') {
                scrollContainerRef.current?.scrollBy({ left: -400, behavior: 'smooth' });
            } else if (e.key === 'ArrowRight') {
                scrollContainerRef.current?.scrollBy({ left: 400, behavior: 'smooth' });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const scrollToSlide = (index: number) => {
        if (scrollContainerRef.current) {
            const cardElement = scrollContainerRef.current.querySelector(`.track-card-${index}`);
            cardElement?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    };

    return (
        <div className="bg-white min-h-screen overflow-x-hidden">
            {/* 🔹 Hero Section */}
            <section className="relative bg-primary text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light/80 to-primary/40 opacity-90"></div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 flex flex-col items-start">
                    <div className="animate-fade-in-up">
                        <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight">Technical <span className="text-accent">Tracks</span></h1>
                        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl font-light leading-relaxed">
                            Explore the core thematic areas of ICISSCT 2026, fostering innovation across multiple domains.
                        </p>
                    </div>
                </div>
            </section>

            {/* 🔹 Main Content Area */}
            <section className="max-w-full mx-auto py-24 md:py-32 relative overflow-hidden">
                <div className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 mb-16">
                    <div className="max-w-3xl animate-fade-in-up">
                        <h2 className="text-3xl md:text-4xl font-black text-primary mb-8 tracking-tight flex items-center gap-4">
                            <span className="w-1.5 h-10 bg-accent rounded-full"></span>
                            Thematic Scope
                        </h2>
                        <p className="text-xl text-slate-700 leading-relaxed font-medium">
                            The conference is structured into specialized tracks to ensure deep technical engagement. Swipe to explore our domains.
                        </p>
                    </div>
                </div>

                {/* 🔹 Carousel Container */}
                <div className="relative group">
                    {/* Swipe Hint */}
                    {showHint && (
                        <div className="absolute left-1/2 -top-10 -translate-x-1/2 flex items-center gap-2 text-accent font-bold animate-bounce z-20 md:hidden">
                            <span className="material-symbols-outlined">swipe_left</span>
                            <span>Swipe Track</span>
                        </div>
                    )}

                    <div 
                        ref={scrollContainerRef}
                        onScroll={handleScroll}
                        onMouseEnter={stopAutoScroll}
                        onMouseLeave={startAutoScroll}
                        className="flex overflow-x-auto gap-6 px-4 md:px-[calc((100vw-1200px)/2+40px)] scrollbar-hide snap-x snap-mandatory pb-12"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {TRACKS.map((track, idx) => {
                            const isActive = activeIndex === idx;
                            return (
                                <div
                                    key={track.id}
                                    className={`track-card track-card-${idx} flex-shrink-0 w-[85vw] md:w-[400px] lg:w-[450px] snap-center transition-all duration-500 transform-gpu ${isActive ? 'scale-105' : 'scale-95 opacity-70 blur-[1px]'}`}
                                >
                                    <div
                                        className="group relative flex flex-col h-full gap-6 rounded-[2rem] border border-slate-200/50 bg-white/70 backdrop-blur-xl p-10 shadow-2xl shadow-slate-200/50 hover:shadow-primary/20 transition-all duration-300 overflow-hidden"
                                    >
                                        {/* Glow Effect */}
                                        <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-primary/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

                                        <div className={`relative z-10 size-20 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-2 transition-all duration-500 ${isActive ? 'scale-110 bg-primary text-white shadow-lg' : 'group-hover:bg-primary group-hover:text-white'}`}>
                                            <span className={`material-symbols-outlined text-[42px] transition-transform duration-700 ${isActive ? 'rotate-[360deg]' : ''}`}>
                                                {track.icon}
                                            </span>
                                        </div>

                                        <h3 className="relative z-10 text-primary text-2xl md:text-3xl font-black group-hover:text-accent transition-colors">{track.title}</h3>
                                        
                                        <p className="relative z-10 text-slate-600 leading-relaxed text-base md:text-lg font-medium opacity-90">
                                            {track.description}
                                        </p>

                                        <div className="relative z-10 mt-auto pt-6 flex flex-wrap gap-3">
                                            {track.tags.map(tag => (
                                                <span key={tag} className="text-[10px] md:text-xs font-black uppercase tracking-widest text-primary/70 bg-primary/5 px-4 py-2 rounded-xl border border-primary/10 transition-colors group-hover:border-accent/30">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Subtle Decorative Number */}
                                        <div className="absolute top-10 right-10 text-7xl font-black text-primary/5 select-none transition-colors group-hover:text-accent/10">
                                            0{idx + 1}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Progress Indicators */}
                    <div className="flex justify-center items-center gap-4 mt-8">
                        {TRACKS.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => scrollToSlide(idx)}
                                className={`h-2 transition-all duration-500 rounded-full ${activeIndex === idx ? 'w-12 bg-accent' : 'w-2 bg-slate-200 hover:bg-slate-300'}`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>

                    {/* Desktop Navigation Hints */}
                    <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-4 right-4 justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                            onClick={() => scrollContainerRef.current?.scrollBy({ left: -450, behavior: 'smooth' })}
                            className="size-14 rounded-full bg-white/80 backdrop-blur-md shadow-lg flex items-center justify-center text-primary pointer-events-auto hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                        >
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        <button 
                            onClick={() => scrollContainerRef.current?.scrollBy({ left: 450, behavior: 'smooth' })}
                            className="size-14 rounded-full bg-white/80 backdrop-blur-md shadow-lg flex items-center justify-center text-primary pointer-events-auto hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                        >
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TracksPage;
