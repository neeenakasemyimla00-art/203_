import { ArrowLeft, Clock, Share2, Bookmark, ThumbsUp, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';

export default function ArticleDetail() {
  const { id } = useParams();
  const { posts } = useApp();

  const post = posts.find(p => p.id === id);

  if (!post) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto text-center py-20 px-6">
          <div className="w-24 h-24 bg-slate-50 rounded-[30px] flex items-center justify-center mx-auto mb-8">
            <Clock size={40} className="text-slate-200" />
          </div>
          <h1 className="text-2xl font-black text-slate-400 mb-4">ไม่พบโพสต์ที่คุณต้องการ</h1>
          <p className="text-slate-400 mb-10 font-medium">เนื้อหาอาจถูกลบไปแล้วหรือที่อยู่ URL ไม่ถูกต้อง</p>
          <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-105 transition-all">
            <ArrowLeft size={20} />
            กลับไปหน้าหลัก
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary font-bold text-sm mb-8 transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          กลับไปที่ฟีด
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-4">
            <span className="bg-primary/5 px-3 py-1 rounded-full">{post.category}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={14} /> อ่านประมาณ 5 นาที</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-on-surface tracking-tight leading-tight mb-8">
            {post.title}
          </h1>

          <div className="flex items-center justify-between border-y border-slate-100 py-6 mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md ring-1 ring-slate-100">
                <img src={post.avatar} className="w-full h-full object-cover" alt={post.author} />
              </div>
              <div>
                <p className="font-black text-on-surface">{post.author}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">เผยแพร่เมื่อ {post.time}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-3 bg-slate-50 text-slate-500 rounded-2xl hover:bg-slate-100 transition-all border border-slate-100 active:scale-95">
                <Share2 size={18} />
              </button>
              <button className="p-3 bg-slate-50 text-slate-500 rounded-2xl hover:bg-slate-100 transition-all border border-slate-100 active:scale-95">
                <Bookmark size={18} />
              </button>
            </div>
          </div>

          {post.image && (
            <div className="aspect-[16/9] rounded-[40px] overflow-hidden mb-12 shadow-2xl border border-slate-100">
              <img 
                src={post.image} 
                className="w-full h-full object-cover" 
                alt="Article Cover" 
              />
            </div>
          )}

          <div className="prose prose-slate max-w-none">
            <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
              {post.content}
            </p>
            
            <h2 className="text-2xl font-black text-on-surface mb-6">บทวิเคราะห์และข้อเสนอแนะ</h2>
            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
              จากการรวบรวมข้อมูลเบื้องต้น พบว่าการมีส่วนร่วมของชุมชนวิชาการในหัวข้อ {post.category} นี้มีความสำคัญอย่างยิ่งต่อการพัฒนาองค์ความรู้ในอนาคต เรามุ่งหวังว่าโพสต์นี้จะเป็นจุดเริ่มต้นของการแลกเปลี่ยนความคิดเห็นที่มีคุณค่า
            </p>

            <blockquote className="border-l-4 border-primary pl-8 py-4 my-12 bg-primary/5 rounded-r-3xl italic text-2xl text-slate-700 font-medium leading-relaxed">
              "การแบ่งปันความรู้ไม่ใช่เพียงการให้ข้อมูล แต่คือการสร้างสะพานเชื่อมโยงปัญญาเพื่ออนาคตที่ดีกว่าของพวกเราทุกคน"
            </blockquote>

            <div className="bg-slate-50 p-8 md:p-10 rounded-[40px] border border-slate-100 my-16 shadow-inner">
              <h3 className="font-black text-lg mb-6 uppercase tracking-widest text-slate-400">คลังเอกสารและข้อมูลชุดที่เกี่ยวข้อง</h3>
              <ul className="space-y-4">
                {[
                  { name: 'รายงานสรุปผลการวิจัย_2567_ฉบับสมบูรณ์.pdf' },
                  { name: 'ฐานข้อมูลและดัชนีชี้วัดประกอบ.xlsx' },
                  { name: 'บันทึกบทสัมภาษณ์และภาคผนวก.zip' }
                ].map((doc, idx) => (
                  <li key={idx} className="flex items-center justify-between bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:border-primary/20 transition-all">
                    <span className="text-sm font-bold text-slate-700">{doc.name}</span>
                    <button className="text-primary font-black text-xs uppercase tracking-widest hover:underline px-4 py-2 bg-primary/5 rounded-xl transition-all">ดาวน์โหลด</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-8 mt-16 pt-10 border-t border-slate-100">
            <button className="flex items-center gap-3 text-primary font-black group">
              <div className="p-3 bg-primary/5 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
                <ThumbsUp size={22} />
              </div>
              <span className="text-lg">{post.votes} ถูกใจ</span>
            </button>
            <button className="flex items-center gap-3 text-slate-400 font-black group hover:text-primary transition-colors">
              <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-primary/5 transition-all">
                <MessageSquare size={22} />
              </div>
              <span className="text-lg">{post.comments.length} ความคิดเห็น</span>
            </button>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
