import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { getT, Language } from "@/lib/i18n";
import { getSubjects, getCurrentUser, logoutUser } from "@/app/actions";
import { ArrowLeft, ArrowRight, FlaskConical, Trophy, Users, Microscope, FolderOpen, LogOut, User } from "lucide-react";

export const revalidate = 0;

export default async function Home() {
  const cookieStore = await cookies();
  const lang = (cookieStore.get("lang")?.value as Language) || "ar";
  const t = getT(lang);
  const isAr = lang === "ar";

  const [subjects, user] = await Promise.all([
    getSubjects(),
    getCurrentUser()
  ]);

  const colorMap: Record<string, string> = {
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    blue:    "bg-blue-500/10    text-blue-400    border-blue-500/20",
    purple:  "bg-purple-500/10  text-purple-400  border-purple-500/20",
    amber:   "bg-amber-500/10   text-amber-400   border-amber-500/20",
    rose:    "bg-rose-500/10    text-rose-400    border-rose-500/20",
    sky:     "bg-sky-500/10     text-sky-400     border-sky-500/20",
    teal:    "bg-teal-500/10    text-teal-400    border-teal-500/20",
  };

  const features = [
    {
      icon: FlaskConical,
      title: isAr ? "امتحانات تفاعلية" : "Interactive Exams",
      desc:  isAr ? "أسئلة MCQ وصح/غلط تقيّم مستواك فعلاً" : "MCQ & True/False to truly test you",
      color: "emerald",
    },
    {
      icon: Trophy,
      title: isAr ? "لوحة الأوائل"   : "Leaderboard",
      desc:  isAr ? "شوف مكانك بين زمايلك بعد كل امتحان"   : "See your rank after every exam",
      color: "amber",
    },
    {
      icon: Users,
      title: isAr ? "مجتمع الصيادلة" : "Pharma Community",
      desc:  isAr ? "منصة مخصوصة لطلاب كليات الصيدلة"       : "Built exclusively for pharmacy students",
      color: "sky",
    },
    {
      icon: Microscope,
      title: isAr ? "نتايج فورية"    : "Instant Results",
      desc:  isAr ? "اعرف نتيجتك وشرح الإجابات في ثانية"   : "Scores & explanations instantly",
      color: "purple",
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#030712] text-slate-200 overflow-x-hidden flex flex-col justify-between"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* ── Fixed background glow ── */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-500/5 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-teal-500/5  blur-[140px]" />
      </div>

      {/* ── Nav ── */}
      <nav className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-4 border-b border-white/5 backdrop-blur-xl bg-[#030712]/75">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.jpg" alt="Mini Doctors" className="w-9 h-9 object-contain rounded-lg" />
          <span className="font-black text-white text-lg tracking-tight">Mini Doctors</span>
        </Link>
        
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3.5 py-1.5 rounded-full font-bold text-xs">
                <User size={14} />
                <span>{user.name}</span>
              </div>
              <form action={logoutUser}>
                <button type="submit" className="flex items-center gap-1.5 bg-[#0f172a] hover:bg-red-900/30 border border-white/5 hover:border-red-500/30 text-slate-400 hover:text-red-400 px-3 py-1.5 rounded-full font-bold text-xs transition-all">
                  <LogOut size={14} />
                  <span>{isAr ? "خروج" : "Logout"}</span>
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/exams"
              className="text-slate-400 hover:text-white font-bold text-sm transition-colors"
            >
              {isAr ? "دخول الطلاب" : "Login"}
            </Link>
          )}
          
          <Link
            href="/admin"
            className="text-slate-600 hover:text-slate-400 font-bold text-xs px-3 py-2 transition-colors border border-white/5 rounded-full"
          >
            {t("adminPortal")}
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative z-10 flex flex-col items-center text-center px-6 pt-12 sm:pt-20 pb-12 max-w-4xl mx-auto w-full">

        {/* Logo Container */}
        <div className="relative mb-6 animate-float">
          <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-3xl scale-125" />
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto rounded-full overflow-hidden border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.3)]">
            <img
              src="/logo.jpg"
              alt="Mini Doctors"
              className="w-full h-full object-cover scale-105"
            />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-xs sm:text-sm font-bold mb-6 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {user 
            ? (isAr ? `أهلاً بك يا دكتور ${user.name} 👋` : `Welcome Dr. ${user.name} 👋`)
            : (isAr ? "أهلاً بك في المنصة التعليمية" : "Welcome to the Educational Platform")
          }
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-6xl md:text-7xl font-black mb-4 tracking-tight leading-tight animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="animate-shimmer">Mini</span>{" "}
          <span className="text-white">Doctors</span>
        </h1>

        <p
          className="text-base sm:text-lg text-slate-400 max-w-xl mb-8 leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          {isAr
            ? "منصتك الشاملة لمواد الصيدلة — محاضرات، فيديوهات، ملفات، وامتحانات في مكان واحد!"
            : "Your complete pharmacy platform — lectures, videos, files, and exams in one place!"}
        </p>

        {/* CTA - Centered perfectly */}
        <div
          className="flex justify-center items-center w-full animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          {user ? (
            <Link
              href="#subjects"
              className="group inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base sm:text-lg py-4 px-10 rounded-2xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] hover:scale-105"
            >
              <FolderOpen size={20} className="group-hover:scale-110 transition-transform" />
              {isAr ? "تصفح المواد والامتحانات" : "Browse Subjects & Exams"}
              {isAr
                ? <ArrowLeft  size={18} className="group-hover:-translate-x-1 transition-transform" />
                : <ArrowRight size={18} className="group-hover:translate-x-1  transition-transform" />}
            </Link>
          ) : (
            <Link
              href="/exams"
              className="group inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base sm:text-lg py-4 px-10 rounded-2xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] hover:scale-105"
            >
              <FlaskConical size={20} className="group-hover:rotate-12 transition-transform" />
              {isAr ? "خش سجل وابدأ دلوقتي" : "Go Register & Start Now"}
              {isAr
                ? <ArrowLeft  size={18} className="group-hover:-translate-x-1 transition-transform" />
                : <ArrowRight size={18} className="group-hover:translate-x-1  transition-transform" />}
            </Link>
          )}
        </div>
      </section>

      {/* ── Subjects Section ── */}
      {user && subjects.length > 0 && (
        <section id="subjects" className="relative z-10 px-6 sm:px-10 pb-16 max-w-6xl mx-auto w-full scroll-mt-20">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2.5">
            <FolderOpen className="text-emerald-400" size={24} />
            {isAr ? "المواد الدراسية المتاحة" : "Available Subjects"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject: any, i: number) => {
              const colorClass = colorMap[subject.color] || colorMap.emerald;
              const colorParts = colorClass.split(" ");
              const bgClass = colorParts[0];
              const textClass = colorParts[1];
              const borderClass = colorParts[2];
              
              return (
                <Link
                  key={subject.id}
                  href={`/subjects/${subject.id}`}
                  className="group bg-[#0f172a]/70 border border-white/5 hover:border-emerald-500/20 rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg"
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl ${bgClass} ${textClass} border ${borderClass} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-2xl`}>
                      {subject.icon || "📚"}
                    </div>
                    <h3 className="font-black text-white text-xl mb-2 group-hover:text-emerald-400 transition-colors leading-tight">
                      {subject.name}
                    </h3>
                    {subject.description && (
                      <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                        {subject.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-white/[0.03] flex items-center justify-between text-xs text-slate-500 group-hover:text-emerald-400 transition-colors">
                    <span className="font-bold">{isAr ? "تصفح المحاضرات والملفات" : "View Lectures & Files"}</span>
                    {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Features ── */}
      <section className="relative z-10 px-6 sm:px-10 pb-16 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((f, i) => {
            const colorClass = colorMap[f.color] || colorMap.emerald;
            const colorParts = colorClass.split(" ");
            const bgClass = colorParts[0];
            const textClass = colorParts[1];
            
            return (
              <div
                key={i}
                className="group bg-[#0f172a]/70 border border-white/5 hover:border-emerald-500/15 rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${0.08 * i + 0.4}s` }}
              >
                <div className={`w-11 h-11 rounded-xl ${bgClass} ${textClass} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-black text-white text-base mb-1.5">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent pointer-events-none" />
    </div>
  );
}
