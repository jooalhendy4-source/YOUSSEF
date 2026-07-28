"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { getExams, createExam, deleteExam, adminLogout, getUsers, getSubjects, createSubject, deleteSubject } from "@/app/actions";
import { Plus, Trash2, Edit, LogOut, Search, BookOpen, Users, X, FlaskConical, Clock, FolderOpen, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function AdminDashboard() {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const [exams, setExams] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"subjects" | "exams" | "users">("subjects");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"exam" | "subject">("subject");
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newIcon, setNewIcon] = useState("📚");
  const [newColor, setNewColor] = useState("emerald");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    const [e, u, s] = await Promise.all([getExams(), getUsers(), getSubjects()]);
    setExams(e);
    setUsers(u);
    setSubjects(s);
  };

  useEffect(() => { fetchData(); }, []);

  const handleCreateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSubject) return;
    await createExam(newTitle, newSubject);
    setNewTitle(""); setNewSubject(""); setIsModalOpen(false);
    fetchData();
  };

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    await createSubject(newTitle, newDesc, newIcon, newColor);
    setNewTitle(""); setNewDesc(""); setNewIcon("📚"); setNewColor("emerald"); setIsModalOpen(false);
    fetchData();
  };

  const handleDeleteExam = async (id: string) => {
    if (confirm(isAr ? "هل أنت متأكد من حذف هذا الامتحان؟" : "Delete this exam?")) {
      await deleteExam(id);
      fetchData();
    }
  };

  const handleDeleteSubject = async (id: string) => {
    if (confirm(isAr ? "هل أنت متأكد؟ سيتم حذف المادة وكل محتواها (محاضرات، فيديوهات، ملفات، امتحانات)" : "Delete this subject and ALL its content?")) {
      await deleteSubject(id);
      fetchData();
    }
  };

  const icons = ["📚", "💊", "🧬", "🔬", "🧪", "🩺", "💉", "🧫", "🫁", "🦴", "🧠", "❤️", "📖", "📝"];
  const colors = [
    { name: "emerald", label: "أخضر", class: "bg-emerald-500" },
    { name: "blue", label: "أزرق", class: "bg-blue-500" },
    { name: "purple", label: "بنفسجي", class: "bg-purple-500" },
    { name: "amber", label: "ذهبي", class: "bg-amber-500" },
    { name: "rose", label: "وردي", class: "bg-rose-500" },
    { name: "sky", label: "سماوي", class: "bg-sky-500" },
    { name: "teal", label: "تركواز", class: "bg-teal-500" },
  ];

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-[#030712] text-slate-200 font-sans relative overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[55%] h-[55%] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[55%] h-[55%] rounded-full bg-teal-500/5 blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-30 bg-[#030712]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/logo.jpg" alt="Mini Doctors" className="w-9 h-9 object-contain rounded-lg" />
            <div className="min-w-0">
              <p className="font-black text-white text-base leading-tight truncate">{isAr ? "لوحة تحكم الأدمن" : "Admin Dashboard"}</p>
              <p className="text-emerald-400 text-xs font-bold hidden sm:block">Mini Doctors</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex bg-[#0f172a] border border-white/5 p-1 rounded-full overflow-x-auto">
            <button onClick={() => setActiveTab("subjects")} className={`px-3 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 whitespace-nowrap ${activeTab === "subjects" ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-white"}`}>
              <FolderOpen size={14} />
              {isAr ? "المواد" : "Subjects"}
            </button>
            <button onClick={() => setActiveTab("exams")} className={`px-3 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${activeTab === "exams" ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-white"}`}>
              {isAr ? "الامتحانات" : "Exams"}
            </button>
            <button onClick={() => setActiveTab("users")} className={`px-3 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 whitespace-nowrap ${activeTab === "users" ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-white"}`}>
              <Users size={14} />
              {isAr ? "الطلاب" : "Users"}
              {users.length > 0 && <span className="bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-black">{users.length}</span>}
            </button>
          </div>

          <button onClick={() => adminLogout()} className="flex items-center gap-2 text-slate-400 hover:text-red-400 hover:bg-red-900/20 px-3 py-2 rounded-full font-bold text-sm transition-all shrink-0">
            <LogOut size={16} />
            <span className="hidden sm:inline">{isAr ? "خروج" : "Logout"}</span>
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 relative z-10">

        {/* ═══ SUBJECTS TAB ═══ */}
        {activeTab === "subjects" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-white flex items-center gap-3">
                <FolderOpen className="text-emerald-400" size={24} />
                {isAr ? "المواد الدراسية" : "Subjects"}
              </h2>
              <button onClick={() => { setModalType("subject"); setIsModalOpen(true); }} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-2.5 px-5 rounded-xl transition-all">
                <Plus size={18} />
                {isAr ? "إضافة مادة" : "Add Subject"}
              </button>
            </div>

            {subjects.length === 0 ? (
              <div className="text-center py-20 text-slate-500">
                <FolderOpen size={48} className="mx-auto mb-4 opacity-30" />
                <p className="font-bold">{isAr ? "لا توجد مواد بعد" : "No subjects yet"}</p>
                <p className="text-sm">{isAr ? "أضف مادة جديدة للبدء" : "Add a subject to get started"}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {subjects.map((s: any) => (
                  <div key={s.id} className="bg-[#0f172a]/70 border border-white/5 rounded-2xl p-5 hover:border-emerald-500/20 transition-all group">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-3xl">{s.icon}</span>
                      <button onClick={() => handleDeleteSubject(s.id)} className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <h3 className="font-black text-white text-lg mb-1">{s.name}</h3>
                    {s.description && <p className="text-slate-400 text-sm mb-3 line-clamp-2">{s.description}</p>}
                    <Link href={`/admin/subjects/${s.id}`} className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold text-sm transition-colors">
                      <Edit size={14} />
                      {isAr ? "إدارة المحتوى" : "Manage Content"}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ═══ EXAMS TAB ═══ */}
        {activeTab === "exams" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-white flex items-center gap-3">
                <FlaskConical className="text-emerald-400" size={24} />
                {isAr ? "كل الامتحانات" : "All Exams"}
              </h2>
              <button onClick={() => { setModalType("exam"); setIsModalOpen(true); }} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-2.5 px-5 rounded-xl transition-all">
                <Plus size={18} />
                {isAr ? "إضافة امتحان" : "Add Exam"}
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search size={18} className="absolute top-1/2 -translate-y-1/2 start-4 text-slate-500" />
              <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder={isAr ? "ابحث عن امتحان..." : "Search exams..."} className="w-full bg-[#0f172a] border border-white/5 rounded-xl ps-12 pe-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30" />
            </div>

            <div className="space-y-3">
              {exams.filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()) || e.subject.toLowerCase().includes(searchTerm.toLowerCase())).map((exam: any) => (
                <div key={exam.id} className="bg-[#0f172a]/70 border border-white/5 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-emerald-500/10 transition-all group">
                  <div className="min-w-0">
                    <h3 className="font-bold text-white text-sm truncate">{exam.title}</h3>
                    <p className="text-slate-500 text-xs">{exam.subject} • {exam.questions?.[0]?.count || 0} {isAr ? "سؤال" : "Q"}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link href={`/admin/exams/${exam.id}`} className="text-slate-400 hover:text-emerald-400 transition-colors p-2">
                      <Edit size={16} />
                    </Link>
                    <button onClick={() => handleDeleteExam(exam.id)} className="text-slate-600 hover:text-red-400 transition-colors p-2 opacity-0 group-hover:opacity-100">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ USERS TAB ═══ */}
        {activeTab === "users" && (
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-3 mb-6">
              <Users className="text-emerald-400" size={24} />
              {isAr ? "الطلاب المسجلين" : "Registered Students"}
            </h2>
            <div className="bg-[#0f172a]/70 border border-white/5 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-2 gap-4 px-5 py-3 border-b border-white/5 text-slate-500 font-bold text-xs uppercase">
                <span>{isAr ? "الاسم" : "Name"}</span>
                <span>{isAr ? "تاريخ التسجيل" : "Registered"}</span>
              </div>
              {users.map((u: any) => (
                <div key={u.id} className="grid grid-cols-2 gap-4 px-5 py-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                  <span className="font-bold text-white text-sm truncate">{u.name}</span>
                  <span className="text-slate-500 text-xs flex items-center gap-1.5"><Clock size={12} />{new Date(u.created_at).toLocaleDateString("ar-EG")}</span>
                </div>
              ))}
              {users.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  <Users size={36} className="mx-auto mb-3 opacity-30" />
                  <p className="font-bold text-sm">{isAr ? "لا يوجد طلاب مسجلين" : "No students yet"}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ═══ MODAL ═══ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setIsModalOpen(false)}>
          <div className="bg-[#0f172a] border border-white/10 rounded-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-white">
                {modalType === "subject" ? (isAr ? "إضافة مادة جديدة" : "Add New Subject") : (isAr ? "إضافة امتحان جديد" : "Add New Exam")}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>

            {modalType === "subject" ? (
              <form onSubmit={handleCreateSubject} className="space-y-4">
                <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder={isAr ? "اسم المادة *" : "Subject name *"} required className="w-full bg-[#1e293b] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30" />
                <textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder={isAr ? "وصف المادة (اختياري)" : "Description (optional)"} rows={2} className="w-full bg-[#1e293b] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30 resize-none" />
                
                {/* Icon picker */}
                <div>
                  <label className="text-slate-400 text-xs font-bold mb-2 block">{isAr ? "اختر أيقونة" : "Choose Icon"}</label>
                  <div className="flex flex-wrap gap-2">
                    {icons.map(icon => (
                      <button key={icon} type="button" onClick={() => setNewIcon(icon)} className={`text-2xl p-2 rounded-lg transition-all ${newIcon === icon ? "bg-emerald-600/30 ring-2 ring-emerald-500" : "hover:bg-white/5"}`}>{icon}</button>
                    ))}
                  </div>
                </div>

                {/* Color picker */}
                <div>
                  <label className="text-slate-400 text-xs font-bold mb-2 block">{isAr ? "اختر لون" : "Choose Color"}</label>
                  <div className="flex flex-wrap gap-2">
                    {colors.map(c => (
                      <button key={c.name} type="button" onClick={() => setNewColor(c.name)} className={`${c.class} w-8 h-8 rounded-full transition-all ${newColor === c.name ? "ring-2 ring-white ring-offset-2 ring-offset-[#0f172a]" : "opacity-60 hover:opacity-100"}`} />
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all">
                  <Plus size={18} className="inline me-2" />
                  {isAr ? "إضافة المادة" : "Add Subject"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleCreateExam} className="space-y-4">
                <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder={isAr ? "عنوان الامتحان *" : "Exam title *"} required className="w-full bg-[#1e293b] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30" />
                <input value={newSubject} onChange={e => setNewSubject(e.target.value)} placeholder={isAr ? "اسم المادة *" : "Subject *"} required className="w-full bg-[#1e293b] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30" />
                <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all">
                  <Plus size={18} className="inline me-2" />
                  {isAr ? "إضافة الامتحان" : "Add Exam"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
