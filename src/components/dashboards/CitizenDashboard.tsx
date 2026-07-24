import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, FileText, ListTodo, MapPin, 
  MessageSquare, Star, Sparkles, 
  UploadCloud, AlertCircle, CheckCircle2, Navigation, Cpu 
} from 'lucide-react';
import { initialCitizenComplaints, type CitizenComplaint } from '../../data/mockData';

interface CitizenDashboardProps {
  onLogout: () => void;
}

export const CitizenDashboard: React.FC<CitizenDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'report' | 'my-complaints' | 'nearby' | 'feedback'>('home');
  const [complaints, setComplaints] = useState<CitizenComplaint[]>(initialCitizenComplaints);

  // Form State
  const [formData, setFormData] = useState({ title: '', category: 'Waste Management', desc: '', image: null as string | null });
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // AI Helper State
  const [aiInput, setAiInput] = useState('');
  const [aiResult, setAiResult] = useState<{ category: string; priority: string; eta: string } | null>(null);
  const [aiTyping, setAiTyping] = useState(false);

  // Feedback State
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const getCoordinates = () => {
    setCoords({ lat: 12.9716, lng: 77.5946 });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newComplaint: CitizenComplaint = {
        id: `CMD-${Math.floor(Math.random() * 900) + 100}`,
        title: formData.title,
        category: formData.category,
        priority: 'Medium',
        status: 'Reported',
        department: formData.category === 'Waste Management' ? 'Sanitation Dept' : 'Road Maintenance',
        eta: '48 Hours',
        progress: 10
      };

      setComplaints(prev => [newComplaint, ...prev]);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ title: '', category: 'Waste Management', desc: '', image: null });
      setCoords(null);
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 1500);
  };

  const runAiHelper = () => {
    if (!aiInput.trim()) return;
    setAiTyping(true);
    setAiResult(null);

    setTimeout(() => {
      setAiTyping(false);
      if (aiInput.toLowerCase().includes('garbage') || aiInput.toLowerCase().includes('waste')) {
        setAiResult({ category: 'Waste Management', priority: 'High', eta: '24 Hours' });
      } else if (aiInput.toLowerCase().includes('pothole') || aiInput.toLowerCase().includes('road')) {
        setAiResult({ category: 'Road Maintenance', priority: 'High', eta: '12 Hours' });
      } else {
        setAiResult({ category: 'General Infrastructure', priority: 'Medium', eta: '48 Hours' });
      }
    }, 1200);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSuccess(true);
    setFeedbackText('');
    setTimeout(() => setFeedbackSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 flex flex-col font-sans select-none relative">
      <div className="absolute inset-0 glow-radial-cyan opacity-20 pointer-events-none z-0" />
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none z-0" />

      {/* Top Navbar */}
      <header className="bg-slate-950/40 border-b border-white/5 px-6 py-4 flex items-center justify-between sticky top-0 z-30 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-neon-blue to-neon-purple p-[1px] flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 flex items-center justify-center rounded">
              <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
            </div>
          </div>
          <span className="font-extrabold tracking-tight text-white">
            City<span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">Mind AI</span>
          </span>
          <span className="text-[10px] font-mono text-neon-green border border-neon-green/20 bg-neon-green/5 px-2 py-0.5 rounded ml-2">
            Citizen Hub
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="text-right border-r border-white/10 pr-4">
            <span className="text-[9px] text-gray-500 block">Civic Access Account</span>
            <span className="text-[10px] text-white block">Likhitha Poojary</span>
          </div>
          <button
            onClick={onLogout}
            className="px-3.5 py-1.5 border border-white/5 hover:border-red-500/20 bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 rounded transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-6 z-10">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-52 shrink-0 flex flex-row md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {[
            { id: 'home' as const, label: 'Dashboard', icon: Home },
            { id: 'report' as const, label: 'Report Issue', icon: FileText },
            { id: 'my-complaints' as const, label: 'My Complaints', icon: ListTodo },
            { id: 'nearby' as const, label: 'Nearby Issues', icon: MapPin },
            { id: 'feedback' as const, label: 'Rate Portal', icon: MessageSquare },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded text-xs font-mono font-semibold cursor-pointer select-none transition-all flex-shrink-0 text-left border ${
                  isActive 
                    ? 'border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan shadow-[0_0_10px_rgba(6,182,212,0.15)] font-bold' 
                    : 'border-white/5 text-gray-500 hover:text-gray-300 hover:border-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Dashboard Shell Content */}
        <main className="flex-1 bg-slate-900/10 border border-white/5 rounded-xl p-6 min-h-[450px] relative overflow-hidden backdrop-blur-xl">
          
          <AnimatePresence mode="wait">
            
            {/* HOME VIEW */}
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-white/5">
                  <h2 className="text-base font-bold text-white leading-tight">Hello, Likhitha 👋</h2>
                  <p className="text-[10px] text-gray-500 mt-1 font-mono">Check the status of your reported neighborhood complaints.</p>
                </div>

                {/* Citizen Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950/40 border border-white/5 p-4 rounded-xl text-center">
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider block">Total Filed</span>
                    <span className="text-3xl font-black text-white mt-1 block font-mono">{complaints.length}</span>
                  </div>
                  <div className="bg-slate-950/40 border border-white/5 p-4 rounded-xl text-center">
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider block">Resolved Cases</span>
                    <span className="text-3xl font-black text-neon-green mt-1 block font-mono">
                      {complaints.filter(c => c.status === 'Resolved').length}
                    </span>
                  </div>
                </div>

                {/* Personal Notification log */}
                <div className="space-y-3">
                  <h3 className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Recent Activity Feed</h3>
                  <div className="space-y-2">
                    <div className="p-3 border border-white/5 rounded-xl bg-slate-950/30 flex gap-2.5 items-start">
                      <CheckCircle2 className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold text-gray-200 block">Complaint Resolved</span>
                        <p className="text-gray-400 mt-0.5 font-light">Flickering street lantern near Substation was repaired.</p>
                      </div>
                    </div>
                    <div className="p-3 border border-white/5 rounded-xl bg-slate-950/30 flex gap-2.5 items-start">
                      <AlertCircle className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold text-gray-200 block">Sanitation Crew Assigned</span>
                        <p className="text-gray-400 mt-0.5 font-light">Municipal Crew 4 assigned to trash pile collection.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* REPORT VIEW */}
            {activeTab === 'report' && (
              <motion.div
                key="report"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-white/5">
                  <h2 className="text-base font-bold text-white">File a New Complaint</h2>
                  <p className="text-[10px] text-gray-500 mt-1 font-mono">Submit neighborhood details for automated AI routing.</p>
                </div>

                {submitSuccess && (
                  <div className="p-4 bg-neon-green/5 border border-neon-green/30 text-neon-green rounded-xl text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-neon-green" />
                    <span className="font-mono">Ticket successfully registered! Triage dispatch active.</span>
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-semibold text-gray-300">
                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-gray-500 uppercase">Complaint Title</label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g. Broken streetlight on 4th Main road"
                      className="w-full p-3 border border-white/10 rounded-xl focus:border-neon-cyan/50 focus:outline-none bg-slate-950/80 text-white placeholder-gray-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] text-gray-500 uppercase">Incident Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full p-3 border border-white/10 rounded-xl focus:border-neon-cyan/50 focus:outline-none bg-slate-950/80 text-white font-mono"
                      >
                        <option>Waste Management</option>
                        <option>Road Maintenance</option>
                        <option>Electrical Grid</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-mono text-[10px] text-gray-500 uppercase">Geotag Location</label>
                      <button
                        type="button"
                        onClick={getCoordinates}
                        className="w-full p-3 border border-white/10 rounded-xl bg-slate-950/80 text-gray-300 hover:text-white flex items-center justify-center gap-2 cursor-pointer transition-colors font-mono"
                      >
                        <Navigation className="w-4 h-4 text-neon-cyan" />
                        <span>{coords ? 'Coordinates Attached' : 'Auto Location GPS'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-gray-500 uppercase">Upload Incident Photo (Optional)</label>
                    <input
                      type="file"
                      id="citizen-image-upload"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div 
                      onClick={() => document.getElementById('citizen-image-upload')?.click()}
                      className="border border-dashed border-white/10 bg-slate-950/40 p-5 rounded-xl text-center flex flex-col items-center justify-center cursor-pointer hover:bg-slate-950/60 transition-colors min-h-[110px]"
                    >
                      {formData.image ? (
                        <div className="relative w-full flex flex-col items-center gap-2">
                          <img 
                            src={formData.image} 
                            alt="Incident Preview" 
                            className="max-h-24 object-cover rounded-lg border border-white/10 shadow-lg"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFormData(prev => ({ ...prev, image: null }));
                            }}
                            className="text-[9px] font-mono text-red-400 border border-red-500/20 bg-red-500/5 px-2.5 py-0.5 rounded hover:bg-red-500/10"
                          >
                            Remove Photo
                          </button>
                        </div>
                      ) : (
                        <>
                          <UploadCloud className="w-7 h-7 text-gray-500 mb-1 animate-pulse" />
                          <span className="text-[10px] text-gray-500 font-mono">Click to attach photo or drag here</span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-extrabold rounded-xl cursor-pointer shadow-md shadow-neon-cyan/15 hover:opacity-95 transition-all font-mono"
                  >
                    {isSubmitting ? 'TRIAGING FILE...' : 'SUBMIT INCIDENT TICKET'}
                  </button>
                </form>

                {/* AI Assistant Helper */}
                <div className="border-t border-white/5 pt-6 mt-6">
                  <div className="bg-slate-950/40 border border-white/5 p-4 rounded-xl space-y-3">
                    <div className="flex items-center gap-1.5 text-xs text-neon-cyan font-bold font-mono">
                      <Sparkles className="w-4 h-4 text-neon-cyan animate-pulse" />
                      <span>AI Triage Forecast Helper</span>
                    </div>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                      Draft your complaint text below to let the AI forecast triage category and eta prior to filing.
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        placeholder="e.g. Garbage accumulation near apartment park"
                        className="flex-1 p-2.5 border border-white/10 rounded-lg focus:outline-none bg-slate-950/80 text-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={runAiHelper}
                        className="px-4 bg-gradient-to-r from-neon-cyan to-neon-blue text-black rounded-lg text-xs font-mono font-semibold cursor-pointer"
                      >
                        Analyze
                      </button>
                    </div>

                    {aiTyping && (
                      <div className="text-[10px] font-mono text-gray-500">AI scanning incident syntax...</div>
                    )}

                    {aiResult && (
                      <div className="p-3 bg-slate-950/80 border border-white/5 rounded-lg grid grid-cols-3 gap-2 text-[10px] font-mono text-center">
                        <div>
                          <span className="text-gray-500 block">CATEGORY</span>
                          <span className="text-white font-bold">{aiResult.category}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">PRIORITY</span>
                          <span className="text-white font-bold">{aiResult.priority}</span>
                        </div>
                        <div>
                          <span className="text-neon-cyan block">EXPECTED ETA</span>
                          <span className="text-neon-cyan font-bold">{aiResult.eta}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* MY COMPLAINTS VIEW */}
            {activeTab === 'my-complaints' && (
              <motion.div
                key="my-complaints"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-white/5">
                  <h2 className="text-base font-bold text-white">My Incidents Queue</h2>
                  <p className="text-[10px] text-gray-500 mt-1 font-mono">Live dispatch statuses and completion ETAs.</p>
                </div>

                <div className="space-y-3">
                  {complaints.map((item) => (
                    <div key={item.id} className="p-4 border border-white/5 bg-slate-950/20 rounded-xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] font-mono text-gray-500 font-bold uppercase block">{item.id}</span>
                          <h4 className="text-xs font-bold text-white leading-snug">{item.title}</h4>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase font-mono border ${
                          item.status === 'Resolved' 
                            ? 'border-neon-green/20 text-neon-green bg-neon-green/5' 
                            : item.status === 'Assigned' 
                            ? 'border-neon-blue/20 text-neon-blue bg-neon-blue/5' 
                            : 'border-neon-orange/20 text-neon-orange bg-neon-orange/5'
                        }`}>
                          {item.status}
                        </span>
                      </div>

                      {/* Info grid */}
                      <div className="grid grid-cols-2 gap-3 text-[10px] border-t border-white/5 pt-3 text-gray-400 font-mono">
                        <div>
                          <span>Assigned Branch:</span>
                          <span className="text-white font-bold ml-1">{item.department}</span>
                        </div>
                        <div className="text-right">
                          <span>ETA Window:</span>
                          <span className="text-white font-bold ml-1">{item.eta}</span>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] text-gray-500 font-mono">
                          <span>Resolution Progress</span>
                          <span>{item.progress}%</span>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              item.status === 'Resolved' ? 'bg-neon-green' : 'bg-neon-cyan'
                            }`}
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* NEARBY ISSUES VIEW */}
            {activeTab === 'nearby' && (
              <motion.div
                key="nearby"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-white/5">
                  <h2 className="text-base font-bold text-white">Neighborhood Activity</h2>
                  <p className="text-[10px] text-gray-500 mt-1 font-mono">Showing reported complaints in a 2km radius.</p>
                </div>
                {/* Sonar Command Radar Canvas Container */}
                <div className="w-full h-64 bg-slate-950 rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center">
                  
                  {/* Cyber Grid Base */}
                  <div className="absolute inset-0 opacity-[0.08] pointer-events-none cyber-grid" />
                  
                  {/* Glowing Radar Sweep Beam */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-[450px] h-[450px] rounded-full pointer-events-none z-0 opacity-40"
                    style={{
                      background: 'conic-gradient(from 0deg, rgba(6, 182, 212, 0.25) 0deg, rgba(6, 182, 212, 0) 90deg)',
                      transformOrigin: 'center'
                    }}
                  />

                  {/* Concentric Distance Rings */}
                  <div className="absolute w-20 h-20 border border-dashed border-neon-cyan/10 rounded-full pointer-events-none" />
                  <div className="absolute w-40 h-40 border border-dashed border-neon-cyan/15 rounded-full pointer-events-none" />
                  <div className="absolute w-60 h-60 border border-dashed border-neon-cyan/20 rounded-full pointer-events-none" />
                  <div className="absolute w-80 h-80 border border-dashed border-neon-cyan/25 rounded-full pointer-events-none" />

                  {/* Sonar Axes Lines */}
                  <div className="absolute w-full h-[1px] bg-white/5 pointer-events-none" />
                  <div className="absolute h-full w-[1px] bg-white/5 pointer-events-none" />

                  {/* Citizen location core coords */}
                  <div className="absolute flex flex-col items-center z-20">
                    <span className="w-4 h-4 bg-neon-cyan rounded-full border border-white shadow-[0_0_10px_#06b6d4] flex items-center justify-center animate-pulse">
                      <span className="w-1.5 h-1.5 bg-slate-950 rounded-full" />
                    </span>
                    <span className="text-[8px] font-bold text-neon-cyan bg-slate-950/90 border border-white/10 px-1.5 py-0.5 rounded shadow mt-1 font-mono tracking-wider">
                      COGNITIVE_CENTER
                    </span>
                  </div>

                  {/* Blip 1: Trash Anomaly */}
                  <div className="absolute top-[60px] left-[110px] flex flex-col items-start gap-1 z-10 font-mono scale-90">
                    <div className="flex items-center gap-1 bg-slate-950/90 border border-neon-orange/30 p-1.5 rounded shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-neon-orange animate-ping" />
                      <span className="text-[8px] font-bold text-white uppercase tracking-tight">Garbage #492</span>
                    </div>
                    <span className="text-[7px] text-gray-500 leading-none pl-1 font-light">LAT_12.981 // LONG_77.584</span>
                  </div>

                  {/* Blip 2: Pothole Anomaly */}
                  <div className="absolute bottom-[55px] right-[100px] flex flex-col items-start gap-1 z-10 font-mono scale-90">
                    <div className="flex items-center gap-1 bg-slate-950/90 border border-red-500/30 p-1.5 rounded shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                      <span className="text-[8px] font-bold text-white uppercase tracking-tight">Pothole #281</span>
                    </div>
                    <span className="text-[7px] text-gray-500 leading-none pl-1 font-light">LAT_12.960 // LONG_77.609</span>
                  </div>

                </div>
              </motion.div>
            )}

            {/* FEEDBACK VIEW */}
            {activeTab === 'feedback' && (
              <motion.div
                key="feedback"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-white/5">
                  <h2 className="text-base font-bold text-white">Portal & Department Feedback</h2>
                  <p className="text-[10px] text-gray-500 mt-1 font-mono">Rate the resolution efficiency of your local departments.</p>
                </div>

                {feedbackSuccess && (
                  <div className="p-4 bg-neon-green/5 border border-neon-green/30 text-neon-green rounded-xl text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-neon-green" />
                    <span className="font-mono">Feedback submitted. Thank you for your response!</span>
                  </div>
                )}

                <form onSubmit={handleFeedbackSubmit} className="space-y-5 text-xs font-semibold text-gray-300">
                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-gray-500 uppercase">Select Department</label>
                    <select className="w-full p-3 border border-white/10 rounded-xl focus:border-neon-cyan/50 focus:outline-none bg-slate-950/80 text-white font-mono">
                      <option>Sanitation Dept</option>
                      <option>Road Maintenance</option>
                      <option>Grid Operations</option>
                    </select>
                  </div>

                  {/* Star Rating */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-gray-500 uppercase">Quality Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="text-gray-500 hover:text-amber-400 cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-gray-500 uppercase">Write Review Remarks</label>
                    <textarea
                      rows={4}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Share details about the dispatch crew speed or quality of repair..."
                      className="w-full p-3 border border-white/10 rounded-xl focus:border-neon-cyan/50 focus:outline-none bg-slate-950/80 text-white font-sans placeholder-gray-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-extrabold rounded-xl cursor-pointer hover:opacity-95 transition-all font-mono"
                  >
                    SUBMIT FEEDBACK
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>
    </div>
  );
};
