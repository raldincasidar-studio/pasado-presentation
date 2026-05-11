import CollabLogos from '../components/CollabLogos';

export default function Slide4_Villain() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black relative">
      <CollabLogos />
      {/* Title */}
      <h2 className="text-5xl text-gray-500 font-light mb-20">The Villain</h2>

      {/* Main Stats */}
      <div className="flex items-center gap-24 mb-20">
        <div className="text-center">
          <div className="text-9xl font-bold text-red-500 mb-4">40%</div>
          <p className="text-2xl text-gray-400">Average Passing Rate</p>
        </div>

        <div className="text-8xl text-gray-600 font-thin">vs.</div>

        <div className="text-center">
          <div className="text-9xl font-bold text-yellow-500 mb-4">₱20,000</div>
          <p className="text-2xl text-gray-400">Review Center Cost</p>
        </div>
      </div>

      {/* Message */}
      <div className="max-w-4xl text-center space-y-6">
        <p className="text-3xl text-gray-300 font-light leading-relaxed">
          Our students are fighting an uphill battle.
        </p>
        <p className="text-4xl text-white font-medium">
          How do we give them an <span className="text-blue-400">unfair advantage</span>?
        </p>
      </div>
    </div>
  );
}
