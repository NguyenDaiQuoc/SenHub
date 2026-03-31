import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  ChevronRight, 
  Star, 
  Download, 
  Play, 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  Clock, 
  Sparkles, 
  Heart, 
  CheckCircle2, 
  ArrowRight, 
  MoreVertical, 
  BookMarked, 
  Trophy, 
  GraduationCap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { sampleLevels, sampleLessons, Level, Lesson } from '../lib/sampleData';
import { Link } from 'react-router-dom';

const LevelCard = ({ level, active, onClick }: { level: Level, active: boolean, onClick: () => void }) => (
  <motion.button
    whileHover={{ y: -4, scale: 1.02 }}
    onClick={onClick}
    className={cn(
      "flex flex-col items-start p-8 rounded-[40px] border-2 transition-all duration-300 text-left min-w-[280px] group relative overflow-hidden",
      active 
        ? "bg-primary border-primary text-white shadow-2xl shadow-primary-light" 
        : "bg-white border-slate-100 text-slate-900 hover:border-primary-light hover:shadow-xl hover:shadow-primary-light"
    )}
  >
    <div className={cn("absolute top-0 right-0 w-32 h-32 blur-[60px] -translate-y-1/2 translate-x-1/2 opacity-20", active ? "bg-white" : "bg-primary")}></div>
    <div className={cn("p-4 rounded-2xl flex items-center justify-center mb-6 shadow-lg transition-transform group-hover:scale-110", active ? "bg-white/20" : "bg-primary-light")}>
      <GraduationCap className={cn("w-6 h-6", active ? "text-white" : "text-primary")} />
    </div>
    <p className={cn("text-[10px] font-black uppercase tracking-[0.3em] mb-2", active ? "text-white/60" : "text-slate-400")}>Level {level.order}</p>
    <h3 className="text-2xl font-black tracking-tight mb-3">{level.name}</h3>
    <p className={cn("text-sm font-medium leading-relaxed opacity-80", active ? "text-indigo-50" : "text-slate-500")}>
      "{level.spirit}"
    </p>
  </motion.button>
);

const LessonCard = ({ lesson }: { lesson: Lesson }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden group flex flex-col h-full hover:shadow-2xl hover:shadow-primary-light transition-all duration-500"
  >
    <div className="relative aspect-[16/10] overflow-hidden">
      <img 
        src={lesson.mediaUrl} 
        alt={lesson.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
        <Link 
          to={`/learning/${lesson.id}`}
          className="w-14 h-14 bg-white text-primary rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all"
        >
          <Play className="w-6 h-6 ml-1" />
        </Link>
      </div>
      <div className="absolute top-4 left-4 px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl text-[10px] font-black text-primary uppercase tracking-widest shadow-sm">
        {lesson.type.replace('_', ' ')}
      </div>
      <button className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-400 hover:text-rose-500 transition-colors shadow-sm">
        <Heart className="w-4 h-4" />
      </button>
    </div>
    
    <div className="p-8 flex-1 flex flex-col">
      <div className="flex items-center space-x-2 mb-4">
        <Clock className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-xs font-bold text-slate-400">15 mins</span>
      </div>
      <h4 className="text-xl font-black text-slate-900 tracking-tight mb-3 group-hover:text-primary transition-colors">{lesson.title}</h4>
      <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8 flex-1">
        {lesson.shortSummary}
      </p>
      
      <div className="flex items-center justify-between pt-6 border-t border-slate-50">
        <Link 
          to={`/learning/${lesson.id}`}
          className="flex items-center space-x-2 text-sm font-black text-primary hover:translate-x-1 transition-transform"
        >
          <span>Learn Now</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
          <Download className="w-4 h-4 text-slate-400" />
        </button>
      </div>
    </div>
  </motion.div>
);

export default function LearningPage() {
  const [selectedLevelId, setSelectedLevelId] = useState(sampleLevels[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredLessons = sampleLessons.filter(l => 
    l.levelId === selectedLevelId && 
    l.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <p className="text-xs font-black text-primary uppercase tracking-[0.3em]">Knowledge Base</p>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">Learning Center</h1>
          <p className="text-slate-500 font-medium text-lg">Master your path with our structured curriculum.</p>
        </div>

        <div className="flex items-center bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm w-full md:w-96 focus-within:ring-2 focus-within:ring-primary transition-all">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input 
            type="text" 
            placeholder="Search lessons..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full font-bold placeholder:text-slate-400" 
          />
        </div>
      </div>

      {/* Levels Horizontal Scroll */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Select Your Level</h2>
          <div className="flex space-x-2">
            <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors"><Filter className="w-5 h-5 text-slate-400" /></button>
            <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors"><LayoutGrid className="w-5 h-5 text-primary" /></button>
          </div>
        </div>
        <div className="flex space-x-6 overflow-x-auto pb-8 px-2 scrollbar-hide -mx-2">
          {sampleLevels.map((level) => (
            <LevelCard 
              key={level.id} 
              level={level} 
              active={selectedLevelId === level.id}
              onClick={() => setSelectedLevelId(level.id)}
            />
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center">
              <BookMarked className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Available Lessons</h2>
          </div>
          <p className="text-sm font-bold text-slate-400">{filteredLessons.length} lessons found</p>
        </div>

        {filteredLessons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            <AnimatePresence mode="popLayout">
              {filteredLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-white rounded-[40px] border border-slate-100 p-20 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center">
              <Search className="w-10 h-10 text-slate-200" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">No lessons found</h3>
              <p className="text-slate-500 font-medium">Try adjusting your search or selecting another level.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
