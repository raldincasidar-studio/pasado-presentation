import { useState } from 'react';
import CollabLogos from '../components/CollabLogos';
import { Lock, FileText, BarChart3, LayoutDashboard } from 'lucide-react';

export default function DemoSection() {
  const [activeDemo, setActiveDemo] = useState<'login' | 'exam' | 'analytics' | 'dashboard'>('login');

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-900 relative">
      <CollabLogos />
      
      {/* Header */}
      <div className="text-center pt-16 pb-8">
        <h1 className="text-6xl font-bold text-white mb-4">
          Live <span className="text-blue-400">Demo</span>
        </h1>
        <p className="text-xl text-gray-400">Experience Project Pasado in action</p>
      </div>

      {/* Demo Navigation */}
      <div className="flex justify-center gap-4 px-16 mb-8">
        {[
          { id: 'login', label: 'Login', name: 'login' as const, icon: Lock },
          { id: 'exam', label: 'Exam', name: 'exam' as const, icon: FileText },
          { id: 'analytics', label: 'Analytics', name: 'analytics' as const, icon: BarChart3 },
          { id: 'dashboard', label: 'Dashboard', name: 'dashboard' as const, icon: LayoutDashboard },
        ].map((demo) => (
          <button
            key={demo.id}
            onClick={() => setActiveDemo(demo.name)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
              activeDemo === demo.name
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <demo.icon className="w-5 h-5" />
            {demo.label}
          </button>
        ))}
      </div>

      {/* Demo Content Area */}
      <div className="flex-1 px-16 pb-16 overflow-hidden">
        <div className="h-full rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
          {activeDemo === 'login' && <LoginDemo />}
          {activeDemo === 'exam' && <ExamDemo />}
          {activeDemo === 'analytics' && <AnalyticsDemo />}
          {activeDemo === 'dashboard' && <DashboardDemo />}
        </div>
      </div>
    </div>
  );
}

function LoginDemo() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-900/20 to-purple-900/20 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-16 border border-white/20 max-w-2xl w-full">
        <div className="text-center mb-12">
          <div className="w-32 h-32 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
            P
          </div>
          <h2 className="text-white text-5xl font-bold mb-4">Project Pasado</h2>
          <p className="text-gray-300 text-xl">JRMSU Board Exam Preparation System</p>
        </div>
        
        <button className="w-full bg-white hover:bg-gray-100 text-gray-900 font-bold py-6 px-8 rounded-2xl flex items-center justify-center gap-4 transition-all duration-300 transform hover:scale-105 shadow-xl text-xl">
          <svg className="w-8 h-8" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Sign in with JRMSU Google Account
        </button>

        <p className="text-gray-500 text-sm text-center mt-8">
          Secure single sign-on using your official JRMSU email
        </p>
      </div>
    </div>
  );
}

function ExamDemo() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center shadow-lg">
        <div>
          <h3 className="text-2xl font-bold">Mock Board Examination</h3>
          <p className="text-blue-100">Civil Engineering • Professional Practice</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-bold font-mono">3:45:22</div>
          <p className="text-sm text-blue-100">Time Remaining</p>
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 p-12 bg-gray-50 overflow-auto">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-10 shadow-lg border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <div className="text-sm text-gray-500 font-medium">Question 42 of 100</div>
              <div className="text-sm text-blue-600 font-medium">4 points</div>
            </div>
            
            <h3 className="text-2xl text-gray-900 font-semibold mb-8 leading-relaxed">
              What is the standard compressive strength of concrete used for structural design in the Philippines?
            </h3>
            
            <div className="space-y-4">
              {[
                { id: 'A', text: '15 MPa' },
                { id: 'B', text: '20 MPa' },
                { id: 'C', text: '25 MPa' },
                { id: 'D', text: '30 MPa' },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedAnswer(option.id)}
                  className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-200 text-lg ${
                    selectedAnswer === option.id
                      ? 'border-blue-600 bg-blue-50 shadow-md'
                      : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
                  }`}
                >
                  <span className="font-bold text-blue-600 mr-4">{option.id}.</span>
                  <span className="text-gray-800">{option.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <button className="px-8 py-4 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-xl transition-colors duration-200">
              ← Previous
            </button>
            <div className="text-gray-600">Progress: 42%</div>
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200">
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsDemo() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black p-12 overflow-auto">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-4xl font-bold mb-12">Your Performance Analytics</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Overall Score */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 rounded-2xl p-8 border border-blue-700/50">
            <h3 className="text-blue-300 text-lg mb-4">Overall Average</h3>
            <div className="text-7xl font-bold text-white mb-2">73%</div>
            <p className="text-green-400 text-lg">↑ +8% from last month</p>
          </div>

          {/* Exams Taken */}
          <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/40 rounded-2xl p-8 border border-purple-700/50">
            <h3 className="text-purple-300 text-lg mb-4">Exams Completed</h3>
            <div className="text-7xl font-bold text-white mb-2">24</div>
            <p className="text-gray-400 text-lg">Total practice hours: 48h</p>
          </div>
        </div>

        {/* Subject Breakdown */}
        <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700">
          <h3 className="text-white text-2xl font-bold mb-6">Subject Performance</h3>
          <div className="space-y-4">
            {[
              { subject: 'Mathematics', score: 85, color: 'green' },
              { subject: 'Hydraulics', score: 78, color: 'blue' },
              { subject: 'Structural Engineering', score: 72, color: 'yellow' },
              { subject: 'Geotechnical Engineering', score: 58, color: 'red' },
              { subject: 'Transportation Engineering', score: 70, color: 'orange' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300 font-medium">{item.subject}</span>
                  <span className={`font-bold ${
                    item.color === 'green' ? 'text-green-400' :
                    item.color === 'red' ? 'text-red-400' :
                    item.color === 'yellow' ? 'text-yellow-400' :
                    item.color === 'orange' ? 'text-orange-400' :
                    'text-blue-400'
                  }`}>
                    {item.score}%
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.color === 'green' ? 'bg-green-500' :
                      item.color === 'red' ? 'bg-red-500' :
                      item.color === 'yellow' ? 'bg-yellow-500' :
                      item.color === 'orange' ? 'bg-orange-500' :
                      'bg-blue-500'
                    }`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-red-900/30 border border-red-800/50 rounded-xl">
            <h4 className="text-red-400 font-bold mb-2 flex items-center gap-2">
              <span>⚠️</span> Recommended Focus Area
            </h4>
            <p className="text-gray-300">
              Geotechnical Engineering needs attention. Recommend 2 more practice exams this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardDemo() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-950/50 to-black p-12 overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-white text-4xl font-bold mb-2">Dean Dashboard</h2>
            <p className="text-gray-400">College of Engineering • All Campuses</p>
          </div>
          <div className="bg-purple-900/40 px-6 py-3 rounded-xl border border-purple-700/50">
            <p className="text-purple-300 text-sm">Academic Year 2024-2025</p>
          </div>
        </div>

        {/* Department Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { dept: 'Civil Eng.', avg: 78, students: 245, trend: '+5%' },
            { dept: 'Mechanical', avg: 72, students: 189, trend: '+3%' },
            { dept: 'Electrical', avg: 81, students: 267, trend: '+7%' },
            { dept: 'Architecture', avg: 68, students: 156, trend: '-2%' },
          ].map((dept, i) => (
            <div key={i} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h4 className="text-gray-400 text-sm mb-2">{dept.dept}</h4>
              <div className="text-4xl font-bold text-white mb-1">{dept.avg}%</div>
              <p className="text-sm text-gray-500 mb-2">{dept.students} students</p>
              <p className={`text-sm font-semibold ${dept.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {dept.trend} vs Q3
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* At-Risk Students */}
          <div className="bg-red-900/20 rounded-xl p-8 border border-red-800/40">
            <h3 className="text-red-400 text-xl font-bold mb-6 flex items-center gap-2">
              <span>⚠️</span> At-Risk Areas
            </h3>
            <div className="space-y-4">
              {[
                { area: 'Geotechnical Engineering', avg: '45%', urgent: true },
                { area: 'Construction Management', avg: '52%', urgent: true },
                { area: 'Structural Analysis', avg: '58%', urgent: false },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-black/30 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{item.area}</p>
                    <p className="text-sm text-gray-400">Average: {item.avg}</p>
                  </div>
                  {item.urgent && (
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                      URGENT
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Campus Performance */}
          <div className="bg-blue-900/20 rounded-xl p-8 border border-blue-800/40">
            <h3 className="text-blue-400 text-xl font-bold mb-6">Campus Comparison</h3>
            <div className="space-y-6">
              {[
                { campus: 'Dapitan Main', score: 76, rank: 1 },
                { campus: 'Dipolog', score: 73, rank: 2 },
                { campus: 'Katipunan', score: 71, rank: 3 },
                { campus: 'Siocon', score: 68, rank: 4 },
                { campus: 'Tampilisan', score: 67, rank: 5 },
                { campus: 'Siayan', score: 65, rank: 6 },
              ].map((campus, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-medium">
                      #{campus.rank} {campus.campus}
                    </span>
                    <span className="text-white font-bold">{campus.score}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      style={{ width: `${campus.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
