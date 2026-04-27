import { Mic2, Users, Verified, LogOut, Hand, MessageCircle, MoreVertical, Plus, Headphones, X, ShieldCheck, Music, Play, Pause, Volume2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';

type Room = {
  id: string;
  title: string;
  category: string;
  listeners: number;
  speakers: { name: string; img: string; role: string }[];
  audioUrl?: string;
  isUserCreated?: boolean;
};

const ANIMAL_AVATARS = [
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba', // Cat
  'https://images.unsplash.com/photo-1517849845537-4d257902454a', // Dog
  'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308', // Rabbit
  'https://images.unsplash.com/photo-1425082661705-18361f677c9d', // Hamster
  'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8', // Puppy
];

export default function Audio() {
  const { rooms, setRooms, profile } = useApp();
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomTitle, setNewRoomTitle] = useState('');
  const [newRoomCategory, setNewRoomCategory] = useState('วิจัย');
  const [selectedAudioFile, setSelectedAudioFile] = useState<File | null>(null);
  const [useDemoAudio, setUseDemoAudio] = useState(false);
  
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedAudioFile(e.target.files[0]);
      setUseDemoAudio(false);
    }
  };

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomTitle.trim()) return;

    let audioUrl = "";
    if (useDemoAudio) {
      audioUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
    } else if (selectedAudioFile) {
      audioUrl = URL.createObjectURL(selectedAudioFile);
    }

    const newRoom: Room = {
      id: Math.random().toString(36).substr(2, 9),
      title: newRoomTitle,
      category: newRoomCategory,
      listeners: 1,
      audioUrl: audioUrl,
      isUserCreated: true,
      speakers: [
        { 
          name: profile.name, 
          img: profile.avatar, 
          role: 'โฮสต์' 
        }
      ]
    };

    setRooms([newRoom, ...rooms]);
    setCurrentRoom(newRoom);
    setShowCreateModal(false);
    setNewRoomTitle('');
    setSelectedAudioFile(null);
    setUseDemoAudio(false);
  };

  const deleteRoom = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRooms(rooms.filter(room => room.id !== id));
  };

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (!currentRoom) {
      setIsPlaying(false);
      setCurrentTime(0);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
  }, [currentRoom]);

  const leaveRoom = () => {
    setCurrentRoom(null);
    setIsHandRaised(false);
  };

  if (!currentRoom) {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">ห้องสนทนาเสียง</h1>
              <p className="text-slate-500 font-medium">เข้าร่วมการพูดคุยสดกับนักวิจัยนับพันจากทั่วโลก</p>
            </div>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:opacity-90 active:scale-95 transition-all"
            >
              <Plus size={20} />
              เริ่มห้องสนทนา
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {rooms.map((room) => (
                <motion.div
                  key={room.id}
                  layoutId={room.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setCurrentRoom(room)}
                  className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary-container transition-all cursor-pointer group relative"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-black uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                      สด
                    </div>
                    <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full uppercase tracking-widest">
                      {room.category}
                    </span>
                    {room.audioUrl && (
                      <Music size={14} className="text-slate-300 ml-auto mr-2" />
                    )}
                    <button 
                      onClick={(e) => deleteRoom(room.id, e)}
                      className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-6 leading-tight group-hover:text-primary transition-colors">
                    {room.title}
                  </h3>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-9 h-9 rounded-xl overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100">
                          <img src={`${ANIMAL_AVATARS[i % ANIMAL_AVATARS.length]}?w=100&h=100&fit=crop`} alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                      ))}
                      <div className="w-9 h-9 rounded-xl bg-slate-50 border-2 border-white shadow-sm flex items-center justify-center text-xs font-black text-slate-400 ring-1 ring-slate-100">
                        +{room.listeners > 4 ? room.listeners - 4 : 0}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-black text-sm">
                      <Users size={16} />
                      {room.listeners}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Create Room Modal */}
        <AnimatePresence>
          {showCreateModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowCreateModal(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl p-10 overflow-hidden"
              >
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <X size={24} />
                </button>

                <div className="mb-10">
                  <h2 className="text-2xl font-black text-slate-900 mb-2">สร้างห้องสนทนาใหม่</h2>
                  <p className="text-slate-500 font-medium">สร้างพื้นที่สำหรับการสนทนาทางวิชาการที่มีความหมาย</p>
                </div>

                <form onSubmit={handleCreateRoom} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">หัวข้อห้องสนทนา</label>
                    <input 
                      type="text" 
                      autoFocus
                      required
                      placeholder="เรากำลังจะคุยเรื่องอะไรกัน?"
                      value={newRoomTitle}
                      onChange={(e) => setNewRoomTitle(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">หมวดหมู่</label>
                    <select 
                      value={newRoomCategory}
                      onChange={(e) => setNewRoomCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none"
                    >
                      <option>วิจัย</option>
                      <option>การเขียนวิชาการ</option>
                      <option>วิธีวิทยา</option>
                      <option>ประเด็นนโยบาย</option>
                      <option>สุขภาพครู</option>
                      <option>ทั่วไป</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">แนบเสียง (ไม่บังคับ)</label>
                    <div className="flex flex-col gap-3">
                      <div className="relative group">
                        <input 
                          type="file" 
                          accept="audio/*"
                          onChange={handleFileChange}
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <div className={`w-full border-2 border-dashed rounded-2xl py-6 flex flex-col items-center justify-center transition-all ${selectedAudioFile ? 'border-primary/50 bg-primary/5' : 'border-slate-100 bg-slate-50 group-hover:border-primary/30'}`}>
                          <Music size={24} className={selectedAudioFile ? 'text-primary mb-2' : 'text-slate-300 mb-2'} />
                          <span className={`text-xs font-black uppercase tracking-widest ${selectedAudioFile ? 'text-primary' : 'text-slate-400'}`}>
                            {selectedAudioFile ? selectedAudioFile.name : 'เลือกไฟล์เสียง...'}
                          </span>
                        </div>
                      </div>
                      <button 
                        type="button"
                        onClick={() => {
                          setUseDemoAudio(true);
                          setSelectedAudioFile(null);
                        }}
                        className={`py-3 rounded-xl border border-dashed text-sm font-black uppercase tracking-widest transition-all ${useDemoAudio ? 'bg-primary text-white border-primary' : 'bg-white text-slate-400 border-slate-100 hover:border-primary/30'}`}
                      >
                        {useDemoAudio ? '✓ กำลังใช้เสียงตัวอย่าง' : 'ใช้ไฟล์เสียงตัวอย่างแทน'}
                      </button>
                    </div>
                  </div>

                  <div className="bg-primary/5 rounded-2xl p-4 flex items-start gap-4 border border-primary/10">
                    <ShieldCheck className="text-primary mt-1 shrink-0" size={18} />
                    <p className="text-xs text-primary font-bold leading-relaxed">
                      ในฐานะโฮสต์ คุณสามารถจัดการผู้พูด บันทึกการสนทนา และเชิญนักวิจัยขึ้นบนเวทีได้โดยตรง
                    </p>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 bg-primary text-white rounded-3xl font-black shadow-xl shadow-primary/20 hover:opacity-90 active:scale-95 transition-all text-sm uppercase tracking-widest"
                  >
                    เปิดห้องสนทนา
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          {/* Room Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4 text-primary">
              <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                ถ่ายทอดสด • {currentRoom.listeners} คนกำลังฟัง
              </div>
              <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full uppercase tracking-widest">
                {currentRoom.category}
              </span>
            </div>
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <h1 className="text-3xl md:text-5xl font-black text-on-surface tracking-tight leading-tight max-w-2xl">
                {currentRoom.title}
              </h1>
              <button 
                onClick={leaveRoom}
                className="flex items-center gap-2 px-6 py-3 text-red-500 border border-red-100 hover:bg-red-50 rounded-2xl transition-all font-bold text-base shrink-0 shadow-sm active:scale-95"
              >
                <LogOut size={18} />
                ออกจากห้องเงียบๆ
              </button>
            </div>
          </header>

          {/* Speakers Section */}
          <div className="space-y-12">
            <div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-10 text-center md:text-left">วิทยากร & ผู้ดำเนินการ</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
                {currentRoom.speakers.map((speaker, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-5">
                    <div className="relative group">
                      {(idx === 0) && (
                         <motion.div 
                          animate={{ scale: isPlaying ? [1, 1.15, 1] : 1, opacity: isPlaying ? [0.2, 0.4, 0.2] : 0.2 }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className="absolute inset-0 bg-primary rounded-[40%] scale-110"
                        ></motion.div>
                      )}
                      <div className={`relative w-28 h-28 md:w-36 md:h-36 rounded-[35%] border-4 ${idx === 0 ? 'border-primary' : 'border-white'} p-1.5 bg-white overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105 ring-1 ring-slate-100`}>
                        <img 
                          src={speaker.img} 
                          alt={speaker.name} 
                          className="w-full h-full object-cover rounded-[30%]"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-primary text-white p-2 rounded-full border-2 border-white shadow-lg">
                          <Mic2 size={14} fill="currentColor" />
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-black text-on-surface text-base">{speaker.name}</p>
                      <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em] mt-1.5">{speaker.role}</p>
                    </div>
                  </div>
                ))}

                {currentRoom.speakers.length === 0 && (
                  <div className="col-span-full flex flex-col items-center justify-center p-12 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
                    <Headphones size={40} className="text-slate-200 mb-4" />
                    <p className="text-sm font-bold text-slate-400">กำลังรอวิทยากรเข้าร่วม...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Audio Controls for Host/Player */}
            {currentRoom.audioUrl && (
              <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-xl flex flex-col md:flex-row items-center gap-8 justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Music size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 leading-tight">พอดแคสต์เซสชัน / แหล่งข้อมูลเสียง</h4>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-1">เสียงที่แชร์โดยโฮสต์</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <audio 
                    ref={audioRef} 
                    src={currentRoom.audioUrl} 
                    onEnded={() => setIsPlaying(false)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    className="hidden" 
                  />
                  <div className="flex flex-col items-end gap-1">
                    <button 
                      onClick={togglePlayback}
                      className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
                    >
                      {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-4 text-slate-400">
                      <Volume2 size={20} />
                      <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden relative">
                        <motion.div 
                          className="absolute h-full bg-primary" 
                          initial={false}
                          animate={{ width: `${(currentTime / duration) * 100}%` }}
                          transition={{ type: "tween" }}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between px-1 text-xs">
                      <span className="font-black text-primary">{formatTime(currentTime)}</span>
                      <span className="font-black text-slate-300">{formatTime(duration)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">ผู้ฟังที่ติดตาม</h3>
                <span className="text-xs font-black bg-slate-100 text-slate-500 px-3 py-1 rounded-full">ทั้งหมด {currentRoom.listeners} คน</span>
              </div>
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-x-6 gap-y-10">
                {[1,2,3,4,5,6,7,8,9,10,11,12].map((i) => (
                  <div key={i} className="flex flex-col items-center gap-3 group cursor-pointer">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-[22px] bg-white overflow-hidden border-2 border-slate-50 shadow-sm group-hover:border-primary-container group-hover:shadow-lg transition-all p-1">
                      <img src={`${ANIMAL_AVATARS[i % ANIMAL_AVATARS.length]}?w=150&h=150&fit=crop`} alt="Listener" className="w-full h-full object-cover rounded-[18px]" />
                    </div>
                    <p className="text-sm font-black text-slate-500 truncate w-full text-center">User_{i}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Info Panel */}
        <aside className="w-full lg:w-80 space-y-8">
          <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-xl">
            <h2 className="text-lg font-black text-on-surface mb-8">กำลังเกิดขึ้นตอนนี้</h2>
            <div className="space-y-8">
              {rooms.filter(r => r.id !== currentRoom.id).map((room, idx) => (
                <div key={idx} className="group cursor-pointer" onClick={() => setCurrentRoom(room)}>
                  <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest mb-3">
                    <Users size={12} />
                    <span>{room.listeners} คนกำลังฟัง</span>
                  </div>
                  <h4 className="font-black text-base group-hover:text-primary transition-colors leading-tight">
                    {room.title}
                  </h4>
                  <div className="flex -space-x-3 mt-5">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-xl bg-white border-2 border-white flex items-center justify-center shadow-sm overflow-hidden ring-1 ring-slate-100">
                        <img src={`${ANIMAL_AVATARS[i % ANIMAL_AVATARS.length]}?w=100&h=100&fit=crop`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 rounded-[40px] p-8 border border-primary/10">
            <h5 className="font-black text-primary text-base mb-2">ต้องการเข้าถึงห้องสมุด?</h5>
            <p className="text-sm font-bold text-slate-500 mb-6 leading-relaxed">
              ผู้ช่วย AI ของเราสามารถค้นหาข้อมูลอ้างอิงและบทคัดย่อแบบเรียลไทม์ขณะที่คุณฟัง
            </p>
            <button className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-[0.98] text-sm uppercase tracking-widest">
              เปิดผู้ช่วย
            </button>
          </div>
        </aside>
      </div>

      {/* Interaction Floating Bar */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-[calc(50%+8rem)] flex items-center gap-3 bg-white/80 backdrop-blur-2xl px-4 py-3 rounded-[32px] border border-white shadow-2xl z-[60] ring-1 ring-slate-100/50">
        {[
          { icon: Mic2, active: false, pulse: false, onClick: () => {} },
          { icon: Hand, active: isHandRaised, pulse: isHandRaised, onClick: () => setIsHandRaised(!isHandRaised) },
          { icon: MessageCircle, active: false, pulse: false, onClick: () => {} },
          { icon: MoreVertical, active: false, pulse: false, onClick: () => {} }
        ].map((btn, i) => (
          <button 
            key={i} 
            onClick={btn.onClick}
            className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all active:scale-90 ${
              btn.active 
                ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            <btn.icon size={22} fill={btn.active ? 'currentColor' : 'none'} />
            {btn.pulse && (
              <span className="absolute inset-0 bg-primary rounded-2xl animate-ping opacity-20 -z-10"></span>
            )}
          </button>
        ))}
      </div>
    </Layout>
  );
}

