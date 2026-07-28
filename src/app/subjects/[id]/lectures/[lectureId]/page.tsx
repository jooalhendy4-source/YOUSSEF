import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { 
  getSubjectById, 
  getLectureById, 
  getVideosByLectureId, 
  getFilesByLectureId, 
  getExamsByLectureId,
  getCurrentUser
} from '@/app/actions';
import { 
  ChevronRight, 
  Play, 
  FileText, 
  File, 
  Download, 
  ExternalLink,
  ClipboardList,
  Clock,
  ArrowRight
} from 'lucide-react';

interface PageProps {
  params: Promise<{
    id: string;
    lectureId: string;
  }>;
}

function getYouTubeId(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

function getFileIcon(url: string) {
  const extension = url.split('.').pop()?.toLowerCase();
  if (extension === 'pdf') {
    return <FileText className="w-8 h-8 text-red-500" />;
  }
  return <File className="w-8 h-8 text-blue-500" />;
}

function getFileType(url: string) {
  return url.split('.').pop()?.toUpperCase() || 'FILE';
}

export default async function LecturePage({ params }: PageProps) {
  const { id, lectureId } = await params;
  
  const user = await getCurrentUser();
  if (!user) {
    redirect("/exams");
  }

  const [subject, lecture, videos, files, exams] = await Promise.all([
    getSubjectById(id),
    getLectureById(lectureId),
    getVideosByLectureId(lectureId),
    getFilesByLectureId(lectureId),
    getExamsByLectureId(lectureId),
  ]);

  if (!subject || !lecture) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-200 rtl" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm font-medium text-slate-400 mb-8 overflow-x-auto whitespace-nowrap pb-2">
          <Link href="/" className="hover:text-emerald-400 transition-colors">
            الرئيسية
          </Link>
          <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0 rotate-180" />
          <Link href={`/subjects/${id}`} className="hover:text-emerald-400 transition-colors">
            {subject.name}
          </Link>
          <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0 rotate-180" />
          <span className="text-emerald-400 truncate">{lecture.title}</span>
        </nav>

        {/* Header */}
        <div className="bg-slate-800/50 rounded-2xl p-6 sm:p-10 border border-slate-700/50 shadow-xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          
          <div className="relative z-10">
            <Link 
              href={`/subjects/${id}`}
              className="inline-flex items-center text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors mb-6 group"
            >
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              العودة إلى المادة
            </Link>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
              {lecture.title}
            </h1>
            {lecture.description && (
              <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
                {lecture.description}
              </p>
            )}
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-16">
          
          {/* Videos Section */}
          {videos && videos.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                  <Play className="w-6 h-6 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">الفيديوهات المرئية</h2>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {videos.map((video) => {
                  const ytId = getYouTubeId(video.youtube_url);
                  return (
                    <div key={video.id} className="bg-slate-800/40 rounded-2xl border border-slate-700/50 overflow-hidden shadow-lg group hover:border-emerald-500/30 transition-all duration-300">
                      {ytId ? (
                        <div className="aspect-video w-full relative">
                          <iframe
                            src={`https://www.youtube.com/embed/${ytId}`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute top-0 left-0 w-full h-full border-0"
                          ></iframe>
                        </div>
                      ) : (
                        <div className="aspect-video w-full bg-slate-800 flex items-center justify-center relative">
                          <Play className="w-12 h-12 text-slate-500" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <a href={video.youtube_url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-medium transition-colors">
                              فتح الرابط الخارجي
                            </a>
                          </div>
                        </div>
                      )}
                      <div className="p-5">
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                          {video.title}
                        </h3>
                        {video.description && (
                          <p className="text-slate-400 text-sm line-clamp-2">
                            {video.description}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Files Section */}
          {files && files.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">الملفات والمذكرات</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {files.map((file) => (
                  <div key={file.id} className="bg-slate-800/40 rounded-2xl border border-slate-700/50 p-6 shadow-lg hover:border-blue-500/30 hover:bg-slate-800/60 transition-all duration-300 flex flex-col h-full group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-slate-700/50 rounded-xl">
                        {getFileIcon(file.drive_url)}
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 bg-slate-700 text-slate-300 rounded-md">
                        {getFileType(file.drive_url)}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {file.title}
                    </h3>
                    
                    <div className="mt-auto pt-6 flex gap-3">
                      <a 
                        href={file.drive_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 py-2.5 rounded-xl font-medium transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        عرض
                      </a>
                      <a 
                        href={file.drive_url} 
                        download
                        className="flex-1 flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white py-2.5 rounded-xl font-medium transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        تحميل
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exams Section */}
          {exams && exams.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <ClipboardList className="w-6 h-6 text-purple-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">الامتحانات والتدريبات</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {exams.map((exam) => (
                  <Link href={`/exams/${exam.id}`} key={exam.id} className="block group">
                    <div className="bg-slate-800/40 rounded-2xl border border-slate-700/50 p-6 shadow-lg hover:border-purple-500/40 hover:bg-slate-800/80 transition-all duration-300 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-colors"></div>
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                            {exam.title}
                          </h3>
                          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-purple-400 rotate-180" />
                          </div>
                        </div>
                        
                        {exam.description && (
                          <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                            {exam.description}
                          </p>
                        )}
                        
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          {exam.duration && (
                            <div className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-lg">
                              <Clock className="w-4 h-4 text-purple-400" />
                              <span>{exam.duration} دقيقة</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-lg">
                            <ClipboardList className="w-4 h-4 text-purple-400" />
                            <span>اختبار إلكتروني</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Empty State */}
          {(!videos || videos.length === 0) && (!files || files.length === 0) && (!exams || exams.length === 0) && (
            <div className="text-center py-20 bg-slate-800/30 rounded-2xl border border-slate-700/50">
              <Clock className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-slate-300 mb-2">لا يوجد محتوى حالياً</h3>
              <p className="text-slate-500">سيتم إضافة محتوى لهذه المحاضرة قريباً</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
