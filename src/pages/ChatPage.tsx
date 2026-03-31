import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Smile, 
  Paperclip, 
  MoreVertical, 
  Search, 
  Phone, 
  Video, 
  Info, 
  User, 
  Check, 
  CheckCheck, 
  Clock, 
  Hash, 
  Globe, 
  Users, 
  Plus, 
  ChevronLeft, 
  Sparkles, 
  Image as ImageIcon, 
  Mic, 
  Settings
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';

const sampleRooms = [
  { id: 'r1', name: 'Đoàn Chánh Đạo', type: 'UNIT', lastMessage: 'Hẹn gặp mọi người vào chủ nhật!', time: '10:30 AM', unread: 2, avatar: 'https://picsum.photos/seed/room1/100/100' },
  { id: 'r2', name: 'Ban Huynh Trưởng', type: 'UNIT', lastMessage: 'Chương trình trại hè đã sẵn sàng.', time: 'Yesterday', avatar: 'https://picsum.photos/seed/room2/100/100' },
  { id: 'r3', name: 'GĐPT Toàn Quốc', type: 'CROSS_UNIT', lastMessage: 'Chúc mừng ngày thành lập GĐPT!', time: '2 days ago', avatar: 'https://picsum.photos/seed/room3/100/100' },
];

const sampleMessages = [
  { id: 'm1', senderId: 'u2', senderName: 'Lê Văn Trưởng', content: 'Chào các em, chủ nhật này chúng ta sinh hoạt tại chùa nhé.', time: '10:00 AM', status: 'read' },
  { id: 'm2', senderId: 'u3', senderName: 'Trần Thị Sinh', content: 'Dạ vâng ạ! Em sẽ đến đúng giờ.', time: '10:15 AM', status: 'read' },
  { id: 'm3', senderId: 'u2', senderName: 'Lê Văn Trưởng', content: 'Nhớ mang theo dây để học nút dây nhé.', time: '10:20 AM', status: 'read' },
  { id: 'm4', senderId: 'u3', senderName: 'Trần Thị Sinh', content: 'Hẹn gặp mọi người vào chủ nhật!', time: '10:30 AM', status: 'sent' },
];

const ChatRoomItem = ({ room, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center space-x-4 p-5 rounded-3xl transition-all duration-300 group relative overflow-hidden",
      active 
        ? "bg-primary text-white shadow-xl shadow-primary-light" 
        : "hover:bg-slate-50 text-slate-900"
    )}
  >
    <div className="relative shrink-0">
      <img src={room.avatar} alt={room.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-sm" />
      <div className={cn("absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white", room.type === 'UNIT' ? "bg-emerald-500" : "bg-indigo-400")}></div>
    </div>
    <div className="flex-1 text-left overflow-hidden">
      <div className="flex justify-between items-center mb-1">
        <h4 className="text-sm font-black truncate">{room.name}</h4>
        <span className={cn("text-[10px] font-bold", active ? "text-white/60" : "text-slate-400")}>{room.time}</span>
      </div>
      <p className={cn("text-xs font-medium truncate opacity-80", active ? "text-white/80" : "text-slate-500")}>{room.lastMessage}</p>
    </div>
    {room.unread > 0 && !active && (
      <div className="w-5 h-5 bg-rose-500 text-white rounded-full flex items-center justify-center text-[10px] font-black shadow-lg shadow-rose-100">
        {room.unread}
      </div>
    )}
  </button>
);

const MessageBubble = ({ message, isMe }: any) => (
  <div className={cn("flex flex-col max-w-[80%] space-y-1", isMe ? "items-end self-end" : "items-start self-start")}>
    {!isMe && <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{message.senderName}</span>}
    <div className={cn(
      "px-6 py-4 rounded-[28px] text-sm font-medium shadow-sm relative group",
      isMe 
        ? "bg-primary text-white rounded-tr-none" 
        : "bg-white text-slate-800 rounded-tl-none border border-slate-100"
    )}>
      <p className="leading-relaxed">{message.content}</p>
      <div className={cn(
        "flex items-center space-x-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity",
        isMe ? "justify-end" : "justify-start"
      )}>
        <span className={cn("text-[10px] font-bold", isMe ? "text-white/60" : "text-slate-400")}>{message.time}</span>
        {isMe && (
          message.status === 'read' ? <CheckCheck className="w-3 h-3 text-white/60" /> : <Check className="w-3 h-3 text-white/60" />
        )}
      </div>
    </div>
  </div>
);

export default function ChatPage() {
  const { user } = useStore();
  const [activeRoomId, setActiveRoomId] = useState(sampleRooms[0].id);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(sampleMessages);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeRoom = sampleRooms.find(r => r.id === activeRoomId);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const msg = {
      id: Date.now().toString(),
      senderId: user?.id || 'me',
      senderName: user?.displayName || 'Me',
      content: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };
    
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <div className="h-full flex bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
      {/* Sidebar */}
      <div className="w-full md:w-96 border-r border-slate-100 flex flex-col shrink-0">
        <div className="p-8 border-b border-slate-50 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Messages</h2>
            <button className="p-2.5 bg-primary-light text-primary rounded-xl hover:bg-primary/10 transition-all">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search chat..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary transition-all" 
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-hide">
          {sampleRooms.map((room) => (
            <ChatRoomItem 
              key={room.id} 
              room={room} 
              active={activeRoomId === room.id}
              onClick={() => setActiveRoomId(room.id)}
            />
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50/30">
        {/* Header */}
        <div className="h-24 bg-white border-b border-slate-100 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img src={activeRoom?.avatar} alt={activeRoom?.name} className="w-12 h-12 rounded-2xl object-cover border border-slate-100 shadow-sm" />
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white shadow-sm"></div>
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">{activeRoom?.name}</h3>
              <div className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Online</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-3 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-primary"><Phone className="w-5 h-5" /></button>
            <button className="p-3 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-primary"><Video className="w-5 h-5" /></button>
            <button className="p-3 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-primary"><Info className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 flex flex-col space-y-8 scrollbar-hide"
        >
          <div className="flex justify-center">
            <span className="px-4 py-1.5 bg-white border border-slate-100 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest shadow-sm">Today</span>
          </div>
          
          {messages.map((msg) => (
            <MessageBubble 
              key={msg.id} 
              message={msg} 
              isMe={msg.senderId === user?.id} 
            />
          ))}
        </div>

        {/* Input */}
        <div className="p-8 bg-white border-t border-slate-100 shrink-0">
          <form 
            onSubmit={handleSend}
            className="flex items-center space-x-4 bg-slate-50 px-6 py-4 rounded-[32px] border border-slate-100 focus-within:ring-2 focus-within:ring-primary transition-all"
          >
            <button type="button" className="p-2 hover:bg-white hover:shadow-md rounded-xl transition-all text-slate-400 hover:text-primary"><Smile className="w-5 h-5" /></button>
            <button type="button" className="p-2 hover:bg-white hover:shadow-md rounded-xl transition-all text-slate-400 hover:text-primary"><Paperclip className="w-5 h-5" /></button>
            <input 
              type="text" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..." 
              className="flex-1 bg-transparent border-none outline-none text-sm font-bold placeholder:text-slate-400" 
            />
            <button 
              type="submit"
              className="p-3.5 bg-primary text-white rounded-2xl shadow-lg shadow-primary-light hover:bg-primary/90 hover:scale-110 active:scale-95 transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
