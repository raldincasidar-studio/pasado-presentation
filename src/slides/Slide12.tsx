import CollabLogos from '../components/CollabLogos';

export default function Slide12() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-black via-blue-950/20 to-black p-16 relative">
      <CollabLogos />
      
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Image Side - Graduation Photo */}
        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-blue-800/30">
          <img 
            src="/jrmsu-graduation.jpg" 
            alt="JRMSU Graduation Ceremony - The Future is Pasado"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Side */}
        <div className="text-white space-y-12">
          <div className="space-y-6">
            <h2 className="text-7xl font-bold leading-tight">
              The Future<br />
              is <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Pasado</span>
            </h2>
            <p className="text-3xl text-gray-400 font-light leading-relaxed">
              Let's make JRMSU the <span className="text-yellow-400 font-semibold">#1</span> performing school in the Philippines.
            </p>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-xl text-gray-500 mb-4">Presented by</p>
            <p className="text-3xl font-semibold text-white mb-2">Raldin Casidar & Peter Ayono</p>
            <p className="text-lg text-gray-400">Raldin Casidar Studio</p>
          </div>

          <div className="space-y-4">
            <p className="text-5xl font-bold text-white">Thank you.</p>
            <p className="text-xl text-gray-500">Questions & Answers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
