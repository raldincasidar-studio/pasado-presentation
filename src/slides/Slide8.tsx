import CollabLogos from '../components/CollabLogos';

export default function Slide8() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-black p-16 relative">
      <CollabLogos />
      <div className="max-w-7xl w-full grid md:grid-cols-[0.65fr_1.35fr] gap-16 items-center">
        {/* Content Side */}
        <div className="text-white space-y-8">
          <h2 className="text-6xl font-bold leading-tight">
            Precision<br />Analytics
          </h2>
          <div className="space-y-6">
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              We don't just tell students they failed.
            </p>
            <p className="text-3xl text-white font-medium leading-relaxed">
              We tell them <span className="text-blue-400">exactly why</span>.
            </p>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              We show them exactly where to spend their time studying.
            </p>
          </div>
        </div>

        {/* Analytics Screenshot */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
          <img 
            src="/screenshot-analytics.png" 
            alt="Student Analytics - Subject Performance Radar Chart"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
