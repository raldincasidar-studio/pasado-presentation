import CollabLogos from '../components/CollabLogos';
import { MonitorPlay, TrendingUp, Library } from 'lucide-react';

export default function Slide4() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-black to-gray-900 p-16 relative">
      <CollabLogos />
      {/* Title */}
      <h2 className="text-5xl text-gray-400 font-light mb-24">The Three Breakthroughs</h2>

      {/* Three Icons */}
      <div className="grid md:grid-cols-3 gap-16 max-w-6xl w-full">
        {/* Exam Simulator */}
        <div className="flex flex-col items-center text-center space-y-6 group">
          <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
            <MonitorPlay className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
          <h3 className="text-3xl font-semibold text-white">Exam Simulator</h3>
          <p className="text-xl text-gray-400 font-light">
            Professional testing environment
          </p>
        </div>

        {/* Analytics Engine */}
        <div className="flex flex-col items-center text-center space-y-6 group">
          <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
            <TrendingUp className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
          <h3 className="text-3xl font-semibold text-white">Analytics Engine</h3>
          <p className="text-xl text-gray-400 font-light">
            Personalized performance insights
          </p>
        </div>

        {/* Resource Library */}
        <div className="flex flex-col items-center text-center space-y-6 group">
          <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
            <Library className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
          <h3 className="text-3xl font-semibold text-white">Resource Library</h3>
          <p className="text-xl text-gray-400 font-light">
            Digital learning materials
          </p>
        </div>
      </div>
    </div>
  );
}
