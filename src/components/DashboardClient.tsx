"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  BookOpen, 
  Video, 
  FileText, 
  Trophy, 
  Search, 
  User, 
  LogOut, 
  GraduationCap, 
  ArrowLeft, 
  ArrowRight,
  FolderOpen,
  Sparkles,
  LayoutDashboard,
  ShieldCheck
} from "lucide-react";

interface DashboardClientProps {
  subjects: any[];
  user: { id: string; name: string } | null;
  stats: {
    subjectsCount: number;
    examsCount: number;
    usersCount: number;
    resultsCount: number;
  };
  logoutAction: () => Promise<void>;
  lang: string;
}

export default function DashboardClient({ subjects, user, stats, logoutAction, lang }: DashboardClientProps) {
  const isAr = lang === "ar";
  const [searchTerm, setSearchTerm] = useState("");

  const colorMap: Record<string, { bg: string; border: string; text: string; glow: string; hoverBorder: string }> = {
    emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/10", text: "text-emerald-400", glow: "shadow-emerald-500/5", hoverBorder: "hover:border-emerald-500/30" },
    blue:    { bg: "bg-blue-500/10",    border: "border-blue-500/10",    text: "text-blue-400",    glow: "shadow-blue-500/5", hoverBorder: "hover:border-blue-500/30" },
    purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/10",  text: "text-purple-400",  glow: "shadow-purple-500/5", hoverBorder: "hover:border-purple-500/30" },
    amber:   { bg: "bg-amber-500/10",   border: "border-amber-500/10",   text: "text-amber-400",   glow: "shadow-amber-500/5", hoverBorder: "hover:border-amber-500/30" },
    rose:    { bg: "bg-rose-500/10",    border: "border-rose-500/10",    text: "text-rose-400",    glow: "shadow-rose-500/5", hoverBorder: "hover:border-rose-500/30" },
    sky:     { bg: "bg-sky-500/10",     border: "border-sky-500/10",     text: "text-sky-400",     glow: "shadow-sky-500/5", hoverBorder: "hover:border-sky-500/30" },
    teal:    { bg: "bg-teal-500/10",    border: "border-teal-500/10",    text: "text-teal-400",    glow: "shadow-teal-500/5", hoverBorder: "hover:border-teal-500/30" },
  };

  const filteredSubjects = subjects.filter(subject => 
    subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (subject.description && subject.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 overflow-x-hidden flex flex-col justify-between relative" dir={isAr ? "rtl" : "ltr"}>
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-25%] right-[-10%] w-[70%] h-[70%] rounded-full bg-emerald-500/[0.03] blur-[150px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[65%] h-[65%] rounded-full bg-teal-500/[0.03] blur-[150px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-4 border-b border-white/5 backdrop-blur-xl bg-[#030712]/75">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-10 h-10 shrink-0">
            <Image src="/logo.jpg" alt="Mini Doctors" fill className="object-contain rounded-xl" sizes="40px" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-white text-lg tracking-tight leading-none">Mini Doctors</span>
            <span className="text-[10px] text-emerald-400 font-bold mt-0.5">{isAr ? "المنصة التعليمية" : "Educational Platform"}</span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/exams" className="text-slate-400 hover:text-white font-bold text-sm transition-colors hidden sm:block">
            {isAr ? "بنك الامتحانات" : "Exams Bank"}
          </Link>
          <Link href="/admin" className="text-slate-500 hover:text-slate-300 font-bold text-xs transition-colors border border-white/5 px-3 py-1.5 rounded-xl bg-slate-900/50">
            {isAr ? "لوحة الإدارة" : "Admin Panel"}
          </Link>
        </div>
      </nav>

      {/* Dashboard container */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left/Right Column: Profile and Stats */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Welcome Card */}
          <div className="bg-[#0f172a]/60 backdrop-blur-md border border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/[0.05] rounded-full blur-2xl"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-4 text-emerald-400">
                <User size={32} />
              </div>
              
              {user ? (
                <>
                  <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Sparkles size={12} className="animate-pulse" />
                    {isAr ? "طالب مسجل" : "Registered Student"}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-4 line-clamp-1">{user.name}</h3>
                  <button 
                    onClick={() => logoutAction()}
                    className="w-full py-2.5 px-4 bg-slate-800 hover:bg-red-950/20 hover:text-red-400 border border-white/5 hover:border-red-500/20 text-slate-400 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <LogOut size={14} />
                    {isAr ? "تسجيل الخروج" : "Logout"}
                  </button>
                </>
              ) : (
                <>
                  <span className="text-xs text-slate-400 font-bold mb-1">{isAr ? "زائر جديد" : "New Visitor"}</span>
                  <h3 className="text-lg font-bold text-white mb-3">{isAr ? "انضم لأوائل صيدلة" : "Join Pharmacy Top"}</h3>
                  <p className="text-xs text-slate-400 mb-4">{isAr ? "سجل اسمك الحقيقي لتتمكن من حفظ نتائجك والمنافسة في لوحة الأوائل." : "Register to save your results and rank on the leaderboard."}</p>
                  <Link 
                    href="/exams"
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-xs font-bold transition-all text-center shadow-lg shadow-emerald-600/20"
                  >
                    {isAr ? "تسجيل حساب سريع" : "Quick Registration"}
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Quick Platform Metrics */}
          <div className="bg-[#0f172a]/60 backdrop-blur-md border border-white/5 rounded-3xl p-6 shadow-xl space-y-4">
            <h4 className="font-bold text-sm text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2">
              <LayoutDashboard size={16} className="text-emerald-400" />
              {isAr ? "إحصائيات المنصة" : "Platform Stats"}
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5">
                <span className="text-slate-500 text-[10px] font-bold block mb-1">{isAr ? "المواد" : "Subjects"}</span>
                <span className="text-xl font-black text-white">{stats.subjectsCount}</span>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5">
                <span className="text-slate-500 text-[10px] font-bold block mb-1">{isAr ? "الامتحانات" : "Exams"}</span>
                <span className="text-xl font-black text-white">{stats.examsCount}</span>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5">
                <span className="text-slate-500 text-[10px] font-bold block mb-1">{isAr ? "الطلاب" : "Students"}</span>
                <span className="text-xl font-black text-white">{stats.usersCount}</span>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5">
                <span className="text-slate-500 text-[10px] font-bold block mb-1">{isAr ? "الامتحانات المحلولة" : "Solved"}</span>
                <span className="text-xl font-black text-white">{stats.resultsCount}</span>
              </div>
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 text-xs text-slate-400 space-y-2 leading-relaxed">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
              <ShieldCheck size={14} />
              {isAr ? "منصة تعليمية مجانية" : "Free Education"}
            </div>
            <p>{isAr ? "المحتوى مصمم خصيصاً لطلاب كليات الصيدلة. فيديوهات الشرح والملفات تفتح مباشرة." : "Content custom-tailored for Pharmacy students. Video lessons & pdf links load instantly."}</p>
          </div>

        </div>

        {/* Center/Right Column: Main Subjects Explorer */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Welcome Banner */}
          <div className="bg-gradient-to-br from-emerald-600/20 to-teal-600/5 border border-emerald-500/10 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-lg shadow-emerald-950/20">
            <div className="absolute top-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl -ml-24 -mt-24"></div>
            
            <div className="relative z-10 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {isAr ? "منصتك التعليمية الشاملة 🎓" : "Your All-in-One Learning Hub 🎓"}
              </h2>
              <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                {isAr 
                  ? "تصفح المواد الدراسية، شاهد فيديوهات الشرح المدمجة، حمّل الملفات والمراجع، واختبر معلوماتك ببنك الامتحانات التفاعلي."
                  : "Browse medical subjects, watch embedded lectures, download learning files, and practice interactive exams instantly."}
              </p>
              
              <div className="pt-2 flex flex-wrap gap-3">
                <Link 
                  href="/exams"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition-all shadow-md shadow-emerald-600/10"
                >
                  <GraduationCap size={16} />
                  {isAr ? "دخول بنك الامتحانات" : "Exams Bank"}
                  {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                </Link>
              </div>
            </div>
          </div>

          {/* Subjects Directory Header & Search */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <FolderOpen className="text-emerald-400" size={22} />
                {isAr ? "المواد والمحاضرات" : "Subjects & Courses"}
              </h3>

              {/* Search Bar */}
              <div className="relative w-full sm:w-72">
                <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-3.5 text-slate-500" />
                <input 
                  type="text"
                  placeholder={isAr ? "ابحث عن مادة..." : "Search subject..."}
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0f172a] border border-white/5 rounded-xl ps-10 pe-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/20"
                />
              </div>
            </div>

            {/* Subjects Grid */}
            {filteredSubjects.length === 0 ? (
              <div className="text-center py-16 bg-[#0f172a]/20 border border-white/5 border-dashed rounded-3xl text-slate-500">
                <FolderOpen size={40} className="mx-auto mb-3 opacity-30" />
                <p className="font-bold text-sm">{isAr ? "لا توجد مواد مطابقة للبحث" : "No matching subjects"}</p>
                <p className="text-xs">{isAr ? "جرب كلمة بحث أخرى" : "Try searching something else"}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredSubjects.map((subject, i) => {
                  const colors = colorMap[subject.color] || colorMap.emerald;
                  return (
                    <Link
                      key={subject.id}
                      href={`/subjects/${subject.id}`}
                      className={`group bg-[#0f172a]/40 border ${colors.border} ${colors.hoverBorder} rounded-3xl p-6 transition-all duration-300 shadow-md ${colors.glow} hover:-translate-y-1`}
                    >
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <span className="text-4xl filter drop-shadow-md">{subject.icon || "📚"}</span>
                        <div className={`${colors.bg} ${colors.text} text-[10px] font-bold px-3 py-1 rounded-full uppercase`}>
                          {isAr ? "ادخل" : "View"}
                        </div>
                      </div>

                      <h4 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors leading-tight">
                        {subject.name}
                      </h4>

                      {subject.description && (
                        <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-4">
                          {subject.description}
                        </p>
                      )}

                      <div className="mt-auto pt-2 border-t border-white/[0.02] flex items-center justify-between text-[11px] text-slate-500 group-hover:text-emerald-400 transition-colors">
                        <span className="font-bold">{isAr ? "تصفح المحاضرات والملفات" : "View files & lectures"}</span>
                        <div className="flex items-center gap-1">
                          {isAr ? <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> : <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Footer line */}
      <footer className="w-full py-6 mt-12 border-t border-white/5 bg-[#030712]/50 text-center text-xs text-slate-600 relative z-20">
        <p>© 2026 Mini Doctors. {isAr ? "جميع الحقوق محفوظة لطلاب الصيدلة." : "All rights reserved for Pharmacy students."}</p>
      </footer>
    </div>
  );
}
