import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function NotificationToast() {
  const { notifications, removeNotification } = useApp();
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-4 space-y-2 pointer-events-none">
      <AnimatePresence>
        {notifications.map((notif) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] shadow-2xl border border-slate-100 p-4 flex items-center gap-4 pointer-events-auto cursor-pointer group hover:border-primary/30 transition-all"
            onClick={() => {
              if (notif.targetId) navigate(`/post/${notif.targetId}`);
              removeNotification(notif.id);
            }}
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-colors group-hover:bg-primary group-hover:text-white">
              {notif.type === 'comment' ? <MessageSquare size={20} /> : <Bell size={20} />}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-black text-slate-900 truncate">{notif.title}</h4>
              <p className="text-xs text-slate-500 font-medium truncate">{notif.message}</p>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                removeNotification(notif.id);
              }}
              className="p-1 hover:bg-slate-50 rounded-lg text-slate-300 hover:text-slate-500 transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
