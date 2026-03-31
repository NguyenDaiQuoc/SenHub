import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Users, 
  Clock, 
  Play, 
  Plus, 
  Search, 
  Filter, 
  ChevronRight, 
  Star, 
  Sparkles, 
  Zap, 
  Medal, 
  TrendingUp, 
  History, 
  Crown, 
  Target, 
  Gamepad2, 
  UserPlus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';

const sampleCompetitions = [
  { id: 'c1', title: 'Sen Vàng 2024', type: 'UNIT', status: 'LIVE', participants: 24, timeLimit: '30m', reward: '500 pts', avatar: 'https://picsum.photos/seed/comp1/200/200' },
  { id: 'c2', title: 'Kiến Thức Phật Pháp', type: 'CROSS_UNIT', status: 'UPCOMING', participants: 120, timeLimit: '45m', reward: '1000 pts', avatar: 'https://picsum.photos/seed/comp2/200/200' },
  { id: 'c3', title: 'Kỹ Năng Chuyên Môn', type: 'UNIT', status: 'COMPLETED', participants: 18, timeLimit: '20m', reward: '300 pts', avatar: 'https://picsum.photos/seed/comp3/200/200' },
];

const CompetitionCard = ({ comp }: { comp: any }) => (
  <motion.div 
    whileHover={{ y: -8, scale: 1.02 }}
    className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden group flex flex-col h-full hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500"
  >
    <div className="relative aspect-[16/9] overflow-hidden">
      <img 
        src={comp.avatar} 
        alt={comp.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex flex-col justify-end p-8">
        <div className="flex items-center space-x-2 mb-2">
          {comp.status === 'LIVE' && (
            <div className="flex items-center space-x-1.5 px-3 py-1 bg-rose-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <span>Live Now</span>
            </div>
          )}
          <div className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-[10px] font-black uppercase tracking-widest">
            {comp.type.replace('_', ' ')}
          </div>
        </div>
        <h3 className="text-2xl font-black text-white tracking-tight">{comp.title}</h3>
      </div>
    </div>
    
    <div className="p-8 flex-1 flex flex-col">
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="p-4 bg-slate-50 rounded-3xl border border-slate-100">
          <div className="flex items-center space-x-2 mb-1">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Joined</span>
          </div>
          <p className="text-lg font-black text-slate-900 tracking-tight">{comp.participants}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-3xl border border-slate-100">
          <div className="flex items-center space-x-2 mb-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time</span>
          </div>
          <p className="text-lg font-black text-slate-900 tracking-tight">{comp.timeLimit}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-auto">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center">
            <Medal className="w-4 h-4 text-amber-500" />
          </div>
          <span className="text-sm font-black text-slate-900">{comp.reward}</span>
        </div>
        <button className={cn(
          "px-6 py-3 rounded-2xl text-sm font-black transition-all flex items-center space-x-2",
          comp.status === 'LIVE' 
            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:scale-105" 
            : "bg-slate-100 text-slate-400 cursor-not-allowed"
        )}>
          <Play className="w-4 h-4" />
          <span>{comp.status === 'LIVE' ? 'Join Room' : 'Upcoming'}</span>
        </button>
      </div>
    </div>
  </motion.div>
);

export default function CompetitionPage() {
  const { user } = useStore();

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
            <p className="text-xs font-black text-indigo-600 uppercase tracking-[0.3em]">Arena</p>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">Competitions</h1>
          <p className="text-slate-500 font-medium text-lg">Test your knowledge and climb the leaderboard.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-6 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <History className="w-4 h-4" />
            <span>My Results</span>
          </button>
          {user?.role !== 'DOAN_SINH' && (
            <button className="flex items-center space-x-2 px-6 py-3.5 bg-indigo-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-105 transition-all">
              <Plus className="w-4 h-4" />
              <span>Create Room</span>
            </button>
          )}
        </div>
      </div>

      {/* Leaderboard Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Active Rooms</h2>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors"><Filter className="w-5 h-5 text-slate-400" /></button>
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors"><Search className="w-5 h-5 text-slate-400" /></button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sampleCompetitions.map((comp) => (
              <CompetitionCard key={comp.id} comp={comp} />
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm p-10 space-y-8 h-fit sticky top-32">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-50 rounded-2xl flex items-center justify-center">
                <Crown className="w-5 h-5 text-amber-500" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Leaderboard</h2>
            </div>
            <button className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline">Global</button>
          </div>

          <div className="space-y-4">
            {[
              { name: 'Nguyễn Văn A', points: 2450, rank: 1, avatar: 'https://i.pravatar.cc/150?u=1' },
              { name: 'Lê Thị B', points: 2100, rank: 2, avatar: 'https://i.pravatar.cc/150?u=2' },
              { name: 'Trần Văn C', points: 1980, rank: 3, avatar: 'https://i.pravatar.cc/150?u=3' },
              { name: 'Phạm Thị D', points: 1850, rank: 4, avatar: 'https://i.pravatar.cc/150?u=4' },
              { name: 'Hoàng Văn E', points: 1720, rank: 5, avatar: 'https://i.pravatar.cc/150?u=5' },
            ].map((player) => (
              <div key={player.rank} className="flex items-center justify-between p-4 rounded-3xl hover:bg-slate-50 transition-all group cursor-pointer border border-transparent hover:border-slate-100">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img src={player.avatar} alt={player.name} className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm" />
                    <div className={cn(
                      "absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white shadow-sm",
                      player.rank === 1 ? "bg-amber-400 text-white" : 
                      player.rank === 2 ? "bg-slate-300 text-white" :
                      player.rank === 3 ? "bg-amber-600 text-white" : "bg-slate-100 text-slate-400"
                    )}>
                      {player.rank}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors">{player.name}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Chánh Đạo</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900">{player.points}</p>
                  <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-1">pts</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">
            View Full Rankings
          </button>
        </div>
      </div>
    </div>
  );
}
