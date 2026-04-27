import { Search, Bell, MessageCircle, Settings, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useApp } from '../context/AppContext';

export default function Header() {
  const { profile } = useApp();
  return (
    <header className="flex items-center justify-between px-6 py-3 w-full sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm shadow-primary/5 z-40 md:ml-64 md:w-[calc(100%-16rem)] hidden md:flex">
      <div className="flex items-center gap-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm w-80 focus:ring-2 focus:ring-primary-container transition-all"
            placeholder="Search research paper..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-primary/5 rounded-full transition-all">
          <Bell size={20} />
        </button>
        <button className="p-2 text-slate-500 hover:bg-primary/5 rounded-full transition-all">
          <MessageCircle size={20} />
        </button>
        <Link to="/login" className="p-2 text-slate-500 hover:bg-primary/5 rounded-full transition-all">
          <Settings size={20} />
        </Link>
        
        <Link to="/profile" className="h-9 w-9 rounded-full overflow-hidden border-2 border-primary-container ml-2 block">
          <img
            src={profile.avatar}
            alt="Researcher"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </Link>
      </div>
    </header>
  );
}

