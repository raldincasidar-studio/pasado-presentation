import CollabLogos from '../components/CollabLogos';

export default function Slide1() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 relative">
      {/* Collaboration Logos in all pages */}
      <CollabLogos />

      {/* Collaboration Logos - Main Display */}
      <div className="flex items-center gap-8 mb-16">
        <img 
          src="/jrmsu-logo.png" 
          alt="JRMSU Logo" 
          className="h-24 w-auto object-contain"
        />
        <span className="text-white/60 text-5xl font-light">×</span>
        <img 
          src="/raldin-studio-logo.png" 
          alt="Raldin Casidar Studio Logo" 
          className="h-24 w-auto object-contain"
        />
      </div>

      {/* Main Title */}
      <h1 className="text-8xl md:text-9xl font-bold text-white mb-6 tracking-tight">
        Project <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Pasado</span>
      </h1>

      {/* Subtitle */}
      <p className="text-3xl md:text-4xl text-gray-400 font-light tracking-wide">
        Reinventing the Board Exam Experience
      </p>

      {/* JRMSU Badge */}
      <div className="mt-12 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full">
        <p className="text-gray-400 text-sm tracking-wider">JOSE RIZAL MEMORIAL STATE UNIVERSITY</p>
      </div>

      {/* Small hint */}
      <p className="absolute bottom-24 text-gray-600 text-sm">
        Press → or Space to continue
      </p>
    </div>
  );
}
