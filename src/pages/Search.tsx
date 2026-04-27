import { Search as SearchIcon, Filter, Layers, Database, Cpu, ArrowRight, User, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';

export default function Search() {
  const { posts } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return posts.filter(post => 
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.author.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  return (
    <Layout>
      <div className="space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto py-12">
          <h1 className="text-4xl font-black text-primary tracking-tight">ค้นหาคลังงานวิจัยวิชาการ</h1>
          <p className="text-slate-500 font-medium text-lg">เข้าถึงผลงานวิจัย ชุดข้อมูล และวิธีการวิจัยจากชุมชนของเรา</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-all rounded-[3rem]"></div>
            <div className="relative flex items-center bg-white rounded-[2rem] border border-slate-100 p-2 shadow-2xl">
              <div className="pl-6 pr-4 text-slate-400">
                <SearchIcon size={24} />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาตามหัวข้อ, ผู้เขียน, เนื้อหา หรือหมวดหมู่..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-lg font-medium py-6 px-4"
              />
              <button className="bg-primary text-white p-5 rounded-[1.5rem] shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
                <SearchIcon size={24} />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {[
              { label: 'ชุดข้อมูล', icon: Database },
              { label: 'โครงสร้างการวิจัย', icon: Layers },
              { label: 'โมเดล AI', icon: Cpu },
              { label: 'ตัวกรองขั้นสูง', icon: Filter }
            ].map((btn, i) => (
              <button key={i} className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 rounded-2xl text-xs font-bold text-slate-500 hover:text-primary hover:border-primary transition-all shadow-sm">
                <btn.icon size={16} />
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        {searchQuery.trim() !== '' && (
          <section className="pt-10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-on-surface">ผลการค้นหา ({filteredPosts.length})</h2>
              <div className="h-px flex-1 mx-8 bg-slate-100 hidden md:block"></div>
            </div>

            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl group hover:border-primary/20 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <span className="px-3 py-1 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <Link to={`/article/${post.id}`}>
                      <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-slate-500 text-sm line-clamp-2 mb-8 font-medium">
                      {post.content}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                      <div className="flex items-center gap-2 text-slate-400">
                        <User size={14} className="text-primary" />
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">{post.author}</span>
                      </div>
                      <Link to={`/article/${post.id}`} className="text-primary p-2 bg-primary/5 rounded-xl hover:bg-primary hover:text-white transition-all">
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <SearchIcon size={32} className="text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-400 mb-2">ไม่พบผลลัพธ์ที่ค้นหา</h3>
                <p className="text-slate-400 font-medium text-sm">ลองปรับเปลี่ยนคำค้นหาหรือตัวกรองของคุณ</p>
              </div>
            )}
          </section>
        )}

        {/* Featured Collections */}
        <section className="pt-10">
          <h2 className="text-2xl font-bold text-on-surface mb-8">คลังยอดนิยม</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'AI เชิงปริมาณ', items: '1.2k', color: 'bg-primary' },
              { title: 'ครุศาสตร์สมัยใหม่', items: '840', color: 'bg-blue-500' },
              { title: 'จริยธรรมดิจิทัล', items: '420', color: 'bg-fuchsia-500' }
            ].map((coll, i) => (
              <div key={i} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl group cursor-pointer hover:translate-y-[-4px] transition-all">
                <div className={`w-12 h-12 ${coll.color} rounded-2xl mb-6 shadow-lg shadow-black/5 flex items-center justify-center text-white`}>
                  <Layers size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{coll.title}</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{coll.items} รายการ</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
