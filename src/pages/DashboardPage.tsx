import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Trophy, 
  History, 
  ChevronRight, 
  ArrowUpRight, 
  Star, 
  Clock, 
  Sparkles, 
  LayoutGrid, 
  FileText, 
  ShieldCheck, 
  Zap, 
  Heart, 
  MessageSquare, 
  Calendar, 
  CheckCircle2, 
  TrendingUp, 
  MoreVertical, 
  Plus
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';
import { sampleLessons } from '../lib/sampleData';

const StatCard = ({ icon: Icon, label, value, color, trend }: any) => (
  <motion.div 
    whileHover={{ y: -8, scale: 1.02 }}
    className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm shadow-slate-100 flex flex-col justify-between h-full relative overflow-hidden group"
  >
    <div className={cn("absolute top-0 right-0 w-32 h-32 blur-[60px] -translate-y-1/2 translate-x-1/2 opacity-20", color)}></div>
    <div className="flex items-center justify-between mb-6">
      <div className={cn("p-4 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110", color.replace('bg-', 'bg-opacity-10 text-'))}>
        <Icon className="w-6 h-6" />
      </div>
      {trend && (
        <div className="flex items-center space-x-1 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-black tracking-widest uppercase">
          <TrendingUp className="w-3 h-3" />
          <span>{trend}</span>
        </div>
      )}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{label}</p>
      <h3 className="text-4xl font-black text-slate-900 tracking-tight">{value}</h3>
    </div>
  </motion.div>
);

const ActivityItem = ({ icon: Icon, title, time, color }: any) => (
  <div className="flex items-center justify-between p-5 rounded-3xl hover:bg-slate-50 transition-all group cursor-pointer border border-transparent hover:border-slate-100">
    <div className="flex items-center space-x-4">
      <div className={cn("p-3 rounded-2xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-110", color)}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-800 leading-tight group-hover:text-primary transition-colors">{title}</p>
        <div className="flex items-center space-x-2 mt-1">
          <Clock className="w-3 h-3 text-slate-400" />
          <p className="text-xs font-bold text-slate-400">{time}</p>
        </div>
      </div>
    </div>
    <button className="p-2 hover:bg-white hover:shadow-md rounded-xl transition-all opacity-0 group-hover:opacity-100">
      <ChevronRight className="w-4 h-4 text-slate-400" />
    </button>
  </div>
);

export default function DashboardPage() {
  const { user, tenant } = useStore();

  const getStats = () => {
    switch (user?.role) {
      case 'ADMIN':
        return [
          { icon: ShieldCheck, label: 'Total Units', value: '12', color: 'bg-primary', trend: '+2' },
          { icon: Users, label: 'Total Members', value: '1,240', color: 'bg-emerald-600', trend: '+15%' },
          { icon: Trophy, label: 'Competitions', value: '4', color: 'bg-amber-500', trend: 'Live' },
          { icon: Zap, label: 'System Health', value: '99.9%', color: 'bg-rose-500' },
        ];
      case 'HUYNH_TRUONG':
        return [
          { icon: Users, label: 'My Unit', value: '24', color: 'bg-primary', trend: 'Full' },
          { icon: BookOpen, label: 'Lesson Progress', value: '78%', color: 'bg-emerald-600', trend: '+5%' },
          { icon: CheckCircle2, label: 'Attendance', value: '92%', color: 'bg-amber-500', trend: 'High' },
          { icon: MessageSquare, label: 'New Messages', value: '12', color: 'bg-rose-500' },
        ];
      default:
        return [
          { icon: Star, label: 'My Points', value: '450', color: 'bg-amber-500', trend: '+50' },
          { icon: BookOpen, label: 'Completed', value: '12', color: 'bg-emerald-600', trend: '3 left' },
          { icon: Trophy, label: 'Rank', value: '15th', color: 'bg-primary', trend: 'Top 10%' },
          { icon: Clock, label: 'Study Time', value: '12h', color: 'bg-rose-500' },
        ];
    }
  };

  const stats = getStats();

  return (
    <div className="space-y-10 pb-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <p className="text-xs font-black text-primary uppercase tracking-[0.3em]">Live Overview</p>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Chào, <span className="text-primary">{user?.displayName.split(' ').pop()}</span>!
          </h1>
          <p className="text-slate-500 font-medium text-lg">Welcome back to the SenHub ecosystem.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-6 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <History className="w-4 h-4" />
            <span>Tuần Ký</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-3.5 bg-primary text-white rounded-2xl text-sm font-bold shadow-xl shadow-primary-light hover:scale-105 transition-all">
            <Plus className="w-4 h-4" />
            <span>New Action</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-100 shadow-sm p-10 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recent Activity</h2>
            </div>
            <button className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline">View All</button>
          </div>

          <div className="space-y-2">
            <ActivityItem icon={CheckCircle2} title="Completed lesson 'Lịch sử GĐPT'" time="2 hours ago" color="bg-emerald-500" />
            <ActivityItem icon={Trophy} title="Joined competition 'Sen Vàng 2024'" time="5 hours ago" color="bg-amber-500" />
            <ActivityItem icon={MessageSquare} title="New message in 'Đoàn Chánh Đạo'" time="Yesterday" color="bg-indigo-500" />
            <ActivityItem icon={FileText} title="Uploaded document 'Gia Phả Đơn Vị'" time="2 days ago" color="bg-slate-500" />
          </div>
        </div>

        {/* Quick Actions / AI Assistant */}
        <div className="space-y-8">
          <div className="bg-indigo-600 rounded-[40px] p-10 text-white relative overflow-hidden group shadow-2xl shadow-indigo-200">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <Sparkles className="w-10 h-10 mb-6 text-indigo-200 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-black tracking-tight mb-3">AI Assistant</h3>
            <p className="text-indigo-100 text-sm font-medium leading-relaxed mb-8 opacity-80">
              Need a slogan for your camp? Or help with app features? Ask me anything!
            </p>
            <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-sm shadow-xl hover:bg-indigo-50 transition-all flex items-center justify-center group/btn">
              <span>Chat with AI</span>
              <ArrowUpRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </button>
          </div>

          <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm p-10 space-y-6">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Unit Progress</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                  <span>Learning Completion</span>
                  <span className="text-indigo-600">68%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '68%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-indigo-600 rounded-full shadow-lg shadow-indigo-100"
                  ></motion.div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                  <span>Attendance Rate</span>
                  <span className="text-emerald-600">92%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '92%' }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="h-full bg-emerald-500 rounded-full shadow-lg shadow-emerald-100"
                  ></motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
