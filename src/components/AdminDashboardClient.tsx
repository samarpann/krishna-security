"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Inbox,
  LogOut,
  Plus,
  Save,
  Trash2,
  Wrench,
} from "lucide-react";
import type {
  BlogPost,
  ClientItem,
  EnquiryItem,
  JobOpening,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";

type TabKey = "dates" | "blogs" | "services" | "clients" | "jobs" | "enquiries";

export function AdminDashboardClient({
  initialSettings,
  initialBlogs,
  initialServices,
  initialClients,
  initialJobs,
  initialEnquiries,
}: {
  initialSettings: SiteSettings;
  initialBlogs: BlogPost[];
  initialServices: ServiceItem[];
  initialClients: ClientItem[];
  initialJobs: JobOpening[];
  initialEnquiries: EnquiryItem[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("dates");
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [clients, setClients] = useState<ClientItem[]>(initialClients);
  const [jobs, setJobs] = useState<JobOpening[]>(initialJobs);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Blog Editor State
  const [editingBlogId, setEditingBlogId] = useState<number | null>(null);
  const [blogTitle, setBlogTitle] = useState("");
  const [blogCategory, setBlogCategory] = useState("Company Legacy");
  const [blogDate, setBlogDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [blogAuthor, setBlogAuthor] = useState("Krishna Security Editorial");
  const [blogReadTime, setBlogReadTime] = useState("4 min read");
  const [blogImage, setBlogImage] = useState("/images/guard-gate-team.jpg");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogPublished, setBlogPublished] = useState(true);

  // New Client State
  const [clientName, setClientName] = useState("");
  const [clientLocation, setClientLocation] = useState("Delhi NCR");
  const [clientSector, setClientSector] = useState("Industrial & Manufacturing");
  const [clientFeatured, setClientFeatured] = useState(false);

  // New Job State
  const [jobTitle, setJobTitle] = useState("");
  const [jobCategory, setJobCategory] = useState("Security Guard");
  const [jobLocation, setJobLocation] = useState("Shahdara & Noida");
  const [jobShift, setJobShift] = useState("8 / 12 Hour Shifts");
  const [jobSalary, setJobSalary] = useState("₹16,000 – ₹22,000 / month");
  const [jobDate, setJobDate] = useState("2026-12-28");
  const [jobDesc, setJobDesc] = useState("");

  // Service Editor State
  const [editingService, setEditingService] = useState<ServiceItem | null>(
    null
  );

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const saveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      setSettings(updated);
      flash("Dates, announcements & site settings saved!");
    } catch {
      flash("Error saving settings.");
    } finally {
      setBusy(false);
    }
  };

  const resetBlogForm = () => {
    setEditingBlogId(null);
    setBlogTitle("");
    setBlogCategory("Company Legacy");
    setBlogDate(new Date().toISOString().slice(0, 10));
    setBlogAuthor("Krishna Security Editorial");
    setBlogReadTime("4 min read");
    setBlogImage("/images/guard-gate-team.jpg");
    setBlogExcerpt("");
    setBlogContent("");
    setBlogPublished(true);
  };

  const loadBlogForEdit = (b: BlogPost) => {
    setEditingBlogId(b.id);
    setBlogTitle(b.title);
    setBlogCategory(b.category);
    setBlogDate(b.publishDate);
    setBlogAuthor(b.author);
    setBlogReadTime(b.readTime);
    setBlogImage(b.imageUrl);
    setBlogExcerpt(b.excerpt);
    setBlogContent(b.content);
    setBlogPublished(b.isPublished);
  };

  const saveBlog = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const method = editingBlogId ? "PUT" : "POST";
      const res = await fetch("/api/admin/blogs", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingBlogId ?? undefined,
          title: blogTitle,
          category: blogCategory,
          publishDate: blogDate,
          author: blogAuthor,
          readTime: blogReadTime,
          imageUrl: blogImage,
          excerpt: blogExcerpt,
          content: blogContent,
          isPublished: blogPublished,
        }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setBlogs(data.blogs);
      flash(editingBlogId ? "Blog post updated!" : "New blog post published!");
      resetBlogForm();
    } catch {
      flash("Failed to save blog post.");
    } finally {
      setBusy(false);
    }
  };

  const removeBlog = async (id: number) => {
    const res = await fetch(`/api/admin/blogs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setBlogs(data.blogs);
      flash("Blog post deleted.");
    }
  };

  const saveService = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/services", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingService),
      });
      if (res.ok) {
        const data = await res.json();
        setServices(data.services);
        setEditingService(null);
        flash("Service updated!");
      }
    } finally {
      setBusy(false);
    }
  };

  const addClient = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: clientName,
          location: clientLocation,
          sector: clientSector,
          isFeatured: clientFeatured,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setClients(data.clients);
        setClientName("");
        flash("Client added to directory!");
      }
    } finally {
      setBusy(false);
    }
  };

  const removeClient = async (id: number) => {
    const res = await fetch(`/api/admin/clients?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setClients(data.clients);
      flash("Client removed.");
    }
  };

  const addJob = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: jobTitle,
          category: jobCategory,
          location: jobLocation,
          shift: jobShift,
          salaryRange: jobSalary,
          interviewDate: jobDate,
          description: jobDesc,
          isActive: true,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setJobs(data.jobs);
        setJobTitle("");
        setJobDesc("");
        flash("Recruitment opening added!");
      }
    } finally {
      setBusy(false);
    }
  };

  const removeJob = async (id: number) => {
    const res = await fetch(`/api/admin/jobs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setJobs(data.jobs);
      flash("Job opening removed.");
    }
  };

  const updateEnquiryStatus = async (
    id: number,
    status: EnquiryItem["status"]
  ) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setEnquiries(data.enquiries);
      flash("Lead status updated.");
    }
  };

  const tabs: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
    {
      key: "dates",
      label: "Dates & Settings",
      icon: <Calendar className="w-4 h-4" />,
    },
    {
      key: "blogs",
      label: `Blogs (${blogs.length})`,
      icon: <FileText className="w-4 h-4" />,
    },
    {
      key: "services",
      label: `Services (${services.length})`,
      icon: <Wrench className="w-4 h-4" />,
    },
    {
      key: "clients",
      label: `Clients (${clients.length})`,
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      key: "jobs",
      label: `Placement Drives (${jobs.length})`,
      icon: <Briefcase className="w-4 h-4" />,
    },
    {
      key: "enquiries",
      label: `Leads Inbox (${enquiries.length})`,
      icon: <Inbox className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Bar */}
      <header className="bg-[#272932] text-white px-4 sm:px-8 h-16 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <img
            src="/images/krishna-logo.png"
            alt="Krishna Security Logo"
            className="w-10 h-10 rounded-full bg-white p-0.5 object-contain shrink-0"
          />
          <div>
            <h1 className="font-heading font-extrabold text-sm sm:text-base">
              Krishna Security CMS Admin
            </h1>
            <p className="text-[11px] text-lime-300 hidden sm:block">
              PSARA {settings.psaraSerial} &bull; Valid till{" "}
              {settings.psaraValidUntil}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold"
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-bold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <span className="text-xs text-gray-500 font-semibold">
              PSARA Valid Until
            </span>
            <strong className="block text-lg font-extrabold text-[#3f7d20] mt-0.5">
              {settings.psaraValidUntil}
            </strong>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <span className="text-xs text-gray-500 font-semibold">
              Next Drive Date
            </span>
            <strong className="block text-lg font-extrabold text-gray-900 mt-0.5">
              {settings.rallyDate}
            </strong>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <span className="text-xs text-gray-500 font-semibold">
              Blog Articles
            </span>
            <strong className="block text-lg font-extrabold text-gray-900 mt-0.5">
              {blogs.length}
            </strong>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <span className="text-xs text-gray-500 font-semibold">
              Clients Listed
            </span>
            <strong className="block text-lg font-extrabold text-gray-900 mt-0.5">
              {clients.length}
            </strong>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200 col-span-2 lg:col-span-1">
            <span className="text-xs text-gray-500 font-semibold">
              Enquiries &amp; Apps
            </span>
            <strong className="block text-lg font-extrabold text-gray-900 mt-0.5">
              {enquiries.length}
            </strong>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                tab === t.key
                  ? "bg-[#72b01d] text-white shadow-sm"
                  : "bg-white text-gray-700 border border-slate-200 hover:border-[#72b01d]"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {notice && (
          <div className="mb-5 px-4 py-3 rounded-xl bg-emerald-900 text-white text-sm font-semibold flex items-center gap-2 shadow">
            <CheckCircle2 className="w-4 h-4 text-lime-400" />
            <span>{notice}</span>
          </div>
        )}

        {/* TAB 1: Dates & Site Settings */}
        {tab === "dates" && (
          <form
            onSubmit={saveSettings}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm"
          >
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">
                Manage Dates, PSARA Licence &amp; Site Announcements
              </h2>
              <p className="text-sm text-gray-500">
                Changes save to SQLite and immediately update the homepage,
                about page, careers page, and footer.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-lime-50/60 border border-lime-200">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  PSARA Issue Date
                </label>
                <input
                  type="date"
                  value={settings.psaraIssueDate}
                  onChange={(e) =>
                    setSettings({ ...settings, psaraIssueDate: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  PSARA Valid Until Date
                </label>
                <input
                  type="date"
                  value={settings.psaraValidUntil}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      psaraValidUntil: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Next Recruitment / Rally Date
                </label>
                <input
                  type="date"
                  value={settings.rallyDate}
                  onChange={(e) =>
                    setSettings({ ...settings, rallyDate: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Founded Year
                </label>
                <input
                  type="text"
                  value={settings.foundedYear}
                  onChange={(e) =>
                    setSettings({ ...settings, foundedYear: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Copyright Years Span
                </label>
                <input
                  type="text"
                  value={settings.copyrightYears}
                  onChange={(e) =>
                    setSettings({ ...settings, copyrightYears: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  PSARA Licence Serial No.
                </label>
                <input
                  type="text"
                  value={settings.psaraSerial}
                  onChange={(e) =>
                    setSettings({ ...settings, psaraSerial: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Recruitment Rally Title
                </label>
                <input
                  type="text"
                  value={settings.rallyTitle}
                  onChange={(e) =>
                    setSettings({ ...settings, rallyTitle: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Recruitment Rally Location
                </label>
                <input
                  type="text"
                  value={settings.rallyLocation}
                  onChange={(e) =>
                    setSettings({ ...settings, rallyLocation: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Top Announcement Ticker Text
                </label>
                <input
                  type="text"
                  value={settings.tickerText}
                  onChange={(e) =>
                    setSettings({ ...settings, tickerText: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={settings.heroTitle}
                  onChange={(e) =>
                    setSettings({ ...settings, heroTitle: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Helpline Phone
                </label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) =>
                    setSettings({ ...settings, phone: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  WhatsApp Enquiry Number (with 91)
                </label>
                <input
                  type="text"
                  value={settings.whatsappNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsappNumber: e.target.value })
                  }
                  placeholder="917827602788"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Official Email Address
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Delhi Registered Address
                </label>
                <input
                  type="text"
                  value={settings.delhiAddress}
                  onChange={(e) =>
                    setSettings({ ...settings, delhiAddress: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Ghaziabad Office Address
                </label>
                <input
                  type="text"
                  value={settings.upAddress}
                  onChange={(e) =>
                    setSettings({ ...settings, upAddress: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Stat: Trained Force
                </label>
                <input
                  type="text"
                  value={settings.statGuards}
                  onChange={(e) =>
                    setSettings({ ...settings, statGuards: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Stat: Satisfied Clients
                </label>
                <input
                  type="text"
                  value={settings.statClients}
                  onChange={(e) =>
                    setSettings({ ...settings, statClients: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#72b01d] hover:bg-[#3f7d20] text-white font-bold text-sm cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{busy ? "Saving..." : "Save All Dates & Settings"}</span>
            </button>
          </form>
        )}

        {/* TAB 2: Blog CMS */}
        {tab === "blogs" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={saveBlog}
              className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-3.5 shadow-sm h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-gray-900">
                  {editingBlogId ? "Edit Blog Post" : "Publish New Blog Post"}
                </h2>
                {editingBlogId && (
                  <button
                    type="button"
                    onClick={resetBlogForm}
                    className="text-xs font-bold text-gray-500 hover:text-gray-800"
                  >
                    + New Post
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Post Title *
                </label>
                <input
                  type="text"
                  required
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Publish Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={blogDate}
                    onChange={(e) => setBlogDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Author
                  </label>
                  <input
                    type="text"
                    value={blogAuthor}
                    onChange={(e) => setBlogAuthor(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Cover Image
                  </label>
                  <select
                    value={blogImage}
                    onChange={(e) => setBlogImage(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
                  >
                    <option value="/images/guard-gate-team.jpg">
                      Guard Gate Team
                    </option>
                    <option value="/images/guard-front-1.jpg">
                      Uniformed Guard Front
                    </option>
                    <option value="/images/guard-back-uniform.jpg">
                      Krishna Security Back Print
                    </option>
                    <option value="/images/guard-senior.jpg">
                      Senior Guard
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Short Excerpt *
                </label>
                <textarea
                  rows={2}
                  required
                  value={blogExcerpt}
                  onChange={(e) => setBlogExcerpt(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Full Article Content *
                </label>
                <textarea
                  rows={6}
                  required
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-gray-700">
                <input
                  type="checkbox"
                  checked={blogPublished}
                  onChange={(e) => setBlogPublished(e.target.checked)}
                />
                <span>Published (visible on public /blog &amp; homepage)</span>
              </label>

              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#72b01d] hover:bg-[#3f7d20] text-white font-bold text-sm cursor-pointer"
              >
                {editingBlogId ? "Update Article" : "Publish Article"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {blogs.map((b) => (
                <div
                  key={b.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs mb-1">
                      <span className="font-bold text-[#3f7d20]">
                        {b.category}
                      </span>
                      <span className="text-gray-400">&bull;</span>
                      <span className="font-semibold text-gray-600">
                        {b.publishDate}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          b.isPublished
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 truncate">
                      {b.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => loadBlogForEdit(b)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-gray-800 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeBlog(b.id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      aria-label="Delete blog"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Services Manager */}
        {tab === "services" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-bold text-gray-900">{s.title}</h3>
                    <p className="text-xs text-gray-500">{s.shortDesc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingService(s)}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#72b01d] hover:text-white text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              {editingService ? (
                <form
                  onSubmit={saveService}
                  className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
                >
                  <h3 className="font-extrabold text-lg">
                    Edit: {editingService.title}
                  </h3>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={editingService.title}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          title: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Short Description (Card)
                    </label>
                    <textarea
                      rows={2}
                      value={editingService.shortDesc}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          shortDesc: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Full Description
                    </label>
                    <textarea
                      rows={3}
                      value={editingService.fullDesc}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          fullDesc: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={editingService.isActive}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          isActive: e.target.checked,
                        })
                      }
                    />
                    <span>Active on Website</span>
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-lg bg-[#72b01d] text-white font-bold text-sm cursor-pointer"
                    >
                      Save Service
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingService(null)}
                      className="px-4 py-2.5 rounded-lg bg-gray-100 text-sm font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-gray-500">
                  Select any of the {services.length} services on the left to
                  update its title, description, or visibility.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Clients Manager */}
        {tab === "clients" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={addClient}
              className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 h-fit"
            >
              <h3 className="font-extrabold text-lg">Add New Client</h3>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Client / Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="M/S Example Industries"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={clientLocation}
                  onChange={(e) => setClientLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Sector
                </label>
                <input
                  type="text"
                  value={clientSector}
                  onChange={(e) => setClientSector(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-bold">
                <input
                  type="checkbox"
                  checked={clientFeatured}
                  onChange={(e) => setClientFeatured(e.target.checked)}
                />
                <span>Feature on Homepage Marquee</span>
              </label>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-lg bg-[#72b01d] text-white font-bold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Client</span>
              </button>
            </form>

            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-4 max-h-[540px] overflow-y-auto divide-y divide-slate-100">
              {clients.map((c) => (
                <div
                  key={c.id}
                  className="py-2.5 px-2 flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <strong className="text-gray-900">{c.name}</strong>
                    <span className="text-xs text-gray-500 block">
                      {c.location} &bull; {c.sector}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeClient(c.id)}
                    className="p-1.5 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                    aria-label="Delete client"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Placement & Recruitment Drives */}
        {tab === "jobs" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={addJob}
              className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-3.5 h-fit"
            >
              <h3 className="font-extrabold text-lg">
                Post Recruitment / Placement Opening
              </h3>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Role Title *
                </label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Armed Security Guard"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Interview / Drive Date
                  </label>
                  <input
                    type="date"
                    value={jobDate}
                    onChange={(e) => setJobDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={jobCategory}
                    onChange={(e) => setJobCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Locations
                </label>
                <input
                  type="text"
                  value={jobLocation}
                  onChange={(e) => setJobLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Shift
                  </label>
                  <input
                    type="text"
                    value={jobShift}
                    onChange={(e) => setJobShift(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Salary Range
                  </label>
                  <input
                    type="text"
                    value={jobSalary}
                    onChange={(e) => setJobSalary(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Role Details
                </label>
                <textarea
                  rows={3}
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-lg bg-[#72b01d] text-white font-bold text-sm cursor-pointer"
              >
                Publish Job Opening
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {jobs.map((j) => (
                <div
                  key={j.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-bold text-[#3f7d20]">
                      Drive Date: {j.interviewDate} &bull; {j.salaryRange}
                    </span>
                    <h4 className="font-bold text-gray-900">{j.title}</h4>
                    <p className="text-xs text-gray-500">{j.location}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeJob(j.id)}
                    className="p-1.5 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                    aria-label="Delete job"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: Leads & Applications Inbox */}
        {tab === "enquiries" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-extrabold text-gray-900 mb-4">
              Client Site Surveys, Quotes &amp; Placement Applications
            </h2>
            {enquiries.length === 0 ? (
              <p className="text-sm text-gray-500 py-8 text-center">
                No enquiries yet. Submit a test request on the homepage,
                contact page, or careers page to see it appear here instantly!
              </p>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                        <span className="px-2 py-0.5 rounded bg-lime-100 text-[#3f7d20] font-bold uppercase">
                          {enq.type}
                        </span>
                        <strong className="text-sm text-gray-900">
                          {enq.name}
                        </strong>
                        <span className="text-gray-600 font-semibold">
                          {enq.phone}
                        </span>
                        <span className="text-gray-400">{enq.createdAt}</span>
                      </div>
                      <p className="text-xs font-semibold text-gray-700">
                        {enq.service} {enq.sector ? `• ${enq.sector}` : ""}
                      </p>
                      {enq.message && (
                        <p className="text-xs text-gray-500 mt-1">
                          {enq.message}
                        </p>
                      )}
                    </div>

                    <select
                      value={enq.status}
                      onChange={(e) =>
                        updateEnquiryStatus(
                          enq.id,
                          e.target.value as EnquiryItem["status"]
                        )
                      }
                      className="px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Survey Scheduled">Survey Scheduled</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
