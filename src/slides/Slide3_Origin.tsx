import CollabLogos from '../components/CollabLogos';
import { Lightbulb, Moon, Sparkles } from 'lucide-react';

export default function Slide3_Origin() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-black via-indigo-950/30 to-black p-16 relative">
      <CollabLogos />
      {/* Title */}
      <h2 className="text-5xl text-gray-400 font-light mb-20">How It Started</h2>

      {/* Timeline */}
      <div className="max-w-5xl w-full space-y-12">
        {/* December 2025 */}
        <div className="flex items-start gap-8 group">
          <div className="flex-shrink-0 w-32 text-right">
            <div className="text-2xl text-blue-400 font-semibold">Dec 2025</div>
          </div>
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center border-2 border-blue-500">
              <Lightbulb className="w-5 h-5 text-blue-400" />
            </div>
            <div className="absolute top-12 left-1/2 w-0.5 h-20 bg-gradient-to-b from-blue-500/50 to-transparent -translate-x-1/2"></div>
          </div>
          <div className="flex-1 pt-1">
            <p className="text-3xl text-white font-light leading-relaxed">
              A Vision from <span className="text-blue-400 font-semibold">Dr. Jay D. Telen</span>
            </p>
            <p className="text-xl text-gray-500 mt-2">Vice President for Academic Affairs</p>
          </div>
        </div>

        {/* Midnight */}
        <div className="flex items-start gap-8 group">
          <div className="flex-shrink-0 w-32 text-right">
            <div className="text-2xl text-purple-400 font-semibold">Midnight</div>
          </div>
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center border-2 border-purple-500">
              <Moon className="w-5 h-5 text-purple-400" />
            </div>
            <div className="absolute top-12 left-1/2 w-0.5 h-20 bg-gradient-to-b from-purple-500/50 to-transparent -translate-x-1/2"></div>
          </div>
          <div className="flex-1 pt-1">
            <p className="text-3xl text-white font-light leading-relaxed">
              A Zoom Call That Changed Everything
            </p>
            <p className="text-xl text-gray-500 mt-2">The team assembled</p>
          </div>
        </div>

        {/* Today */}
        <div className="flex items-start gap-8 group">
          <div className="flex-shrink-0 w-32 text-right">
            <div className="text-2xl text-green-400 font-semibold">Today</div>
          </div>
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-500">
              <Sparkles className="w-5 h-5 text-green-400" />
            </div>
          </div>
          <div className="flex-1 pt-1">
            <p className="text-4xl font-semibold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent leading-relaxed">
              Project Pasado is Born
            </p>
          </div>
        </div>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-16 right-16 text-right">
        <p className="text-gray-600 text-sm mb-1">Recommended by</p>
        <p className="text-gray-400 text-lg">Dean Armando T. Saguin, MSIT</p>
        <p className="text-gray-600 text-xs">College of Computer Studies</p>
      </div>
    </div>
  );
}
