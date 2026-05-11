import CollabLogos from '../components/CollabLogos';

export default function Slide6() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-black p-16 relative">
      <CollabLogos />
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Content Side */}
        <div className="text-white space-y-8">
          <h2 className="text-6xl font-bold leading-tight">
            It Just Works
          </h2>
          <div className="space-y-4">
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              No new passwords to remember.
            </p>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              Uses official <span className="text-blue-400">JRMSU Google SSO</span>.
            </p>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              It's clean. It's fast.
            </p>
            <p className="text-3xl text-white font-medium">
              Works on any device.
            </p>
          </div>
        </div>

        {/* Screenshot Placeholder */}
        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
          {/* Placeholder for login page screenshot */}
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex flex-col items-center justify-center p-12">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 w-full max-w-md">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-3xl font-bold">
                  P
                </div>
                <h3 className="text-white text-2xl font-semibold mb-2">Project Pasado</h3>
                <p className="text-gray-400 text-sm">JRMSU Board Exam System</p>
              </div>
              <button className="w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-colors duration-200">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign in with Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
