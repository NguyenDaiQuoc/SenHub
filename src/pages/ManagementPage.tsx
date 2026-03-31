import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  FileText, 
  History, 
  Search, 
  Plus, 
  Filter, 
  MoreVertical, 
  Shield, 
  UserPlus,
  Download,
  Eye,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const tabs = [
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'logs', label: 'Tuần Ký (Logs)', icon: History },
  { id: 'docs', label: 'Documents', icon: FileText },
];

export default function ManagementPage() {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-full flex flex-col space-y-8 pb-12">
      {/* Tabs */}
      <div className="flex space-x-2 p-1 bg-slate-100 rounded-2xl w-fit shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
              activeTab === tab.id 
                ? "bg-white text-primary shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Management</h1>
            <p className="text-slate-500">Manage users, logs, and unit documents.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-all shadow-sm shadow-primary-light">
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-all">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-light hover:bg-primary/90 transition-all">
              <Plus className="w-4 h-4" />
              <span>Add New</span>
            </button>
          </div>
        </div>

        {/* Table/List View */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-6"
            >
              {activeTab === 'users' && (
                <table className="w-full text-left border-separate border-spacing-y-4">
                  <thead>
                    <tr className="text-xs font-black text-slate-400 uppercase tracking-widest">
                      <th className="px-6 pb-4">User</th>
                      <th className="px-6 pb-4">Role</th>
                      <th className="px-6 pb-4">Rank</th>
                      <th className="px-6 pb-4">Status</th>
                      <th className="px-6 pb-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="group hover:bg-slate-50 transition-all">
                        <td className="px-6 py-4 bg-white border-y border-l border-slate-100 first:rounded-l-2xl group-hover:bg-slate-50">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                              JD
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900 leading-tight">John Doe</p>
                              <p className="text-xs text-slate-400">john@example.com</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 bg-white border-y border-slate-100 group-hover:bg-slate-50">
                          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                            DOAN_SINH
                          </span>
                        </td>
                        <td className="px-6 py-4 bg-white border-y border-slate-100 group-hover:bg-slate-50">
                          <span className="text-sm font-medium text-slate-600">Mở Mắt</span>
                        </td>
                        <td className="px-6 py-4 bg-white border-y border-slate-100 group-hover:bg-slate-50">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            <span className="text-sm font-medium text-slate-600">Active</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 bg-white border-y border-r border-slate-100 last:rounded-r-2xl text-right group-hover:bg-slate-50">
                          <button className="p-2 hover:bg-white hover:shadow-md rounded-xl transition-all text-slate-400 hover:text-indigo-600">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeTab === 'logs' && (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-3xl hover:shadow-md transition-all group">
                      <div className="flex items-center space-x-6">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                          <Clock className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 leading-tight">User Login</p>
                          <p className="text-xs text-slate-400 mt-1">Nguyễn Văn Admin logged into the system.</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-slate-400">2 hours ago</p>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mt-1">SUCCESS</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'docs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="p-8 bg-white border border-slate-100 rounded-[32px] hover:shadow-xl hover:shadow-indigo-50 transition-all group">
                      <div className="flex items-center justify-between mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-all">
                          <FileText className="w-7 h-7" />
                        </div>
                        <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                          <MoreVertical className="w-5 h-5 text-slate-400" />
                        </button>
                      </div>
                      <h4 className="text-lg font-black text-slate-900 tracking-tight mb-2">Gia Phả Đơn Vị 2024</h4>
                      <p className="text-sm font-medium text-slate-500 mb-8">PDF • 2.4 MB • Updated 2 days ago</p>
                      <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                        <button className="flex items-center space-x-2 text-sm font-black text-indigo-600 hover:translate-x-1 transition-transform">
                          <Eye className="w-4 h-4" />
                          <span>View</span>
                        </button>
                        <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                          <Download className="w-4 h-4 text-slate-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
