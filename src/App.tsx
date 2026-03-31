import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  Trophy, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Moon, 
  Sun, 
  Search, 
  Bell, 
  User, 
  ChevronRight, 
  Star, 
  Download, 
  Share2, 
  Play, 
  History, 
  FileText, 
  Users, 
  Shield, 
  Sparkles, 
  Globe
} from 'lucide-react';
import { cn } from './lib/utils';
import { useStore } from './store/useStore';

// Pages
import DashboardPage from './pages/DashboardPage';
import LearningPage from './pages/LearningPage';
import LessonDetailPage from './pages/LessonDetailPage';
import CompetitionPage from './pages/CompetitionPage';
import ChatPage from './pages/ChatPage';
import ManagementPage from './pages/ManagementPage';
import LoginPage from './pages/LoginPage';

const SidebarItem = ({ icon: Icon, label, path, active, onClick }: any) => (
  <Link 
    to={path} 
    onClick={onClick}
    className={cn(
      "flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-300 group",
      active 
        ? "bg-primary text-white shadow-lg shadow-primary-light" 
        : "text-slate-500 hover:bg-primary-light hover:text-primary"
    )}
  >
    <Icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", active ? "text-white" : "text-slate-400 group-hover:text-primary")} />
    <span className="font-bold text-sm">{label}</span>
  </Link>
);

const Navbar = ({ toggleSidebar }: any) => {
  const { user, tenant, isDarkMode, toggleDarkMode, logout } = useStore();
  
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-slate-100 rounded-xl">
          <Menu className="w-6 h-6 text-slate-600" />
        </button>
        <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-2xl w-80">
          <Search className="w-4 h-4 text-slate-400 mr-2" />
          <input type="text" placeholder="Search knowledge..." className="bg-transparent border-none outline-none text-sm w-full" />
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <button onClick={toggleDarkMode} className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors">
          {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
        <button className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors relative">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-10 w-[1px] bg-slate-100 mx-2"></div>
        
        <div className="flex items-center space-x-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-tight">{user?.displayName}</p>
            <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{user?.role.replace('_', ' ')}</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-primary-light flex items-center justify-center border-2 border-white shadow-sm">
            <User className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
};

const MainLayout = ({ children }: any) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const { tenant, logout, user } = useStore();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: BookOpen, label: 'Learning', path: '/learning' },
    { icon: Trophy, label: 'Competition', path: '/competition' },
    { icon: MessageSquare, label: 'Chat', path: '/chat' },
  ];

  if (user?.role === 'ADMIN' || user?.role === 'HUYNH_TRUONG') {
    navItems.push({ icon: Shield, label: 'Management', path: '/management' });
  }

  return (
    <div className="h-screen flex bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">SenHub</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-slate-100 rounded-xl">
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          {tenant && (
            <div className="mb-8 p-4 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="flex items-center space-x-3">
                <img src={tenant.logoUrl} alt={tenant.name} className="w-10 h-10 rounded-xl object-cover border border-white shadow-sm" />
                <div className="overflow-hidden">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Unit</p>
                  <p className="text-sm font-bold text-slate-800 truncate">{tenant.name}</p>
                </div>
              </div>
            </div>
          )}

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <SidebarItem 
                key={item.path} 
                {...item} 
                active={location.pathname === item.path}
                onClick={() => setIsSidebarOpen(false)}
              />
            ))}
          </nav>

          <div className="pt-6 border-t border-slate-100 space-y-2">
            <SidebarItem icon={Settings} label="Settings" path="/settings" active={location.pathname === '/settings'} />
            <button 
              onClick={logout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-rose-500 hover:bg-rose-50 transition-all font-bold text-sm"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar toggleSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-white rounded-3xl shadow-2xl shadow-primary-light flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group">
        <Sparkles className="w-7 h-7 group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
};

export default function App() {
  const { isAuthenticated, tenant } = useStore();

  useEffect(() => {
    if (tenant?.themeColor) {
      document.documentElement.style.setProperty('--primary', tenant.themeColor);
      document.documentElement.style.setProperty('--primary-light', `${tenant.themeColor}15`);
    } else {
      document.documentElement.style.setProperty('--primary', '#2563EB');
      document.documentElement.style.setProperty('--primary-light', '#2563EB15');
    }
  }, [tenant]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />
        
        <Route path="/*" element={
          isAuthenticated ? (
            <MainLayout>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/learning" element={<LearningPage />} />
                <Route path="/learning/:id" element={<LessonDetailPage />} />
                <Route path="/competition" element={<CompetitionPage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/management" element={<ManagementPage />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        } />
      </Routes>
    </Router>
  );
}
