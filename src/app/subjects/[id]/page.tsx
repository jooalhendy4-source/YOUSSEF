import {
  getSubjectById,
  getLecturesBySubjectId,
  getCurrentUser
} from '@/app/actions';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { 
  BookOpen, 
  ArrowRight, 
  Folder,
  ChevronLeft
} from 'lucide-react';

export const revalidate = 0;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function SubjectPage({ params }: PageProps) {
  const { id } = await params;

  const user = await getCurrentUser();
  if (!user) {
    redirect("/exams");
  }

  const subject = await getSubjectById(id);
  
  if (!subject) {
    notFound();
  }

  const lectures = await getLecturesBySubjectId(id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-550 font-sans pb-16" dir="rtl">
      {/* Header Section */}
      <div className="bg-slate-900 border-b border-slate-800 pb-8 pt-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Link 
            href="/" 
            className="inline-flex items-center text-slate-400 hover:text-emerald-400 transition-colors mb-6 text-sm font-medium"
          >
            <ArrowRight className="w-4 h-4 ml-2" />
            العودة للرئيسية
          </Link>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500 text-3xl">
              {subject.icon || "📚"}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{subject.name}</h1>
              {subject.description && (
                <p className="text-slate-400 max-w-2xl text-sm md:text-base leading-relaxed">
                  {subject.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-emerald-500/20 rounded-lg">
            <BookOpen className="w-6 h-6 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">المحاضرات والدروس المتاحة</h2>
        </div>

        {lectures.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 border border-slate-800 border-dashed rounded-3xl text-slate-500">
            <Folder size={48} className="mx-auto mb-4 opacity-30" />
            <p className="font-bold text-lg">لا توجد محاضرات مضافة بعد في هذه المادة</p>
            <p className="text-sm text-slate-600">سيتم إضافة المحتوى قريباً من قبل الإدارة.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lectures.map((lecture: any) => (
              <Link 
                key={lecture.id} 
                href={`/subjects/${id}/lectures/${lecture.id}`}
                className="group bg-slate-900 border border-slate-800 hover:border-emerald-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5 flex items-center justify-between"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 flex-shrink-0">
                    <Folder className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-lg text-slate-200 group-hover:text-white transition-colors truncate">
                      {lecture.title}
                    </h3>
                    <p className="text-slate-500 text-xs mt-1">
                      محاضرة رقم {lecture.order_num || 1}
                    </p>
                  </div>
                </div>
                
                <div className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-emerald-500/20 text-slate-400 group-hover:text-emerald-400 flex items-center justify-center transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
