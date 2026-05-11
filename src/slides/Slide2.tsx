import CollabLogos from '../components/CollabLogos';

export default function Slide2() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-black p-16 relative">
      <CollabLogos />
      
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
          <img 
            src="/student-studying.jpg" 
            alt="Student studying under desk lamp with stacks of books"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Side */}
        <div className="text-white space-y-8">
          <h2 className="text-6xl font-bold leading-tight">
            The State of<br />the Union
          </h2>
          <p className="text-2xl text-gray-400 font-light leading-relaxed">
            Every year, our graduates face their biggest hurdle.
          </p>
          <p className="text-2xl text-gray-400 font-light leading-relaxed">
            The status quo of board exam preparation is{' '}
            <span className="text-red-400">expensive</span>,{' '}
            <span className="text-red-400">stressful</span>, and{' '}
            <span className="text-red-400">fragmented</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
