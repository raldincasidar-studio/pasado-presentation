import CollabLogos from '../components/CollabLogos';

export default function Slide7() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black p-16 relative">
      <CollabLogos />
      
      <div className="max-w-7xl w-full grid md:grid-cols-[1.35fr_0.65fr] gap-16 items-center">
        {/* Screenshot Placeholder - Mock Exam Interface */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
          <img 
            src="/screenshot-exam-simulator.png" 
            alt="Mock Exam Interface - Stress Simulator"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Content Side */}
        <div className="text-white space-y-8">
          <h2 className="text-6xl font-bold leading-tight">
            The Stress<br />Simulator
          </h2>
          <div className="space-y-6">
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              This isn't just a quiz.
            </p>
            <p className="text-3xl text-white font-medium leading-relaxed">
              It builds the mental endurance required for the actual{' '}
              <span className="text-red-400">8-hour</span> board exam.
            </p>
            <p className="text-xl text-gray-500 italic">
              "Train hard, test easy."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
