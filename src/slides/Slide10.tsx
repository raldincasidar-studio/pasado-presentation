import CollabLogos from '../components/CollabLogos';

export default function Slide10() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-black via-green-950/10 to-black relative overflow-hidden">
      <CollabLogos />
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-radial from-green-900/10 via-transparent to-transparent"></div>

      {/* Small context text */}
      <p className="text-2xl text-gray-500 mb-8 relative z-10">Private centers charge thousands.</p>

      {/* The Big Reveal */}
      <div className="relative z-10 mb-12">
        <div className="text-[14rem] font-bold text-transparent bg-gradient-to-br from-green-400 to-emerald-600 bg-clip-text leading-none">
          ₱0.00
        </div>
      </div>

      {/* Message */}
      <div className="max-w-4xl text-center space-y-6 relative z-10">
        <p className="text-4xl text-white font-semibold leading-relaxed">
          100% Free for all JRMSU students and alumni
        </p>
        <p className="text-2xl text-gray-400 font-light leading-relaxed">
          Because we believe that wealth should never be a barrier to success.
        </p>
      </div>

      {/* Subtle supporting statement */}
      <p className="absolute bottom-32 text-gray-600 text-lg italic">
        "Education is a right, not a privilege."
      </p>
    </div>
  );
}
