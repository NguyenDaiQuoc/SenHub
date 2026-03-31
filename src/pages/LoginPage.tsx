import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Shield, User, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { sampleTenants, sampleUsers } from '../lib/sampleData';
import { cn } from '../lib/utils';

export default function LoginPage() {
  const [tenantCode, setTenantCode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState(1); // 1: Tenant, 2: Auth
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { tenant, setTenant, setUser, setAuthenticated } = useStore();

  const handleTenantCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/auth/tenant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: tenantCode }),
      });
      
      if (response.ok) {
        const tenantData = await response.json();
        setTenant(tenantData);
        setStep(2);
      } else {
        setError('Unit not found. Try CD001');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, tenantId: tenant?.id }),
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setAuthenticated(true);
      } else {
        setError('Invalid credentials. Try admin@senhub.vn / password');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 opacity-50"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[480px] bg-white rounded-[40px] shadow-2xl shadow-indigo-100 border border-slate-100 p-10 relative z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-indigo-600 rounded-[32px] flex items-center justify-center shadow-xl shadow-indigo-200 mb-6 group transition-transform hover:rotate-6">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">SenHub</h1>
          <p className="text-slate-500 font-medium text-center">The central digital hub for Gia Đình Phật Tử</p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.form 
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleTenantCheck}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">Unit Code</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Shield className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={tenantCode}
                    onChange={(e) => setTenantCode(e.target.value)}
                    placeholder="Enter unit code (e.g. CD001)"
                    className="block w-full pl-14 pr-5 py-5 bg-slate-50 border-2 border-transparent rounded-[24px] text-slate-900 font-bold placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:ring-0 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              {error && <p className="text-rose-500 text-sm font-bold text-center px-4">{error}</p>}

              <button
                type="submit"
                className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-black text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center group"
              >
                <span>Find My Unit</span>
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.form>
          ) : (
            <motion.form 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleLogin}
              className="space-y-6"
            >
              <div className="flex items-center justify-center space-x-3 mb-6 p-4 bg-indigo-50 rounded-3xl border border-indigo-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                </div>
                <p className="text-sm font-bold text-indigo-900">Welcome to {useStore.getState().tenant?.name}</p>
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline"
                >
                  Change
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">Email</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@senhub.vn"
                      className="block w-full pl-14 pr-5 py-5 bg-slate-50 border-2 border-transparent rounded-[24px] text-slate-900 font-bold placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:ring-0 transition-all outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">Password</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="block w-full pl-14 pr-5 py-5 bg-slate-50 border-2 border-transparent rounded-[24px] text-slate-900 font-bold placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:ring-0 transition-all outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {error && <p className="text-rose-500 text-sm font-bold text-center px-4">{error}</p>}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-black text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <p className="mt-10 text-center text-slate-400 text-sm font-medium">
          Don't have an account? <span className="text-indigo-600 font-bold cursor-pointer hover:underline">Contact your unit leader</span>
        </p>
      </motion.div>
    </div>
  );
}
