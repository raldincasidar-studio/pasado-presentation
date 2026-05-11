import CollabLogos from '../components/CollabLogos';
import { MapPin } from 'lucide-react';

export default function Slide11() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black p-16 relative">
      <CollabLogos />
      {/* "One more thing..." signature line */}
      <p className="text-5xl text-gray-500 font-light mb-20 italic">One more thing...</p>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Map Visualization */}
        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-blue-800/30 bg-gradient-to-br from-gray-900 to-black">
          <div className="w-full h-full flex items-center justify-center p-12">
            {/* Simplified Philippines Map Representation */}
            <div className="relative w-full h-full">
              <div className="text-center mb-8">
                <h3 className="text-white text-2xl font-semibold mb-2">JRMSU Network</h3>
                <p className="text-gray-400 text-sm">6 Campuses, One Platform</p>
              </div>

              {/* Campus Pins */}
              <div className="relative w-80 h-80 mx-auto">
                {/* Stylized map background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-blue-700/20 rounded-3xl border border-blue-600/30"></div>
                
                {/* Campus markers */}
                {[
                  { name: 'Dapitan', x: '40%', y: '30%' },
                  { name: 'Dipolog', x: '35%', y: '45%' },
                  { name: 'Katipunan', x: '50%', y: '35%' },
                  { name: 'Siocon', x: '45%', y: '55%' },
                  { name: 'Tampilisan', x: '55%', y: '50%' },
                  { name: 'Siayan', x: '30%', y: '60%' },
                ].map((campus, i) => (
                  <div
                    key={i}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                    style={{ left: campus.x, top: campus.y }}
                  >
                    {/* Pin */}
                    <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center border-2 border-blue-500 shadow-lg shadow-blue-500/50">
                      <MapPin className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="w-10 h-10 bg-blue-500/20 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 group-hover:scale-150 transition-transform duration-300 animate-pulse"></div>
                    
                    {/* Label */}
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {campus.name}
                    </div>
                  </div>
                ))}

                {/* Connection lines (subtle) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                  <line x1="40%" y1="30%" x2="35%" y2="45%" stroke="#3b82f6" strokeWidth="1" />
                  <line x1="40%" y1="30%" x2="50%" y2="35%" stroke="#3b82f6" strokeWidth="1" />
                  <line x1="35%" y1="45%" x2="45%" y2="55%" stroke="#3b82f6" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="text-white space-y-8">
          <h2 className="text-6xl font-bold leading-tight">
            Unified<br />
            <span className="text-blue-400">Multi-Campus</span><br />
            Power
          </h2>
          <div className="space-y-6">
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              We didn't build this for one campus.
            </p>
            <p className="text-3xl text-white font-medium leading-relaxed">
              A student in <span className="text-blue-400">Siocon</span> now has the same resources as a student in <span className="text-blue-400">Dapitan</span>.
            </p>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              We are <span className="text-white font-semibold">one university</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
