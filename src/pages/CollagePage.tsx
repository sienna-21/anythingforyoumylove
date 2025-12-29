import React from 'react';
import BackButton from '@/components/BackButton';
import AestheticStickers from '@/components/decorations/AestheticStickers';
import photo1 from '@/assets/photo1.jpg';
import photo2 from '@/assets/photo2.jpg';
import photo3 from '@/assets/photo3.jpg';
import photo4 from '@/assets/photo4.jpg';
import photo5 from '@/assets/photo5.jpg';
import photo6 from '@/assets/photo6.jpg';

const CollagePage: React.FC = () => {
  const photos = [
    { src: photo1, rotation: -12, top: '2%', left: '2%', zIndex: 10 },
    { src: photo2, rotation: 8, top: '5%', left: '65%', zIndex: 12 },
    { src: photo3, rotation: -5, top: '35%', left: '5%', zIndex: 14 },
    { src: photo4, rotation: 10, top: '40%', left: '70%', zIndex: 11 },
    { src: photo5, rotation: -8, top: '65%', left: '0%', zIndex: 13 },
    { src: photo6, rotation: 6, top: '70%', left: '68%', zIndex: 15 },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden px-4 py-24">
      <BackButton />
      <AestheticStickers />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title */}
        <h1 className="font-script text-4xl md:text-5xl text-foreground text-center mb-20 animate-fade-up">
          You, being you
        </h1>

        {/* Collage and Text Container */}
        <div className="relative min-h-[800px] md:min-h-[900px]">
          {/* Photo Collage - positioned absolutely */}
          <div className="absolute inset-0">
            {photos.map((photo, index) => (
              <div
                key={index}
                className="absolute photo-frame w-32 h-40 md:w-40 md:h-52 lg:w-48 lg:h-60 animate-fade-up"
                style={{
                  transform: `rotate(${photo.rotation}deg)`,
                  top: photo.top,
                  left: photo.left,
                  animationDelay: `${0.1 + index * 0.15}s`,
                  zIndex: photo.zIndex,
                }}
              >
                <img 
                  src={photo.src} 
                  alt="" 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Text overlaid in center */}
          <div className="relative z-20 flex items-center justify-center min-h-[800px] md:min-h-[900px] px-4">
            <div 
              className="romantic-card max-w-2xl p-10 md:p-14 bg-card/95 backdrop-blur-md animate-fade-up border border-blush/30"
              style={{ animationDelay: '0.6s' }}
            >
              <p className="font-body text-base md:text-lg leading-loose text-foreground/90 text-center first-letter:text-4xl first-letter:font-script first-letter:text-primary first-letter:mr-1">
                You are the kind of beauty that stops time— Every glance, every smile, every curve of your face feels like it was crafted by something divine, as if angels themselves whispered your name into existence. Almost as if those angels were made, using you as an inspiration. I swear, I've never seen anyone like you, no one even comes close to your existence, the way your presence fills a room, the way your eyes hold galaxies, or the way your laughter lingers around in the air like a melody that refuses to fade.
              </p>
              <p className="font-body text-base md:text-lg leading-loose text-foreground/90 text-center mt-8">
                Don't ever doubt the fact that there will never be a girl like you, because there is only one of you, you are the type of 1/1, the type of rare, people pray and beg for, you are perfection in a whole. You are my angel, my muse, my constant awe, and I want to carry that truth with you forever. You are without a question, THE most beautiful girl I have ever laid my eyes on, inside and out.
              </p>
              
              {/* Small heart decoration */}
              <div className="flex justify-center mt-10">
                <svg className="w-8 h-8 text-primary/50 animate-pulse-soft" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollagePage;
