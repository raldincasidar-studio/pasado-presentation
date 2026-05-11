import CollabLogos from '../components/CollabLogos';

export default function Slide9() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-black via-purple-950/20 to-black p-16 relative">
      <CollabLogos />
      
      <div className="max-w-7xl w-full grid md:grid-cols-[1.35fr_0.65fr] gap-16 items-center">
        {/* Dashboard Screenshot */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-2xl border border-purple-800/30">
          <img 
            src="/screenshot-dean-dashboard.png" 
            alt="Dean Dashboard - X-Ray Vision for Leadership"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Content Side */}
        <div className="text-white space-y-8">
          <h2 className="text-6xl font-bold leading-tight">
            X-Ray Vision<br />
            <span className="text-purple-400">for Leadership</span>
          </h2>
          <div className="space-y-6">
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              For the first time, Deans and Chairs have complete visibility.
            </p>
            <p className="text-3xl text-white font-medium leading-relaxed">
              Identify at-risk subjects <span className="text-purple-400">months before</span> the board exam.
            </p>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              Intervene with precision. Lead with data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
