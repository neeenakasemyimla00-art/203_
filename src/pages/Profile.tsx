import { Verified, Share2, Grid3X3, Bookmark, FileText, PlusCircle, ThumbsUp, MessageSquare, X, Camera, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { profile, setProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(profile);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(editForm);
    setIsEditing(false);
  };

  return (
    <Layout>
      <div className="space-y-12">
        {/* Profile Header Card */}
        <section className="bg-white rounded-[40px] border border-slate-100 p-8 md:p-12 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-10">
            <div className="relative shrink-0">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-[40%] bg-slate-50 p-1 border-4 border-white shadow-2xl overflow-hidden">
                <img
                  src={profile.avatar}
                  alt="Avatar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-[35%]"
                />
              </div>
              <div className="absolute bottom-2 right-2 bg-primary text-white rounded-full p-2 border-4 border-white shadow-lg">
                <Verified size={24} fill="currentColor" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-black text-on-surface tracking-tight mb-2">{profile.name}</h1>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2">
                    <span className="px-3 py-1 bg-primary-container/20 text-primary text-xs font-bold uppercase tracking-widest rounded-full">{profile.role}</span>
                    <span className="px-3 py-1 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-widest rounded-full border border-slate-100">นักวิจัย</span>
                  </div>
                </div>
                <div className="flex gap-4 justify-center">
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="px-8 py-3 bg-primary text-white font-bold rounded-2xl shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
                  >
                    แก้ไขโปรไฟล์
                  </button>
                  <button className="p-3 bg-slate-50 text-slate-500 rounded-2xl hover:bg-slate-100 transition-all active:scale-95 border border-slate-100">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              <p className="text-slate-600 font-medium text-lg max-w-3xl leading-relaxed mb-8">
                {profile.bio}
              </p>

              <div className="flex justify-center md:justify-start gap-12 pt-8 border-t border-slate-50">
                {[
                  { label: 'โพสต์', value: '142' },
                  { label: 'ผู้ติดตาม', value: '3.8k' },
                  { label: 'การอ้างอิง', value: '1.2k' }
                ].map((stat, i) => (
                  <div key={i}>
                    <p className="text-2xl font-black text-on-surface">{stat.value}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Edit Modal */}
        <AnimatePresence>
          {isEditing && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsEditing(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl p-8 md:p-12 overflow-hidden"
              >
                <button 
                  onClick={() => setIsEditing(false)}
                  className="absolute top-8 right-8 p-3 text-slate-300 hover:text-primary transition-colors bg-slate-50 rounded-2xl"
                >
                  <X size={20} />
                </button>

                <h2 className="text-2xl font-black text-on-surface mb-8">แก้ไขโปรไฟล์</h2>

                <form onSubmit={handleSave} className="space-y-6">
                  <div className="flex justify-center mb-8">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-[35%] overflow-hidden border-4 border-slate-50 shadow-inner">
                        <img src={editForm.avatar} className="w-full h-full object-cover" />
                      </div>
                      <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-[35%] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <Camera className="text-white" />
                        <input type="file" className="hidden" />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">ชื่อ-นามสกุล</label>
                      <input 
                        type="text" 
                        value={editForm.name}
                        onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">ตำแหน่ง</label>
                      <input 
                        type="text" 
                        value={editForm.role}
                        onChange={e => setEditForm({ ...editForm, role: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">ประวัติย่อ</label>
                    <textarea 
                      rows={3}
                      value={editForm.bio}
                      onChange={e => setEditForm({ ...editForm, bio: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 bg-primary text-white rounded-3xl font-black shadow-xl shadow-primary/20 hover:opacity-90 active:scale-95 transition-all text-base uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <Save size={18} />
                    บันทึกการเปลี่ยนแปลง
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-100 gap-10">
          <button className="px-2 py-4 text-primary font-bold border-b-2 border-primary flex items-center gap-2 text-base uppercase tracking-widest">
            <Grid3X3 size={20} />
            โพสต์ของฉัน
          </button>
          <button className="px-2 py-4 text-slate-400 font-bold hover:text-primary transition-colors flex items-center gap-2 text-base uppercase tracking-widest">
            <Bookmark size={20} />
            ที่บันทึกไว้
          </button>
          <button className="px-2 py-4 text-slate-400 font-bold hover:text-primary transition-colors flex items-center gap-2 text-base uppercase tracking-widest">
            <FileText size={20} />
            ผลงานวิชาการ
          </button>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-8 space-y-8">
            <div className="bg-white rounded-[40px] border border-slate-100 p-8 md:p-10 shadow-xl group">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md ring-1 ring-slate-100">
                  <img src={profile.avatar} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-on-surface">{profile.name}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">2 ชั่วโมงที่แล้ว</p>
                </div>
              </div>
              <p className="text-lg font-medium text-slate-700 leading-relaxed mb-8">
                เพิ่งเผยแพร่วิธีวิทยาใหม่สำหรับการวัดภาระทางพุทธิปัญญาในสภาพแวดล้อมห้องเรียนเสมือนจริง อยากฟังความคิดเห็นจากคนในชุมชนเกี่ยวกับความถูกต้องของดัชนีชี้วัดเหล่านี้ในสภาพแวดล้อมแบบไฮบริดครับ!
              </p>
              <div className="h-72 rounded-[35px] overflow-hidden mb-8 border border-slate-100 shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=400&fit=crop" 
                  alt="Research" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex gap-8">
                  <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-bold text-sm">
                    <ThumbsUp size={20} />
                    42
                  </button>
                  <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-bold text-sm">
                    <MessageSquare size={20} />
                    12
                  </button>
                </div>
                <button className="text-slate-400 hover:text-primary">
                  <Bookmark size={20} />
                </button>
              </div>
            </div>
          </div>

          <aside className="md:col-span-4 space-y-8">
            <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-xl">
              <h3 className="text-xl font-bold mb-6">ความเชี่ยวชาญ</h3>
              <div className="flex flex-wrap gap-3">
                {profile.expertise.map(tag => (
                  <span key={tag} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-500 uppercase tracking-widest">{tag}</span>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 rounded-[40px] border border-primary/10 p-8">
              <h3 className="text-xl font-bold text-primary mb-6">โครงการปัจจุบัน</h3>
              <div className="mb-4">
                <div className="flex justify-between items-end mb-3 font-bold">
                  <p className="text-sm">การรวบรวมข้อมูล</p>
                  <p className="text-sm">75%</p>
                </div>
                <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-primary/5">
                  <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
                </div>
              </div>
              <p className="text-xs font-medium text-slate-400 italic">"การทำแผนที่ความรู้สึกหลายภาษาในแพลตฟอร์มแบบกระจายศูนย์"</p>
            </div>

            <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">เครือข่าย</h3>
                <button className="text-xs font-bold text-primary hover:underline">ดูทั้งหมด</button>
              </div>
              <div className="space-y-6">
                {[1,2,3].map(i => (
                  <div key={i} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 overflow-hidden relative border border-slate-100">
                      <div className="w-full h-full bg-primary-container/10 flex items-center justify-center text-primary font-bold text-xs">C{i}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold group-hover:text-primary transition-colors">ผู้ร่วมวิจัย_{i}</p>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">พันธมิตรวิชาการ</p>
                    </div>
                    <PlusCircle size={20} className="text-slate-200 group-hover:text-primary transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
