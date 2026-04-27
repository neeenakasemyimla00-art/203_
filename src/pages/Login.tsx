import { School, Lock, Eye, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      login();
      navigate('/');
    }, 1000);
  };
  return (
    <div className="min-h-screen bg-surface-bright flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-primary-container opacity-10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-primary opacity-10 blur-3xl rounded-full"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-3xl border border-slate-100 p-8 md:p-10 shadow-2xl relative z-10"
      >
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <School className="text-primary" size={32} />
            <h1 className="text-2xl font-black text-primary tracking-tight">KruVijai</h1>
          </div>
          <h2 className="text-3xl font-bold text-on-surface mb-2">Welcome Back</h2>
          <p className="text-on-surface-variant font-medium">Continue your academic research journey.</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-on-surface-variant ml-1" htmlFor="email">Username or Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                id="email"
                required
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-container focus:bg-white transition-all outline-none"
                placeholder="researcher@university.edu"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-bold text-on-surface-variant" htmlFor="password">Password</label>
              <a href="#" className="text-xs text-primary font-bold hover:underline">Forgot?</a>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password"
                id="password"
                required
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-primary-container focus:bg-white transition-all outline-none"
                placeholder="••••••••"
              />
              <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
                <Eye size={18} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 px-1">
            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary-container" />
            <label className="text-sm text-on-surface-variant font-medium" htmlFor="remember">Keep me logged in</label>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100"></div>
          </div>
          <div className="relative flex justify-center text-xs font-bold">
            <span className="bg-white px-4 text-slate-400 uppercase tracking-widest">or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-3 border border-slate-100 rounded-2xl py-3 hover:bg-slate-50 transition-all font-bold text-sm">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYYyw31AURv9iLBL1tRoO0Bg3-RRx9SNlBEY1NWDAg8g4XxgCfFlOd5B4P_4CGTw71hUD7K5VZFNhP95ObMQNFlbdVZLz5s9SCBdcZl-jKzPG-IBJdg3BbRpDAfMO9N8r953g2WzI-A5Vod3XsmJRqjkPTFmTtMr56FCZnUcYyz9wy83g5iGfAAVt7Y31CrIwu8b5DCXPSsrN53ubN4rfzEXF80921QMiEt_JpMKHMYakPF3Ldf7jrwLYG-FX4it4uR1JcIfPfxjo" alt="Google" referrerPolicy="no-referrer" className="w-5 h-5" />
            Google
          </button>
          <button className="flex items-center justify-center gap-3 border border-slate-100 rounded-2xl py-3 hover:bg-slate-50 transition-all font-bold text-sm">
            <School size={18} />
            Institutional
          </button>
        </div>
        
        <p className="mt-10 text-center text-sm font-medium text-slate-500">
          Don't have an account? <a href="#" className="text-primary font-bold hover:underline">Register</a>
        </p>
      </motion.div>

      <footer className="mt-12 text-center text-xs font-bold text-slate-400">
        © 2024 KruVijai Research Platform. All rights reserved.
      </footer>
    </div>
  );
}
