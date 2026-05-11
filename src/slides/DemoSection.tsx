import CollabLogos from '../components/CollabLogos';
import { Smartphone, QrCode } from 'lucide-react';

export default function DemoSection() {
  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      <CollabLogos />

      {/* Ambient glow effects */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, rgba(147,51,234,0.3) 40%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(147,51,234,0.6) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="text-center pt-16 pb-6 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Smartphone className="w-10 h-10 text-blue-400" />
          <h1 className="text-6xl font-bold text-white">
            Live <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Demo</span>
          </h1>
        </div>
        <p className="text-xl text-gray-400">Try Project Pasado right now on your device</p>
      </div>

      {/* Main Content — QR Code Card */}
      <div className="flex-1 flex items-center justify-center px-16 pb-16 relative z-10">
        <div className="relative group">
          {/* Outer glow ring */}
          <div
            className="absolute -inset-1 rounded-[2.5rem] opacity-60 blur-xl pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(59,130,246,0.4), rgba(147,51,234,0.4))',
            }}
          />

          {/* Card */}
          <div className="relative bg-white/[0.06] backdrop-blur-2xl rounded-[2rem] border border-white/10 p-12 flex flex-col items-center max-w-lg w-full shadow-2xl">
            {/* Title badge */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-full mb-8 shadow-lg shadow-blue-600/20">
              <span className="text-white font-bold text-lg tracking-wide">JRMSU PASADO</span>
            </div>

            {/* QR Code container */}
            <div className="relative mb-8">
              {/* Corner accents */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-blue-400 rounded-tl-lg" />
              <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-blue-400 rounded-tr-lg" />
              <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-purple-400 rounded-bl-lg" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-purple-400 rounded-br-lg" />

              <div className="bg-white rounded-2xl p-4 shadow-xl">
                <img
                  src="/qr-code.png"
                  alt="Scan to access JRMSU Pasado demo"
                  className="w-72 h-72 object-contain"
                />
              </div>
            </div>

            {/* Scan label */}
            <div className="flex items-center gap-2 mb-3">
              <QrCode className="w-5 h-5 text-blue-400" />
              <p className="text-white text-xl font-semibold tracking-wide">Scan to Access</p>
            </div>
            <span className="inline-block bg-blue-500/20 text-blue-300 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-500/30">
              Demo Version
            </span>

            {/* Subtle animated pulse ring */}
            <div className="absolute inset-0 rounded-[2rem] border border-blue-400/20 animate-pulse pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
