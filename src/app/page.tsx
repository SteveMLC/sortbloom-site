'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-warm-cream via-white to-warm-cream">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-zen-green/5 via-bloom-pink/5 to-zen-green/10" />
        
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
          <div className="text-center md:text-left space-y-6 fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-zen-green leading-tight">
              SortBloom
            </h1>
            <p className="text-3xl md:text-4xl text-text-dark font-medium">
              Sort blocks. Watch your garden bloom.
            </p>
            <p className="text-xl md:text-2xl text-text-dark/70">
              The relaxing puzzle game that grows with you
            </p>
            
            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-6">
              <a 
                href="https://play.google.com/store/apps/details?id=com.go7studio.stakd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img 
                  src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                  alt="Get it on Google Play"
                  className="h-16 hover:scale-105 transition-transform"
                />
              </a>
              <div className="flex items-center justify-center md:justify-start">
                <span className="px-6 py-3 bg-gray-100 text-gray-600 rounded-lg font-medium">
                  🍎 Coming Soon on iOS
                </span>
              </div>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="flex justify-center fade-in">
            <div className="relative w-64 h-[500px]">
              {/* Phone Frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] shadow-2xl p-3">
                {/* Screen */}
                <div className="w-full h-full bg-gradient-to-br from-zen-green via-bloom-pink to-zen-green rounded-[2.5rem] overflow-hidden flex items-center justify-center">
                  {/* Placeholder for screenshot - colorful blocks pattern */}
                  <div className="grid grid-cols-3 gap-2 p-4">
                    <div className="w-16 h-16 bg-blue-400 rounded-lg shadow-md" />
                    <div className="w-16 h-16 bg-pink-400 rounded-lg shadow-md" />
                    <div className="w-16 h-16 bg-green-400 rounded-lg shadow-md" />
                    <div className="w-16 h-16 bg-yellow-400 rounded-lg shadow-md" />
                    <div className="w-16 h-16 bg-purple-400 rounded-lg shadow-md" />
                    <div className="w-16 h-16 bg-orange-400 rounded-lg shadow-md" />
                  </div>
                </div>
              </div>
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-zen-green mb-16 fade-in">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { emoji: '🧩', title: 'Sort Blocks', desc: 'Sort colorful blocks into matching columns' },
              { emoji: '🌸', title: 'Grow Your Garden', desc: 'Complete puzzles to grow your zen garden' },
              { emoji: '🏔️', title: 'Rise Through Ranks', desc: 'Rise through 25 ranks from Seedling to Summit' },
            ].map((step, i) => (
              <div key={i} className="text-center space-y-4 fade-in">
                <div className="text-6xl mb-4">{step.emoji}</div>
                <h3 className="text-2xl font-bold text-text-dark">{step.title}</h3>
                <p className="text-lg text-text-dark/70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-gradient-to-b from-warm-cream/30 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-zen-green mb-16 fade-in">
            Features
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { emoji: '🧘', title: 'No Timers, No Pressure', desc: 'Play at your own peaceful pace' },
              { emoji: '🌿', title: 'Garden Grows as You Play', desc: 'Watch your zen garden flourish' },
              { emoji: '🏆', title: '48 Achievements', desc: 'Unlock rewards as you progress' },
              { emoji: '🎵', title: 'Relaxing Ambient Sounds', desc: 'Immersive calming audio' },
              { emoji: '📊', title: 'Score Breakdowns & Stars', desc: 'Track your puzzle mastery' },
              { emoji: '📱', title: 'Works Offline', desc: 'Play anywhere, anytime' },
            ].map((feature, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow fade-in"
              >
                <div className="text-5xl mb-4">{feature.emoji}</div>
                <h3 className="text-xl font-bold text-text-dark mb-2">{feature.title}</h3>
                <p className="text-text-dark/70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots Placeholder */}
      <section id="screenshots" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-zen-green mb-16 fade-in">
            Experience the Zen
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { from: 'from-blue-400', to: 'to-blue-600' },
              { from: 'from-pink-400', to: 'to-pink-600' },
              { from: 'from-green-400', to: 'to-green-600' },
              { from: 'from-purple-400', to: 'to-purple-600' },
            ].map((colors, i) => (
              <div 
                key={i} 
                className={`aspect-[9/16] bg-gradient-to-br ${colors.from} ${colors.to} rounded-2xl shadow-lg fade-in flex items-center justify-center text-white/20 font-bold text-2xl`}
              >
                Screenshot
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-zen-green/10 via-bloom-pink/10 to-zen-green/10">
        <div className="max-w-4xl mx-auto text-center space-y-8 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-zen-green">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-text-dark/70">
            Download SortBloom today and find your zen
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <a 
              href="https://play.google.com/store/apps/details?id=com.go7studio.stakd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <img 
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                alt="Get it on Google Play"
                className="h-16 hover:scale-105 transition-transform"
              />
            </a>
            <span className="px-6 py-3 bg-white text-gray-600 rounded-lg font-medium shadow-md">
              🍎 Coming Soon on iOS
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zen-green text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">SortBloom</h3>
              <p className="text-white/80">Find your zen through puzzles</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Studio</h4>
              <div className="space-y-2">
                <a 
                  href="https://go7studio.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/80 hover:text-white transition-colors"
                >
                  Made by Go7Studio 🎮
                </a>
                <a 
                  href="https://go7studio.com/games" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/80 hover:text-white transition-colors"
                >
                  More Games
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <div className="space-y-2">
                <a href="/privacy" className="block text-white/80 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="/terms" className="block text-white/80 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="space-y-2">
                <a 
                  href="https://twitter.com/sortbloom" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/80 hover:text-white transition-colors"
                >
                  @sortbloom
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center text-white/60">
            <p>© 2026 Go7Studio | All rights reserved</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .fade-in-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </main>
  );
}
