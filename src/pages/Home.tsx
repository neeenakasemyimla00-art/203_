import { 
  Image as ImageIcon, 
  List, 
  BarChart3, 
  ChevronUp, 
  ChevronDown, 
  MessageSquare, 
  Share2, 
  Bookmark,
  TrendingUp,
  Trash2,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';

type Comment = {
  id: string;
  author: string;
  content: string;
  time: string;
};

type Post = {
  id: string;
  author: string;
  avatar: string;
  time: string;
  category: string;
  title: string;
  content: string;
  image?: string;
  votes: number;
  comments: Comment[];
  isUserPost?: boolean;
};

const communities = [
  { id: 'ED', name: 'นักสำรวจ EduTech', members: '2.4k', color: 'bg-purple-100 text-purple-600' },
  { id: 'PS', name: 'จิตวิทยาในห้องแล็บ', members: '1.8k', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'ST', name: 'ผู้สอน STEM', members: '942', color: 'bg-amber-100 text-amber-600' }
];

const trending = [
  { tag: '#ปฏิรูปOnet2567', count: '2.4k งานวิจัย' },
  { tag: '#LLMในห้องเรียน', count: '1.8k กระทู้' },
  { tag: '#สุขภาพครู', count: '942 โพสต์' }
];

export default function Home() {
  const { posts, setPosts, profile, addNotification } = useApp();
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [showCommentId, setShowCommentId] = useState<string | null>(null);
  const [activeCommentText, setActiveCommentText] = useState('');
  const [currentFilter, setCurrentFilter] = useState('ยอดนิยม');

  const filteredPosts = useMemo(() => {
    let sorted = [...posts];
    switch (currentFilter) {
      case 'ยอดนิยม':
      case 'อันดับสูงสุด':
      case 'ติดเทรนด์':
        sorted.sort((a, b) => (b.votes || 0) - (a.votes || 0));
        break;
      case 'ล่าสุด':
        // Assuming the order in state is already chronological by ID or adding
        break;
      case 'ดีที่สุด':
        sorted.sort((a, b) => ((b.votes || 0) + b.comments.length) - ((a.votes || 0) + a.comments.length));
        break;
      case 'มาแรง':
        sorted.sort((a, b) => b.comments.length - a.comments.length);
        break;
      default:
        break;
    }
    return sorted;
  }, [posts, currentFilter]);

  const handleAddPost = () => {
    if (!newPostContent.trim() || !newPostTitle.trim()) return;

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      author: profile.name,
      avatar: profile.avatar,
      time: 'เมื่อสักครู่',
      category: 'ทั่วไป',
      title: newPostTitle,
      content: newPostContent,
      votes: 1,
      comments: [],
      isUserPost: true
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setNewPostTitle('');

    addNotification({
      title: 'โพสต์สำเร็จ',
      message: 'งานวิจัยของคุณถูกเผยแพร่แล้ว',
      type: 'system'
    });
  };

  const handleDeletePost = (id: string, e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    setPosts(posts.filter(p => p.id !== id));
  };

  const handleAddComment = (postId: string) => {
    if (!activeCommentText.trim()) return;

    const targetPost = posts.find(p => p.id === postId);

    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: Math.random().toString(36).substr(2, 9),
              author: profile.name,
              content: activeCommentText,
              time: 'เมื่อสักครู่'
            }
          ]
        };
      }
      return p;
    }));

    if (targetPost) {
      addNotification({
        title: 'ความคิดเห็นใหม่',
        message: `${profile.name} ได้แสดงความคิดเห็นใน "${targetPost.title}"`,
        type: 'comment',
        targetId: postId
      });
    }

    setActiveCommentText('');
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: p.comments.filter(c => c.id !== commentId)
        };
      }
      return p;
    }));
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Center Feed */}
        <div className="flex-1 space-y-6">
          
          {/* Add Post */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex gap-4 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-slate-100">
                <img src={profile.avatar} alt="User" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-3">
                <input 
                  type="text" 
                  placeholder="หัวข้องานวิจัย..."
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  className="w-full bg-slate-50 rounded-xl px-4 py-2 text-base font-black text-slate-900 border-none outline-none ring-1 ring-slate-100 focus:ring-primary/20 transition-all"
                />
                <textarea 
                  placeholder="วันนี้คุณอยากแบ่งปันงานวิจัยอะไร?"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="w-full bg-slate-50 rounded-xl px-4 py-3 text-base text-slate-700 min-h-[100px] border-none outline-none ring-1 ring-slate-100 focus:ring-primary/20 transition-all resize-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-50 pl-16">
              <div className="flex items-center gap-4 text-slate-400">
                <button className="hover:text-primary transition-colors"><ImageIcon size={18} /></button>
                <button className="hover:text-primary transition-colors"><List size={18} /></button>
                <button className="hover:text-primary transition-colors"><BarChart3 size={18} /></button>
              </div>
              <button 
                onClick={handleAddPost}
                disabled={!newPostContent.trim() || !newPostTitle.trim()}
                className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold py-2 px-8 rounded-xl text-sm transition-all shadow-md active:scale-95"
              >
                เพิ่มโพสต์
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['ยอดนิยม', 'ล่าสุด', 'ดีที่สุด', 'มาแรง', 'อันดับสูงสุด', 'ติดเทรนด์'].map((filter) => (
              <button 
                key={filter}
                onClick={() => setCurrentFilter(filter)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all shrink-0 ${
                  filter === currentFilter 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Posts */}
          <div className="space-y-6">
            <AnimatePresence>
              {filteredPosts.map((post) => (
                <motion.div 
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden flex flex-col group"
                >
                  <div className="flex">
                    {/* Vote Sidebar */}
                    <div className="w-14 bg-slate-50/30 flex flex-col items-center py-6 gap-1 border-r border-slate-50 shrink-0">
                      <button className="text-slate-300 hover:text-primary transition-colors p-1"><ChevronUp size={24} /></button>
                      <span className="text-sm font-black text-slate-700">{post.votes}</span>
                      <button className="text-slate-300 hover:text-primary transition-colors p-1"><ChevronDown size={24} /></button>
                    </div>

                    <div className="flex-1 p-6 md:p-8">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100">
                            <img src={post.avatar} alt={post.author} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-black text-slate-900">{post.author}</span>
                              <span className="text-xs font-bold text-slate-400">• {post.time}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-wider">
                            {post.category}
                          </span>
                          <button 
                            onClick={(e) => handleDeletePost(post.id, e)}
                            className="text-slate-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="block group/text">
                        <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover/text:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-slate-500 text-base mb-6 leading-relaxed font-medium">
                          {post.content}
                        </p>
                      </div>

                      {post.image && (
                        <div className="rounded-3xl overflow-hidden mb-6 aspect-[16/9] shadow-sm border border-slate-100">
                          <img src={post.image} alt="Post content" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                        <div className="flex items-center gap-6">
                          <button 
                            onClick={() => setShowCommentId(showCommentId === post.id ? null : post.id)}
                            className={`flex items-center gap-2 transition-colors ${showCommentId === post.id ? 'text-primary' : 'text-slate-400 hover:text-primary'}`}
                          >
                            <MessageSquare size={18} />
                            <span className="text-sm font-bold">{post.comments.length} ความคิดเห็น</span>
                          </button>
                          <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
                            <Share2 size={18} />
                            <span className="text-sm font-bold">แชร์</span>
                          </button>
                        </div>
                        <button className="text-slate-300 hover:text-primary transition-colors">
                          <Bookmark size={20} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {showCommentId === post.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-slate-50/50 border-t border-slate-50"
                      >
                        <div className="p-8 space-y-6">
                          <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-slate-200">
                              <img src={profile.avatar} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 relative">
                              <input 
                                type="text"
                                value={activeCommentText}
                                onChange={(e) => setActiveCommentText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                                placeholder="เขียนความคิดเห็นของคุณ..."
                                className="w-full bg-white border border-slate-100 rounded-xl pl-4 pr-12 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                              />
                              <button 
                                onClick={() => handleAddComment(post.id)}
                                className="absolute right-2 top-1.5 p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-all"
                              >
                                <Send size={16} />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-4">
                            {post.comments.map((comment) => (
                              <div key={comment.id} className="flex gap-3 group/comment">
                                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                                  <span className="text-xs font-black">{comment.author.charAt(0)}</span>
                                </div>
                                <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-slate-50 relative">
                                  <div className="flex items-center justify-between mb-1.5 gap-2">
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm font-black text-slate-900">{comment.author}</span>
                                      <span className="text-xs font-bold text-slate-400">{comment.time}</span>
                                    </div>
                                    <button 
                                      onClick={() => handleDeleteComment(post.id, comment.id)}
                                      className="text-slate-200 hover:text-red-500 transition-colors block md:opacity-0 group-hover/comment:opacity-100"
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  </div>
                                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                    {comment.content}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
            <h3 className="text-base font-black text-slate-900 mb-6 flex items-center gap-2">
              ชุมชนวิจัย
            </h3>
            <div className="space-y-5">
              {communities.map((community) => (
                <div key={community.id} className="flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-transform">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs shadow-sm ${community.color}`}>
                      {community.id}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900">{community.name}</h4>
                      <p className="text-xs text-slate-400 font-bold">{community.members} สมาชิก</p>
                    </div>
                  </div>
                  <button className="text-xs font-black text-primary hover:underline uppercase tracking-widest">เข้าร่วม</button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-black text-slate-900">งานวิจัยที่ติดเทรนด์</h3>
              <TrendingUp size={16} className="text-primary" />
            </div>
            <div className="space-y-6">
              {trending.map((item, idx) => (
                <div key={idx} className="cursor-pointer group">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ">
                    กำลังฮิตในไทย
                  </p>
                  <h4 className="text-sm font-black text-slate-900 mb-1 group-hover:text-primary transition-colors">{item.tag}</h4>
                  <p className="text-xs text-slate-400 font-bold">{item.count}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-2 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">นโยบายความเป็นส่วนตัว</a>
            <a href="#" className="hover:text-primary transition-colors">เงื่อนไขการใช้งาน</a>
            <a href="#" className="hover:text-primary transition-colors">แนวทางวิชาการ</a>
            <a href="#" className="hover:text-primary transition-colors">ศูนย์ช่วยเหลือ</a>
            <p className="w-full mt-4 flex items-center gap-1.5 text-xs">
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              © 2024 เครือข่ายวิจัย KruVijai
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
