import { Home, Search, User, MessageSquare, Mic2, Edit3, MoreHorizontal } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const navItems = [
    { name: 'หน้าหลัก', path: '/', icon: Home },
    { name: 'ค้นหา', path: '/search', icon: Search },
    { name: 'โปรไฟล์', path: '/profile', icon: User },
    { name: 'แชทบอท', path: '/chat', icon: MessageSquare },
    { name: 'ห้องสนทนาเสียง', path: '/audio', icon: Mic2 },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 border-r border-slate-200 bg-slate-50 flex-col gap-2 p-4 z-50">
        <div className="mb-6 px-2">
          <h1 className="text-xl font-black text-primary">KruVijai</h1>
          <p className="text-xs text-slate-500 font-medium">เครือข่ายวิจัยวิชาการ</p>
        </div>
        
        <nav className="flex flex-col gap-2 flex-grow">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-primary shadow-sm border border-slate-100'
                    : 'text-slate-600 hover:bg-primary/5 hover:translate-x-1'
                }`
              }
            >
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <button className="bg-primary-container text-on-primary-container font-bold py-3 px-4 rounded-xl shadow-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mt-auto">
          <Edit3 size={18} />
          เริ่มงานวิจัย
        </button>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md px-6 py-3 border-t border-slate-100 flex justify-between items-center z-50">
        {navItems.slice(0, 5).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 ${
                isActive ? 'text-primary' : 'text-slate-400'
              }`
            }
          >
            <item.icon size={22} />
            <span className="text-[10px] font-bold">{item.name.split(' ')[0]}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
