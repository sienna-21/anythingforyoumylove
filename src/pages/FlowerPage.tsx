import React from 'react';
import BackButton from '@/components/BackButton';
import AestheticStickers from '@/components/decorations/AestheticStickers';

const FlowerPage: React.FC = () => {
  const funFacts = [
    "Hibiscus symbolizes delicate beauty and femininity",
    "In many cultures, it represents the perfect woman",
    "The flower only blooms for one day, making each one precious",
    "It's known as the 'flower of an hour' for its fleeting beauty",
    "Hibiscus tea has been enjoyed for centuries for its calming properties",
    "In Hawaii, wearing a hibiscus behind your right ear means you're single",
    "The flower comes in over 200 species worldwide",
  ];

  return (
    <div className="min-h-screen relative overflow-hidden px-4 py-24">
      <BackButton />
      <AestheticStickers />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Title */}
        <h1 className="font-script text-5xl md:text-6xl text-foreground text-center mb-3 animate-fade-up">
          Hibiscus
        </h1>
        <p className="font-body text-muted-foreground text-center mb-14 animate-fade-up italic" style={{ animationDelay: '0.1s' }}>
          your favorite flower
        </p>

        {/* Hibiscus Image */}
        <div 
          className="relative mx-auto w-72 h-72 md:w-96 md:h-96 mb-16 animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blush/40 to-soft-coral/30 animate-pulse-soft blur-xl" />
          <div className="absolute inset-4 rounded-full bg-card/80 flex items-center justify-center shadow-2xl backdrop-blur-sm">
            {/* Beautiful Hibiscus illustration */}
            <svg className="w-48 h-48 md:w-64 md:h-64" viewBox="0 0 120 120" fill="none">
              {/* Outer petals */}
              <ellipse cx="60" cy="20" rx="22" ry="28" fill="hsl(345, 70%, 60%)" opacity="0.95" />
              <ellipse cx="60" cy="100" rx="22" ry="28" fill="hsl(345, 65%, 55%)" opacity="0.9" />
              <ellipse cx="20" cy="60" rx="28" ry="22" fill="hsl(345, 68%, 58%)" opacity="0.95" />
              <ellipse cx="100" cy="60" rx="28" ry="22" fill="hsl(345, 65%, 55%)" opacity="0.9" />
              <ellipse cx="30" cy="30" rx="24" ry="18" fill="hsl(345, 72%, 62%)" opacity="0.85" transform="rotate(-45 30 30)" />
              <ellipse cx="90" cy="30" rx="24" ry="18" fill="hsl(345, 68%, 58%)" opacity="0.85" transform="rotate(45 90 30)" />
              <ellipse cx="30" cy="90" rx="24" ry="18" fill="hsl(345, 68%, 58%)" opacity="0.85" transform="rotate(45 30 90)" />
              <ellipse cx="90" cy="90" rx="24" ry="18" fill="hsl(345, 72%, 62%)" opacity="0.85" transform="rotate(-45 90 90)" />
              {/* Center */}
              <circle cx="60" cy="60" r="16" fill="hsl(45, 90%, 55%)" />
              <circle cx="60" cy="60" r="10" fill="hsl(45, 85%, 48%)" />
              <circle cx="60" cy="60" r="5" fill="hsl(40, 80%, 42%)" />
              {/* Stamen */}
              <line x1="60" y1="60" x2="60" y2="32" stroke="hsl(40, 75%, 40%)" strokeWidth="3" />
              <circle cx="60" cy="30" r="4" fill="hsl(45, 85%, 50%)" />
              <circle cx="56" cy="34" r="2.5" fill="hsl(45, 90%, 55%)" />
              <circle cx="64" cy="34" r="2.5" fill="hsl(45, 90%, 55%)" />
            </svg>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {funFacts.map((fact, index) => (
            <div
              key={index}
              className="romantic-card p-5 text-center animate-fade-up border border-blush/25"
              style={{ animationDelay: `${0.3 + index * 0.08}s` }}
            >
              <p className="font-body text-sm text-foreground/85 italic">{fact}</p>
            </div>
          ))}
        </div>

        {/* Personal message */}
        <div 
          className="romantic-card p-10 md:p-12 text-center animate-fade-up bg-card/95 border border-blush/30"
          style={{ animationDelay: '0.9s' }}
        >
          <p className="font-body text-base md:text-lg leading-loose text-foreground/90 italic">
            Yeah, I remembered, just like I want to remember every other tiny detail you tell me. I never thought of a hibiscus as such a beautiful flower, until I tried learning more and more about it. Tell me why it's your favorite, tell me every other small thing that you love, tell me everything.
          </p>
          
          {/* Small flower decoration */}
          <div className="flex justify-center mt-8">
            <svg className="w-10 h-10 text-primary/60" viewBox="0 0 50 50" fill="currentColor">
              <ellipse cx="25" cy="10" rx="8" ry="10" />
              <ellipse cx="40" cy="22" rx="10" ry="8" />
              <ellipse cx="35" cy="40" rx="8" ry="10" />
              <ellipse cx="15" cy="40" rx="8" ry="10" />
              <ellipse cx="10" cy="22" rx="10" ry="8" />
              <circle cx="25" cy="25" r="5" fill="hsl(45, 85%, 60%)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowerPage;
