import { createContext, useContext, useState, ReactNode } from 'react';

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

type Room = {
  id: string;
  title: string;
  category: string;
  listeners: number;
  speakers: { name: string; img: string; role: string }[];
  audioUrl?: string;
  isUserCreated?: boolean;
};

type AppNotification = {
  id: string;
  title: string;
  message: string;
  type: 'comment' | 'system';
  targetId?: string;
};

type UserProfile = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  expertise: string[];
};

interface AppContextType {
  posts: Post[];
  setPosts: (posts: Post[]) => void;
  rooms: Room[];
  setRooms: (rooms: Room[]) => void;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  notifications: AppNotification[];
  addNotification: (notification: Omit<AppNotification, 'id'>) => void;
  removeNotification: (id: string) => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const addNotification = (notif: Omit<AppNotification, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { ...notif, id }]);
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const [profile, setProfile] = useState<UserProfile>({
    name: 'ดร. อรัญญา ศิริพร',
    role: 'นักวิชาการอาวุโส',
    bio: 'นักวิชาการอาวุโสจากสถาบันมนุษยศาสตร์ดิจิทัล มุ่งเน้นไปที่จุดตัดของ AI, ภาษาศาสตร์เชิงพุทธิปัญญา และสภาพแวดล้อมการเรียนรู้ร่วมกัน',
    avatar: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=400&h=400&auto=format&fit=crop',
    expertise: ['AI พุทธิปัญญา', 'ภาษาศาสตร์', 'มนุษยศาสตร์', 'บิ๊กดาต้า', 'การวิจัย UX']
  });

  const [posts, setPosts] = useState<Post[]>([
    {
      id: 'ai-literacy',
      author: 'ดร. นารีรัตน์ วงศ์สุวรรณ',
      avatar: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=100&h=100&fit=crop', // Cat
      time: '2 ชั่วโมงที่แล้ว',
      category: 'การออกแบบหลักสูตร',
      title: 'การนำ AI มาใช้ในระดับ K-12: ผลการศึกษาโครงการนำร่อง',
      content: 'หลังจากหกเดือนของการบูรณาการแนวคิดพื้นฐานของ LLM เข้ากับหลักสูตรวิทยาศาสตร์เกรด 8 เราพบว่าคะแนนการคิดเชิงวิพากษ์เกี่ยวกับสื่อดิจิทัลเพิ่มขึ้น 40% งานวิจัยของเรามุ่งเน้นไปที่ภาระทางพุทธิปัญญา...',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop',
      votes: 1200,
      comments: [
        { id: 'c1', author: 'รศ. สมชาย', content: 'งานวิจัยที่น่าสนใจมากครับ เห็นด้วยว่า AI ไม่ควรมาแทนคน แต่มาช่วยคน', time: '1 ชั่วโมงที่แล้ว' }
      ]
    },
    {
      id: 'lecture-dead',
      author: 'ศ. ดร. วิชัย เมธาธร',
      avatar: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=100&h=100&fit=crop', // Dog
      time: '5 ชั่วโมงที่แล้ว',
      category: 'วิชาชีพครู',
      title: "การบรรยายแบบเดิม 'ตาย' แล้วหรือยัง? ผลการศึกษาการเรียนรู้เชิงรุก",
      content: "การวิเคราะห์เมตาของนักศึกษามหาวิทยาลัย 14,000 คน แสดงให้เห็นว่า แม้การบรรยายแบบเดิมจะทำให้รู้สึก 'ไหลลื่น' แต่ความจำระยะยาวสูงกว่า 60% ในสภาพแวดล้อมห้องเรียนกลับทาง มาพูดคุยกันว่าทำไมสถาบันถึงปรับตัวช้า",
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=400&fit=crop',
      votes: 856,
      comments: []
    }
  ]);

  const [rooms, setRooms] = useState<Room[]>([
    {
      id: '1',
      title: 'อนาคตของ AI ในระเบียบวิธีวิจัยเชิงคุณภาพ',
      category: 'วิจัย',
      listeners: 124,
      speakers: [
        { name: 'ดร. อริสรา จิตรสกุล', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=100&h=100&fit=crop', role: 'วิทยากรหลัก' }, // Animal
        { name: 'ศ. สมชาย แสงดี', img: 'https://images.unsplash.com/photo-1425082661705-18361f677c9d?w=100&h=100&fit=crop', role: 'ผู้ดำเนินการ' } // Animal
      ]
    },
    {
      id: '2',
      title: 'ชาติพันธุ์วรรณนาดิจิทัลในเอเชียตะวันออกเฉียงใต้',
      category: 'สังคมวิทยา',
      listeners: 42,
      speakers: []
    },
    {
      id: '3',
      title: 'เวิร์กช็อปการเขียนขอทุนวิจัย 2567',
      category: 'ทักษะวิชาการ',
      listeners: 18,
      speakers: []
    }
  ]);

  return (
    <AppContext.Provider value={{ 
      posts, 
      setPosts, 
      rooms, 
      setRooms, 
      profile, 
      setProfile,
      notifications,
      addNotification,
      removeNotification,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
