import CollabLogos from '../components/CollabLogos';

export default function Slide5() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black relative overflow-hidden">
      <CollabLogos />
      
      {/* Subtle spotlight effect */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-transparent to-transparent"></div>
      
      {/* App Icon Placeholder */}
      <img 
        src="/jrmsu-logo.png" 
        alt="Project Pasado App Icon"
        className="mb-16 h-40 w-40 object-contain transform hover:scale-105 transition-transform duration-300 relative z-10 drop-shadow-2xl"
      />

      {/* The Reveal - Giant Text */}
      <h1 className="text-[10rem] md:text-[12rem] font-bold text-white mb-8 tracking-tighter leading-none relative z-10">
        PROJECT
      </h1>
      <h1 className="text-[10rem] md:text-[12rem] font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-12 tracking-tighter leading-none relative z-10">
        PASADO
      </h1>

      {/* Tagline */}
      <p className="text-3xl text-gray-400 font-light relative z-10">
        One powerful platform.
      </p>
    </div>
  );
}
