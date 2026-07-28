'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Plus, 
  Trash2, 
  Video, 
  FileText, 
  GraduationCap, 
  ArrowRight, 
  ExternalLink 
} from 'lucide-react';
import { 
  getSubjectById, 
  getLectureById,
  checkAdminSession,
  getVideosByLectureId, 
  createVideo, 
  deleteVideo,
  getFilesByLectureId, 
  createFile, 
  deleteFile,
  getExamsByLectureId, 
  createExamForSubject, 
  deleteExam 
} from '@/app/actions';

interface AdminLecturePageProps {
  params: Promise<{
    id: string;
    lectureId: string;
  }>;
}

export default function AdminLecturePage({ params }: AdminLecturePageProps) {
  const resolvedParams = React.use(params);
  const subjectId = resolvedParams.id;
  const lectureId = resolvedParams.lectureId;
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true);
  const [subject, setSubject] = useState<any>(null);
  const [lecture, setLecture] = useState<any>(null);
  
  const [activeTab, setActiveTab] = useState<'exams' | 'videos' | 'files'>('exams');
  
  // Data lists
  const [exams, setExams] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [files, setFiles] = useState<any[]>([]);
  
  // Forms state
  const [newExam, setNewExam] = useState({ title: '', subject_name: '' });
  const [newVideo, setNewVideo] = useState({ title: '', url: '', order_num: 1 });
  const [newFile, setNewFile] = useState({ title: '', url: '', file_type: 'pdf' });

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      const session = await checkAdminSession();
      if (!session) {
        router.push('/admin/login');
        return;
      }
      
      const [sub, lect] = await Promise.all([
        getSubjectById(subjectId),
        getLectureById(lectureId)
      ]);
      
      if (!sub || !lect) {
        router.push(`/admin/subjects/${subjectId}`);
        return;
      }
      
      setSubject(sub);
      setLecture(lect);
      
      await loadData();
      setIsLoading(false);
    };
    init();
  }, [subjectId, lectureId, router]);

  const loadData = async () => {
    const [exms, vids, fls] = await Promise.all([
      getExamsByLectureId(lectureId),
      getVideosByLectureId(lectureId),
      getFilesByLectureId(lectureId)
    ]);
    
    setExams(exms || []);
    setVideos(vids || []);
    setFiles(fls || []);
  };

  // Handlers for Exam
  const handleCreateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExam.title || !newExam.subject_name) return;
    const created = await createExamForSubject(
      newExam.title, 
      newExam.subject_name,
      subjectId,
      lectureId
    );
    setNewExam({ title: '', subject_name: '' });
    if (created && created.id) {
      router.push(`/admin/exams/${created.id}`);
    } else {
      await loadData();
    }
  };
  
  const handleDeleteExam = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الامتحان؟')) {
      await deleteExam(id);
      await loadData();
    }
  };

  // Handlers for Video
  const handleCreateVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVideo.title || !newVideo.url) return;
    await createVideo(
      subjectId,
      lectureId,
      newVideo.title,
      newVideo.url,
      newVideo.order_num
    );
    setNewVideo({ title: '', url: '', order_num: videos.length + 2 });
    await loadData();
  };
  
  const handleDeleteVideo = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الفيديو؟')) {
      await deleteVideo(id);
      await loadData();
    }
  };

  // Handlers for File
  const handleCreateFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFile.title || !newFile.url) return;
    await createFile(
      subjectId,
      lectureId,
      newFile.title,
      newFile.url,
      newFile.file_type
    );
    setNewFile({ title: '', url: '', file_type: 'pdf' });
    await loadData();
  };
  
  const handleDeleteFile = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الملف؟')) {
      await deleteFile(id);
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
            <h1 className="text-2xl font-bold text-emerald-400 mb-2">
              إدارة محتوى: {lecture?.title}
            </h1>
            <p className="text-slate-400 text-sm">
              المادة: {subject?.name} • يمكنك إضافة الفيديوهات والمذكرات والامتحانات الخاصة بهذه المحاضرة
            </p>
          </div>
          <Link href={`/admin/subjects/${subjectId}`} className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors">
            <ArrowRight size={20} />
            <span>العودة لـ {subject?.name}</span>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800">
          {[
            { id: 'exams', label: 'الامتحانات', icon: GraduationCap },
            { id: 'videos', label: 'الفيديوهات الشارحة', icon: Video },
            { id: 'files', label: 'ملفات المحاضرة', icon: FileText }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab.id 
                  ? 'bg-emerald-600 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          
          {/* EXAMS TAB */}
          {activeTab === 'exams' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">إدارة امتحانات المحاضرة</h2>
              
              <form onSubmit={handleCreateExam} className="flex flex-col md:flex-row gap-4 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                <input 
                  type="text" 
                  placeholder="عنوان الامتحان" 
                  value={newExam.title}
                  onChange={e => setNewExam({...newExam, title: e.target.value})}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  required
                />
                <input 
                  type="text" 
                  placeholder="اسم المادة (للامتحان)" 
                  value={newExam.subject_name}
                  onChange={e => setNewExam({...newExam, subject_name: e.target.value})}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  required
                />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
                  <Plus size={20} />
                  <span>إضافة</span>
                </button>
              </form>

              <div className="space-y-3">
                {exams.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">لا توجد امتحانات حالياً لهذه المحاضرة</p>
                ) : (
                  exams.map((item) => (
                    <div key={item.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-sm text-slate-400">{item.subject}</p>
                      </div>
                      <div className="flex gap-2">
                        <Link 
                          href={`/admin/exams/${item.id}`}
                          className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10 p-2 rounded-lg transition-colors flex items-center gap-1"
                        >
                          <ExternalLink size={20} />
                          <span className="text-sm">إدارة الأسئلة</span>
                        </Link>
                        <button 
                          onClick={() => handleDeleteExam(item.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded-lg transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* VIDEOS TAB */}
          {activeTab === 'videos' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">إدارة الفيديوهات الشارحة للمحاضرة</h2>
              
              <form onSubmit={handleCreateVideo} className="flex flex-col gap-4 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text" 
                    placeholder="عنوان الفيديو" 
                    value={newVideo.title}
                    onChange={e => setNewVideo({...newVideo, title: e.target.value})}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                    required
                  />
                  <input 
                    type="url" 
                    placeholder="رابط يوتيوب" 
                    value={newVideo.url}
                    onChange={e => setNewVideo({...newVideo, url: e.target.value})}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-left"
                    dir="ltr"
                    required
                  />
                </div>
                <div className="flex justify-end gap-4">
                  <input 
                    type="number" 
                    placeholder="الترتيب" 
                    value={newVideo.order_num}
                    onChange={e => setNewVideo({...newVideo, order_num: parseInt(e.target.value) || 1})}
                    className="w-full md:w-32 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  />
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
                    <Plus size={20} />
                    <span>إضافة فيديو</span>
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {videos.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">لا توجد فيديوهات حالياً لهذه المحاضرة</p>
                ) : (
                  videos.map((item) => (
                    <div key={item.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-sm text-slate-400">الترتيب: {item.order_num}</p>
                      </div>
                      <button 
                        onClick={() => handleDeleteVideo(item.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* FILES TAB */}
          {activeTab === 'files' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">إدارة ملفات المحاضرة</h2>
              
              <form onSubmit={handleCreateFile} className="flex flex-col gap-4 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text" 
                    placeholder="عنوان الملف أو المذكرة" 
                    value={newFile.title}
                    onChange={e => setNewFile({...newFile, title: e.target.value})}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                    required
                  />
                  <input 
                    type="url" 
                    placeholder="رابط الملف (Google Drive)" 
                    value={newFile.url}
                    onChange={e => setNewFile({...newFile, url: e.target.value})}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-left"
                    dir="ltr"
                    required
                  />
                </div>
                <div className="flex justify-end gap-4">
                  <select
                    value={newFile.file_type}
                    onChange={e => setNewFile({...newFile, file_type: e.target.value})}
                    className="w-full md:w-48 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  >
                    <option value="pdf">PDF</option>
                    <option value="doc">Word</option>
                    <option value="ppt">PowerPoint</option>
                    <option value="other">أخرى</option>
                  </select>
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
                    <Plus size={20} />
                    <span>إضافة ملف</span>
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {files.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">لا توجد ملفات حالياً لهذه المحاضرة</p>
                ) : (
                  files.map((item) => (
                    <div key={item.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-sm text-slate-400">النوع: {item.file_type.toUpperCase()}</p>
                      </div>
                      <button 
                        onClick={() => handleDeleteFile(item.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
