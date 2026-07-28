'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Plus, 
  Trash2, 
  BookOpen, 
  ArrowRight, 
  Folder,
  Edit
} from 'lucide-react';
import { 
  getSubjectById, 
  checkAdminSession,
  getLecturesBySubjectId,
  createLecture,
  deleteLecture
} from '@/app/actions';

export default function AdminSubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = React.use(params);
  const subjectId = resolvedParams.id;
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true);
  const [subject, setSubject] = useState<any>(null);
  const [lectures, setLectures] = useState<any[]>([]);
  
  // Forms state
  const [newLecture, setNewLecture] = useState({ title: '', order_num: 1 });

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      const session = await checkAdminSession();
      if (!session) {
        router.push('/admin/login');
        return;
      }
      
      const sub = await getSubjectById(subjectId);
      if (!sub) {
        router.push('/admin/subjects');
        return;
      }
      setSubject(sub);
      
      await loadData();
      setIsLoading(false);
    };
    init();
  }, [subjectId, router]);

  const loadData = async () => {
    const lects = await getLecturesBySubjectId(subjectId);
    setLectures(lects || []);
    setNewLecture(prev => ({ ...prev, order_num: (lects?.length || 0) + 1 }));
  };

  // Handlers for Lecture
  const handleCreateLecture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLecture.title) return;
    await createLecture(subjectId, newLecture.title, newLecture.order_num);
    setNewLecture({ title: '', order_num: lectures.length + 2 });
    await loadData();
  };
  
  const handleDeleteLecture = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذه المحاضرة؟ سيتم حذف جميع الفيديوهات والملفات والامتحانات المرتبطة بها!')) {
      await deleteLecture(id);
      await loadData();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 font-sans" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 p-6 rounded-xl border border-slate-800">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">إدارة مادة: {subject?.name || 'مادة'}</h1>
            <p className="text-slate-400">قم بإضافة المحاضرات وإدارتها لتتمكن من إضافة الامتحانات والملفات والفيديوهات داخل كل محاضرة</p>
          </div>
          <Link href="/admin" className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors">
            <ArrowRight size={20} />
            <span>العودة للوحة الإدارة</span>
          </Link>
        </div>

        {/* Create Lecture Form */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="text-emerald-400" size={20} />
            <span>إضافة محاضرة جديدة (فولدر)</span>
          </h2>
          
          <form onSubmit={handleCreateLecture} className="flex flex-col md:flex-row gap-4 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
            <input 
              type="text" 
              placeholder="عنوان المحاضرة (مثل: المحاضرة الأولى: مقدمة صيدلانية)" 
              value={newLecture.title}
              onChange={e => setNewLecture({...newLecture, title: e.target.value})}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-sm"
              required
            />
            <input 
              type="number" 
              placeholder="الترتيب" 
              value={newLecture.order_num}
              onChange={e => setNewLecture({...newLecture, order_num: parseInt(e.target.value) || 1})}
              className="w-full md:w-32 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-sm"
            />
            <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors text-sm">
              <Plus size={18} />
              <span>إضافة محاضرة</span>
            </button>
          </form>
        </div>

        {/* Lectures List */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-xl font-bold text-white">مجلدات المحاضرات المضافة</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lectures.length === 0 ? (
              <p className="text-slate-500 col-span-full text-center py-8">لا توجد محاضرات حالياً في هذه المادة</p>
            ) : (
              lectures.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-slate-800/80 p-5 rounded-xl border border-slate-700/60 hover:border-emerald-500/20 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center">
                      <Folder className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">{item.title}</h3>
                      <p className="text-xs text-slate-400">الترتيب: {item.order_num}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link 
                      href={`/admin/subjects/${subjectId}/lectures/${item.id}`}
                      className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                    >
                      <Edit size={14} />
                      <span>إدارة المحتوى</span>
                    </Link>
                    <button 
                      onClick={() => handleDeleteLecture(item.id)}
                      className="text-slate-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-400/10 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
