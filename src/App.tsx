import { useState, useEffect } from 'react';
import {
  Radio, Clock, ArrowRight, AlertTriangle, CheckCircle2,
  Bell, Cpu, Layers, Check
} from 'lucide-react';
import ConnectedDotsBackground from './components/ConnectedDotsBackground';

export default function App() {
  // Target date for countdown (30 days from now)
  const [timeLeft, setTimeLeft] = useState({
    days: 30,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);
    targetDate.setHours(0, 0, 0, 0);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Form states
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notified, setNotified] = useState(false);
  const [notifyError, setNotifyError] = useState('');

  const [ticketForm, setTicketForm] = useState({
    companyName: '',
    email: '',
    priority: 'Routine',
    message: ''
  });
  const [ticketStatus, setTicketStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [generatedTicketId, setGeneratedTicketId] = useState('');
  const [ticketError, setTicketError] = useState('');

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (notifyEmail.trim()) {
      setNotifyError('');
      console.log(`[Notification Service] Attempting to register email subscription: ${notifyEmail}`);
      
      // Simulate verification / network success. Fail if email contains "fail" or "error".
      const isFailure = notifyEmail.toLowerCase().includes('fail') || notifyEmail.toLowerCase().includes('error');
      
      if (isFailure) {
        console.error(`[Notification Service] Error: Failed to subscribe email ${notifyEmail}. Server returned status 500.`);
        setNotifyError('Registration failed. Please check your email or try again.');
      } else {
        setNotified(true);
        console.log(`[Notification Service] Success: ${notifyEmail} successfully registered. Sent dispatch confirmation.`);
        setTimeout(() => {
          setNotifyEmail('');
        }, 3000);
      }
    }
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketForm.companyName && ticketForm.email && ticketForm.message) {
      setTicketStatus('submitting');
      setTicketError('');
      console.log(`[Ticket Dispatch] Initiating secure dispatch for ${ticketForm.companyName} (${ticketForm.email})`);
      console.log(`[Ticket Dispatch] Target Gateway: support@brjuinfosec.com | Priority: ${ticketForm.priority}`);

      setTimeout(() => {
        // Simulate email transmission success or failure. Fail if email contains "fail"/"error" or message contains "simulate-error"
        const isFailure = ticketForm.email.toLowerCase().includes('fail') || 
                          ticketForm.email.toLowerCase().includes('error') || 
                          ticketForm.message.toLowerCase().includes('simulate-error');

        if (isFailure) {
          setTicketStatus('error');
          const errorMsg = 'SMTP connection lost: support@brjuinfosec.com address rejected or route timed out.';
          setTicketError(errorMsg);
          console.error(`[Ticket Dispatch] Critical Error: Failed to route secure ticket email to support@brjuinfosec.com. SMTP Server offline or connection rejected.`);
        } else {
          const randId = 'TIC-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.random().toString(36).substring(2, 4).toUpperCase();
          setGeneratedTicketId(randId);
          setTicketStatus('success');
          console.log(`[Ticket Dispatch] Success: Ticket email securely delivered to support@brjuinfosec.com.`);
          console.log(`[Ticket Dispatch] Reference ticket ID: ${randId}`);
        }
      }, 1200);
    }
  };

  const resetTicketForm = () => {
    setTicketForm({
      companyName: '',
      email: '',
      priority: 'Routine',
      message: ''
    });
    setTicketStatus('idle');
    setTicketError('');
  };

  return (
    <div className="min-h-screen bg-slate-950/5 flex flex-col selection:bg-blue-500/20 selection:text-blue-900 antialiased relative">
      {/* Dynamic Background of Animated Particle Connected Tunnels */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <ConnectedDotsBackground />
      </div>

      {/* Cybernetic Grid Background Header Cover - Modern High-End Layout */}
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none z-0"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] glow-spot-indigo pointer-events-none z-0"></div>
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] glow-spot-emerald opacity-20 pointer-events-none z-0"></div>
      <div className="absolute top-10 left-10 w-[300px] h-[300px] glow-spot-ruby opacity-10 pointer-events-none z-0"></div>

      {/* Header */}
      <header className="relative z-10 w-full border-b border-blue-100/50 bg-white/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 select-none">
            <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-sky-400 rounded-xl flex items-center justify-center text-white font-extrabold text-base shadow-lg shadow-blue-500/25">
              B
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-blue-950 flex items-center gap-1.5">
                BRJU <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent italic font-extrabold font-sans">INFOSEC</span>
              </span>
              <div className="text-[9px] font-mono tracking-widest text-slate-500 uppercase font-medium">
                Autonomous Security Operations
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-blue-500/5 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-[10px] font-semibold text-blue-700 tracking-wider">
            <Radio className="w-3 h-3 text-blue-600 animate-pulse" />
            <span>SUPPORT GATEWAY UNDER CONSTRUCTION</span>
          </div>
        </div>
      </header>

      {/* Main Container Stage */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex flex-col justify-center space-y-16">

        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-6 animate-fadeIn">
          {/* <div className="inline-flex items-center space-x-2 bg-emerald-500/5 border border-emerald-500/25 px-4 py-1.5 rounded-full text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>NIST SP 800-171 & ISO 27001 Compliant Operations</span>
          </div> */}

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-blue-950">
            BRJU <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-blue-800 bg-clip-text text-transparent">SUPPORT</span> PORTAL
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            We are orchestrating a next-generation security support gateway. While we prepare our automated ticket systems and active console, <span className="text-blue-900 font-bold">we remain fully active to resolve your inquiries and security anomalies.</span>
          </p>

          {/* Countdown Clock */}
          <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto pt-6">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/80 border border-blue-100/70 p-4 rounded-2xl flex flex-col justify-center items-center backdrop-blur-md shadow-sm shadow-blue-500/5">
                <span className="text-2xl md:text-3xl font-extrabold text-blue-950 font-mono tracking-tight">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider mt-1">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Subscription Notify Box */}
          <div className="max-w-md mx-auto pt-4">
            {notified ? (
              <div className="bg-emerald-500/5 border border-emerald-500/20 px-6 py-4 rounded-2xl text-center flex flex-col items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-800">You have been subscribed! We'll notify you on launch.</span>
              </div>
            ) : (
              <div className="space-y-2">
                <form onSubmit={handleNotifySubmit} className="flex gap-2 bg-white/70 border border-blue-100/70 p-1.5 rounded-full shadow-sm shadow-blue-500/5 backdrop-blur-sm">
                  <div className="flex-grow flex items-center pl-4">
                    <Bell className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                    <input
                      type="email"
                      required
                      placeholder="Enter email to get notified"
                      value={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.value)}
                      className="w-full bg-transparent border-none text-xs text-blue-950 focus:outline-none placeholder:text-slate-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[11px] px-5 py-2.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Notify Me
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
                {notifyError && (
                  <p className="text-[10px] text-rose-600 font-medium animate-fadeIn">{notifyError}</p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Content Section: Form and Bento Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Urgent Support Ticket intake - Premium Card */}
          <div className="lg:col-span-5 bg-white/80 border border-blue-100/70 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-lg shadow-blue-500/5 flex flex-col space-y-6">
            <div className="border-b border-blue-100 pb-4">
              <div className="flex items-center gap-2 text-rose-500 font-bold uppercase text-[10px] font-mono tracking-widest">
                <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                <span>Urgent Intake System</span>
              </div>
              <h3 className="text-xl font-extrabold text-blue-950 mt-1">Need Urgent Assistance?</h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                While this portal is coming soon, you can dispatch an incident ticket directly to <span className="font-semibold text-blue-900">support@brjuinfosec.com</span> using the form below.
              </p>
            </div>

            {ticketStatus === 'success' ? (
              <div className="text-center py-8 px-4 space-y-6 animate-fadeIn">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                  <Check className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-base font-bold text-blue-950">Ticket Securely Dispatched</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Our team has received your support request and routed it to <span className="font-semibold text-blue-900">support@brjuinfosec.com</span>. An engineer will follow up at <span className="font-semibold text-blue-900">{ticketForm.email}</span> shortly.
                  </p>
                </div>
                <div className="bg-slate-100 border border-slate-200 py-2.5 px-4 rounded-xl font-mono text-[11px] text-slate-700 tracking-wider">
                  Reference: {generatedTicketId}
                </div>
                <button
                  onClick={resetTicketForm}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 underline cursor-pointer"
                >
                  Create another ticket
                </button>
              </div>
            ) : ticketStatus === 'error' ? (
              <div className="text-center py-8 px-4 space-y-6 animate-fadeIn">
                <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/20 rounded-full flex items-center justify-center mx-auto text-rose-600">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-base font-bold text-blue-950">Dispatch Failed</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    {ticketError || 'An error occurred while routing your secure ticket to support@brjuinfosec.com.'}
                  </p>
                </div>
                <button
                  onClick={resetTicketForm}
                  className="bg-blue-650 hover:bg-blue-700 text-white font-semibold text-[11px] px-5 py-2.5 rounded-xl cursor-pointer transition-colors shadow-md mx-auto"
                >
                  Retry Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Company / Client Name
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketForm.companyName}
                    onChange={(e) => setTicketForm({ ...ticketForm, companyName: e.target.value })}
                    placeholder="e.g. Acme Corp"
                    className="w-full bg-white border border-blue-100/80 rounded-xl px-3.5 py-2.5 text-xs text-blue-950 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Contact Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={ticketForm.email}
                    onChange={(e) => setTicketForm({ ...ticketForm, email: e.target.value })}
                    placeholder="e.g. security@acme.com"
                    className="w-full bg-white border border-blue-100/80 rounded-xl px-3.5 py-2.5 text-xs text-blue-950 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Priority Tier
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Routine', 'Urgent Support', 'Critical SOS'].map((level) => {
                      const isSelected = ticketForm.priority === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setTicketForm({ ...ticketForm, priority: level })}
                          className={`py-2 px-1 rounded-xl text-[10px] font-bold tracking-tight text-center transition-all cursor-pointer border ${isSelected
                            ? level === 'Critical SOS'
                              ? 'bg-rose-500/10 border-rose-500/40 text-rose-700 font-extrabold shadow-sm'
                              : 'bg-blue-500/10 border-blue-500/40 text-blue-700 font-extrabold shadow-sm'
                            : 'bg-white border-blue-100/60 text-slate-500 hover:border-blue-300'
                            }`}
                        >
                          {level}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Support Ticket Details
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={ticketForm.message}
                    onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                    placeholder="Describe your technical inquiry, hardware request, or security anomaly..."
                    className="w-full bg-white border border-blue-100/80 rounded-xl px-3.5 py-2.5 text-xs text-blue-950 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={ticketStatus === 'submitting'}
                  className={`w-full py-3 rounded-xl font-semibold text-xs text-white tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all ${ticketForm.priority === 'Critical SOS'
                    ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/15'
                    : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/15'
                    }`}
                >
                  {ticketStatus === 'submitting' ? (
                    <span>DISPATCHING SECURE TICKET...</span>
                  ) : (
                    <>
                      <span>DISPATCH SECURE TICKET</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Bento Grid layout of Future Services */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="border-b border-blue-100 pb-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 font-mono">// Unified Multi-Layer Defense</span>
              <h3 className="text-xl font-bold tracking-tight text-blue-950 mt-1">What to Expect on Launch</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Bento Card 1 */}
              <div className="bg-white/80 border border-blue-100/60 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-200 transition-colors backdrop-blur-md shadow-sm">
                <div>
                  <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4 border border-blue-100/50">
                    <Radio className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-blue-950">24/7 Security Operations</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-2">
                    Real-time threat monitoring, autonomous device orchestration, and NIST-aligned posture tracking.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-blue-600 font-semibold tracking-wide uppercase mt-4 flex items-center gap-1">
                  Active Monitoring <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                </div>
              </div>

              {/* Bento Card 2 */}
              <div className="bg-white/80 border border-blue-100/60 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-200 transition-colors backdrop-blur-md shadow-sm">
                <div>
                  <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4 border border-emerald-100/50">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-blue-950">Strict SLA Commitments</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-2">
                    Contracted rapid response channels. Under 15-minute response for critical SOS and cyber threats.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-emerald-600 font-semibold tracking-wide uppercase mt-4">
                  99.98% Guaranteed SLA
                </div>
              </div>

              {/* Bento Card 3 */}
              <div className="bg-white/80 border border-blue-100/60 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-200 transition-colors backdrop-blur-md shadow-sm">
                <div>
                  <div className="w-9 h-9 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600 mb-4 border border-rose-100/50">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-blue-950">Incident & Forensics Lab</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-2">
                    Deep memory analysis, reverse malware engineering, and swift payload containment models.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-rose-600 font-semibold tracking-wide uppercase mt-4">
                  Expert Cyber Forensics
                </div>
              </div>

              {/* Bento Card 4 */}
              <div className="bg-white/80 border border-blue-100/60 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-200 transition-colors backdrop-blur-md shadow-sm">
                <div>
                  <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 mb-4 border border-amber-100/50">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-blue-950">Secure Hardware Fulfillment</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-2">
                    Procurement, validation, and direct deployment of secure tokens, firewalls, and cryptographic hardware.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-amber-600 font-semibold tracking-wide uppercase mt-4">
                  Verified Supply Chain
                </div>
              </div>

            </div>

            {/* Quick Contact / Help Center Bento Banner */}
            {/* <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none"></div>
              <div className="space-y-1.5 relative z-10">
                <h4 className="text-base font-bold">Standard Support Lines Fully Operational</h4>
                <p className="text-xs text-blue-100/80 max-w-md leading-relaxed">
                  Our core security operations center can still be reached for any service configuration issues or network telemetry requests.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full md:w-auto">
                <a
                  href="mailto:support@brjuinfosec.com"
                  className="bg-white/10 hover:bg-white/20 border border-white/10 transition-colors px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-white"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>support@brjuinfosec.com</span>
                </a>
                <a
                  href="tel:+18005550199"
                  className="bg-white hover:bg-slate-100 transition-colors px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-blue-950 shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                  <span>+1 (800) BRJU-SEC</span>
                </a>
              </div>
            </div> */}
          </div>

        </section>
      </main>

      {/* Scrolling Compliance Ticker Banner */}
      <footer className="relative z-10 border-t border-blue-100/70 bg-white/70 backdrop-blur-md py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
          <span className="font-semibold">Compliance Accreditations Active:</span>
          <div className="flex flex-wrap gap-5 text-blue-600 font-semibold">
            <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-blue-600"></span> NIST SP 800-171</span>
            <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-blue-600"></span> HIPAA Protected</span>
            <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-blue-600"></span> SOC 2 Type II Alignment</span>
            <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-blue-600"></span> GDPR Compliant</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
