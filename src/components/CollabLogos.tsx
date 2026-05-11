export default function CollabLogos() {
  return (
    <div className="absolute top-8 left-8 flex items-center gap-4 z-20">
      {/* JRMSU Logo */}
      <img 
        src="/jrmsu-logo.png" 
        alt="JRMSU Logo" 
        className="h-12 w-auto object-contain"
      />
      
      {/* Collaboration X */}
      <span className="text-white/40 text-2xl font-light">×</span>
      
      {/* Raldin Casidar Studio Logo */}
      <img 
        src="/raldin-studio-logo.png" 
        alt="Raldin Casidar Studio Logo" 
        className="h-12 w-auto object-contain"
      />
    </div>
  );
}
