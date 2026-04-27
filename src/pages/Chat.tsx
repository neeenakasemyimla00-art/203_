import { Bot, User, Send, Paperclip, FileText, BarChart, Info, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';
import Layout from '../components/Layout';
import { GoogleGenAI } from "@google/genai";
import { useApp } from '../context/AppContext';

// Initialize Gemini API
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

type Message = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export default function Chat() {
  const { profile } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "สวัสดีครับ! ผมคือผู้ช่วย AI ของกลุ่ม KruVijai วันนี้ผมจะช่วยสนับสนุนเส้นทางวิชาการของคุณอย่างไรดี? ผมสามารถช่วยสรุปงานวิจัย จัดรูปแบบการอ้างอิง หรือร่วมระดมความคิดเกี่ยวกับวิธีการวิจัยได้ครับ",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...messages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          })),
          { role: 'user', parts: [{ text: userMessage.content }] }
        ],
        config: {
          systemInstruction: "คุณคือ KruVijai ผู้ช่วยวิจัยวิชาการเฉพาะทาง เป้าหมายของคุณคือช่วยเหลือครูและนักวิจัยในประเทศไทย (และทั่วโลก) ในเรื่องการวิจัยทางการศึกษา การวิเคราะห์ข้อมูล วิธีวิทยา และการเขียนทางวิชาการ ให้ใช้น้ำเสียงที่เป็นมืออาชีพ สนับสนุน และเป็นทางการ คุณสามารถตอบได้ทั้งภาษาไทยและภาษาอังกฤษตามความเหมาะสม"
        }
      });

      const aiResponse: Message = {
        role: 'assistant',
        content: response.text || "I'm sorry, I couldn't generate a response.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      const errorMessage: Message = {
        role: 'assistant',
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)]">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden relative">
          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-white/50 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-primary-container/20 flex items-center justify-center text-primary">
                <Bot size={24} />
              </div>
              <div>
                <h2 className="font-bold text-lg">ผู้ช่วยวิจัย</h2>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isLoading ? 'bg-orange-500' : 'bg-green-500'} animate-pulse`}></span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{isLoading ? 'กำลังคิด...' : 'AI ออนไลน์'}</span>
                </div>
              </div>
            </div>
            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
              <Info size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex items-start gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {message.role === 'assistant' ? (
                    <div className="w-8 h-8 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary shrink-0">
                      <Bot size={18} />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0 shadow-sm border border-slate-100">
                      <img
                        src={profile.avatar}
                        alt="User"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className={`p-4 rounded-2xl max-w-[85%] md:max-w-[80%] shadow-sm ${
                    message.role === 'assistant' 
                      ? 'bg-slate-50 rounded-tl-none border border-slate-100/50' 
                      : 'bg-primary text-white rounded-tr-none shadow-md'
                  }`}>
                    <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                    <span className={`text-[10px] font-bold mt-2 block ${message.role === 'assistant' ? 'text-slate-400' : 'text-slate-300'} ${message.role === 'user' ? 'text-right' : ''}`}>
                      {message.timestamp}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary shrink-0">
                  <Bot size={18} />
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-primary" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">KruVijai กำลังพิมพ์...</span>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-slate-50">
            <div className="relative flex items-center">
              <textarea
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about research papers, methodologies..."
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-6 pr-32 focus:ring-2 focus:ring-primary-container focus:bg-white transition-all outline-none resize-none font-medium h-14 overflow-hidden"
              />
              <div className="absolute right-3 flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                  <Paperclip size={20} />
                </button>
                <button 
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className={`p-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center ${
                    isLoading || !inputValue.trim() 
                      ? 'bg-slate-100 text-slate-400' 
                      : 'bg-primary text-white hover:shadow-lg hover:opacity-90'
                  }`}
                >
                  {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </button>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 text-center mt-3 font-bold uppercase tracking-widest">
              KruVijai AI อาจให้ข้อมูลที่ผิดพลาดได้ โปรดตรวจสอบข้อมูลสำคัญเสมอ
            </p>
          </div>
        </div>

        {/* Sidebar Info */}
        <aside className="w-full lg:w-80 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-primary to-primary/80 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">
              คุณสมบัติ Pro
            </span>
            <h3 className="text-2xl font-bold mb-2 leading-tight">เชื่อมต่อกับผู้เชี่ยวชาญ</h3>
            <p className="text-sm opacity-90 mb-6 font-medium">
              ปลดล็อกการส่งข้อความโดยตรงกับผู้เชี่ยวชาญด้านการวิจัยระดับโลกและผู้ตรวจสอบทางวิชาการ
            </p>
            <button className="w-full bg-white text-primary font-bold py-3 rounded-xl hover:shadow-lg transition-all active:scale-[0.98]">
              อัปเกรดเป็น Pro
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-lg flex-1">
            <h4 className="font-bold text-lg mb-6">ผู้เชี่ยวชาญที่พร้อมให้บริการ</h4>
            <div className="space-y-4">
              {[
                { name: 'ดร. สิทธิศักดิ์ ปัญญา', role: 'ผู้เชี่ยวชาญด้านสังคมวิทยา', img: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=100&h=100&fit=crop' }, 
                { name: 'ศ. นลินี รัตนโชติ', role: 'ผู้นำหัวหน้าด้านจริยธรรมข้อมูล', img: 'https://images.unsplash.com/photo-1533733358354-9e97051466dc?w=100&h=100&fit=crop' }
              ].map((expert, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-2xl cursor-pointer transition-all border border-transparent hover:border-slate-100">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden relative shrink-0">
                    <img src={expert.img} alt={expert.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    <div className="absolute top-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate">{expert.name}</p>
                    <p className="text-xs text-slate-400 font-medium truncate">{expert.role}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">การทำงานร่วมกันล่าสุด</p>
              <div className="flex -space-x-3 overflow-hidden">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="inline-block h-10 w-10 rounded-2xl ring-2 ring-white bg-slate-200 overflow-hidden">
                    <div className="w-full h-full bg-primary-container/20 flex items-center justify-center text-primary font-bold text-xs uppercase">R{i}</div>
                  </div>
                ))}
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 text-[10px] font-bold text-slate-400 ring-2 ring-white border border-slate-200">+12</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </Layout>
  );
}
