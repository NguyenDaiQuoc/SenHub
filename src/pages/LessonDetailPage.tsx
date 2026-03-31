import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Star, 
  Download, 
  Share2, 
  Play, 
  Clock, 
  BookOpen, 
  ChevronRight, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles, 
  Heart, 
  MoreVertical, 
  FileText, 
  Zap, 
  Volume2, 
  Maximize2, 
  Settings, 
  ShieldCheck, 
  User, 
  History, 
  Trophy, 
  GraduationCap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { sampleLessons, Lesson } from '../lib/sampleData';
import ReactMarkdown from 'react-markdown';

export default function LessonDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'summary' | 'resources'>('content');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const foundLesson = sampleLessons.find(l => l.id === id);
    if (foundLesson) {
      setLesson(foundLesson);
    } else {
      navigate('/learning');
    }
  }, [id, navigate]);

  if (!lesson) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-3 px-6 py-3 bg-white border border-slate-100 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Learning</span>
        </button>
        
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className={cn(
              "p-3 rounded-2xl transition-all shadow-sm border",
              isFavorite 
                ? "bg-rose-50 border-rose-100 text-rose-500" 
                : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
            )}
          >
            <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
          </button>
          <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="px-4 py-1.5 bg-primary-light text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary-light">
                {lesson.type.replace('_', ' ')}
              </div>
              <div className="flex items-center space-x-2 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-xs font-bold">15 mins</span>
              </div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {lesson.title}
            </h1>
            <p className="text-lg font-medium text-slate-500 leading-relaxed max-w-2xl">
              {lesson.shortSummary}
            </p>
          </div>

          {/* Media Player Placeholder */}
          <div className="relative aspect-video rounded-[48px] overflow-hidden bg-slate-900 shadow-2xl shadow-indigo-100 group">
            <img 
              src={lesson.mediaUrl} 
              alt={lesson.title} 
              className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-24 h-24 bg-white text-indigo-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group/btn">
                <Play className="w-10 h-10 ml-2 group-hover/btn:scale-110 transition-transform" />
              </button>
            </div>
            <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button className="p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-white/20 transition-all"><Volume2 className="w-5 h-5" /></button>
                <div className="h-1.5 w-48 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-white rounded-full"></div>
                </div>
              </div>
              <button className="p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-white/20 transition-all"><Maximize2 className="w-5 h-5" /></button>
            </div>
          </div>

          {/* Content Tabs */}
          <div className="space-y-8">
            <div className="flex space-x-2 p-1.5 bg-slate-100 rounded-3xl w-fit">
              {[
                { id: 'content', label: 'Full Content', icon: BookOpen },
                { id: 'summary', label: 'AI Summary', icon: Sparkles },
                { id: 'resources', label: 'Resources', icon: FileText },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "flex items-center space-x-2 px-8 py-3.5 rounded-2xl text-sm font-black transition-all",
                    activeTab === tab.id 
                      ? "bg-white text-primary shadow-xl shadow-primary-light" 
                      : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-[48px] border border-slate-100 p-12 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="prose prose-slate max-w-none"
                >
                  {activeTab === 'content' && (
                    <div className="space-y-6">
              <div className="flex items-center space-x-3 p-6 bg-primary-light rounded-3xl border border-primary-light mb-8">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <p className="text-sm font-bold text-slate-900 leading-relaxed">
                  This lesson is part of the <span className="font-black underline">Mở Mắt</span> curriculum. 
                  Completion is required for the next rank.
                </p>
              </div>
                      <div className="text-slate-600 font-medium leading-loose text-lg">
                        <ReactMarkdown>
                          {lesson.fullContent}
                        </ReactMarkdown>
                      </div>
                    </div>
                  )}
                  {activeTab === 'summary' && (
                    <div className="space-y-8">
                      <div className="flex items-center space-x-3">
                        <Sparkles className="w-6 h-6 text-indigo-600" />
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">AI Generated Summary</h3>
                      </div>
                      <div className="space-y-6">
                        <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                          <p className="text-slate-600 font-medium leading-relaxed italic">
                            "The core of this lesson focuses on the historical roots of GĐPT, emphasizing the spirit of Buddhist education for youth in Vietnam during the 1930s. Key figures and milestones are highlighted to help students understand their identity."
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            "Historical context of 1930s",
                            "Founding principles",
                            "Key milestones in development",
                            "Identity and mission"
                          ].map((point, i) => (
                            <div key={i} className="flex items-center space-x-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                              <span className="text-sm font-bold text-slate-700">{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  {activeTab === 'resources' && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">Downloadable Materials</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                          { name: 'Lesson Handout', size: '1.2 MB', type: 'PDF' },
                          { name: 'Visual Guide', size: '4.5 MB', type: 'JPG' },
                          { name: 'Audio Summary', size: '8.1 MB', type: 'MP3' },
                        ].map((res, i) => (
                          <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-[32px] border border-slate-100 group hover:bg-white hover:shadow-xl hover:shadow-primary-light transition-all">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                                <FileText className="w-6 h-6" />
                              </div>
                              <div>
                                <p className="text-sm font-black text-slate-900">{res.name}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{res.type} • {res.size}</p>
                              </div>
                            </div>
                            <button className="p-3 hover:bg-primary-light rounded-xl transition-colors text-slate-400 hover:text-primary">
                              <Download className="w-5 h-5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Progress Card */}
          <div className="bg-white rounded-[48px] border border-slate-100 p-10 shadow-sm space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Your Progress</h3>
              <div className="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-500" />
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-500">Completion Status</span>
                <span className={cn("text-xs font-black uppercase tracking-widest", isCompleted ? "text-emerald-600" : "text-amber-500")}>
                  {isCompleted ? 'Completed' : 'In Progress'}
                </span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: isCompleted ? '100%' : '45%' }}
                  className={cn("h-full rounded-full shadow-lg", isCompleted ? "bg-emerald-500 shadow-emerald-100" : "bg-primary shadow-primary-light")}
                ></motion.div>
              </div>
            </div>

            <button 
              onClick={() => setIsCompleted(!isCompleted)}
              className={cn(
                "w-full py-5 rounded-[24px] font-black text-sm shadow-xl transition-all flex items-center justify-center space-x-3",
                isCompleted 
                  ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100 shadow-emerald-50" 
                  : "bg-primary text-white hover:bg-primary/90 shadow-primary-light"
              )}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Mark as Incomplete</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  <span>Mark as Completed</span>
                </>
              )}
            </button>
          </div>

          {/* Related Lessons */}
          <div className="bg-white rounded-[48px] border border-slate-100 p-10 shadow-sm space-y-8">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Next Lessons</h3>
            <div className="space-y-4">
              {sampleLessons.filter(l => l.id !== id).slice(0, 3).map((l) => (
                <Link 
                  key={l.id}
                  to={`/learning/${l.id}`}
                  className="flex items-center space-x-4 p-4 rounded-3xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100"
                >
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                    <img src={l.mediaUrl} alt={l.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-bold text-slate-800 leading-tight truncate group-hover:text-primary transition-colors">{l.title}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{l.type.replace('_', ' ')}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
            <button className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">
              View All Lessons
            </button>
          </div>

          {/* AI Assistant Quick Chat */}
          <div className="bg-indigo-600 rounded-[48px] p-10 text-white relative overflow-hidden group shadow-2xl shadow-indigo-200">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <Sparkles className="w-10 h-10 mb-6 text-indigo-200 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-black tracking-tight mb-3">Ask AI about this lesson</h3>
            <p className="text-indigo-100 text-sm font-medium leading-relaxed mb-8 opacity-80">
              Don't understand a concept? Ask our AI assistant for a deeper explanation.
            </p>
            <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-sm shadow-xl hover:bg-indigo-50 transition-all flex items-center justify-center group/btn">
              <MessageSquare className="mr-2 w-4 h-4" />
              <span>Start AI Chat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
