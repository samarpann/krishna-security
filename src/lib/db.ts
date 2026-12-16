import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  DEFAULT_SETTINGS,
  SEED_BLOGS,
  SEED_DIRECTORY_CLIENTS,
  SEED_FEATURED_CLIENTS,
  SEED_JOBS,
  SEED_SERVICES,
  SEED_TESTIMONIALS,
} from "./seed-data";
import type {
  BlogPost,
  ClientItem,
  EnquiryItem,
  JobOpening,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "krishna.db");

declare global {
  var __krishnaDb: DatabaseSync | undefined;
}

function initDatabase(): DatabaseSync {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      short_desc TEXT NOT NULL,
      full_desc TEXT NOT NULL,
      highlights_json TEXT NOT NULL,
      icon_name TEXT NOT NULL DEFAULT 'ShieldCheck',
      is_active INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      author TEXT NOT NULL,
      image_url TEXT NOT NULL,
      publish_date TEXT NOT NULL,
      read_time TEXT NOT NULL,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      sector TEXT NOT NULL,
      logo_url TEXT,
      logo_bg TEXT,
      is_featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      location TEXT NOT NULL,
      shift TEXT NOT NULL,
      salary_range TEXT NOT NULL,
      interview_date TEXT NOT NULL,
      description TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL DEFAULT 'quote',
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      service TEXT NOT NULL DEFAULT '',
      sector TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author TEXT NOT NULL,
      role TEXT NOT NULL,
      quote TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      is_active INTEGER NOT NULL DEFAULT 1
    );
  `);

  seedIfNeeded(db);
  return db;
}

function seedIfNeeded(db: DatabaseSync) {
  const settingsCount = db
    .prepare("SELECT COUNT(*) as c FROM site_settings")
    .get() as { c: number };
  if (settingsCount.c === 0) {
    const insertSetting = db.prepare(
      "INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)"
    );
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
      insertSetting.run(key, String(value));
    }
  }

  const serviceCount = db
    .prepare("SELECT COUNT(*) as c FROM services")
    .get() as { c: number };
  if (serviceCount.c === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (slug, title, short_desc, full_desc, highlights_json, icon_name, is_active, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)
    `);
    for (const svc of SEED_SERVICES) {
      insertService.run(
        svc.slug,
        svc.title,
        svc.shortDesc,
        svc.fullDesc,
        JSON.stringify(svc.highlights),
        svc.iconName,
        svc.sortOrder
      );
    }
  }

  const blogCount = db
    .prepare("SELECT COUNT(*) as c FROM blogs")
    .get() as { c: number };
  if (blogCount.c === 0) {
    const insertBlog = db.prepare(`
      INSERT INTO blogs (slug, title, category, excerpt, content, author, image_url, publish_date, read_time, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const b of SEED_BLOGS) {
      insertBlog.run(
        b.slug,
        b.title,
        b.category,
        b.excerpt,
        b.content,
        b.author,
        b.imageUrl,
        b.publishDate,
        b.readTime,
        b.isPublished ? 1 : 0
      );
    }
  }

  const clientCount = db
    .prepare("SELECT COUNT(*) as c FROM clients")
    .get() as { c: number };
  if (clientCount.c === 0) {
    const insertClient = db.prepare(`
      INSERT INTO clients (name, location, sector, logo_url, logo_bg, is_featured, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const fc of SEED_FEATURED_CLIENTS) {
      insertClient.run(
        fc.name,
        fc.location,
        fc.sector,
        fc.logoUrl,
        fc.logoBg,
        1,
        fc.sortOrder
      );
    }
    let idx = 10;
    for (const dc of SEED_DIRECTORY_CLIENTS) {
      insertClient.run(dc.name, dc.location, dc.sector, null, null, 0, idx++);
    }
  }

  const jobCount = db
    .prepare("SELECT COUNT(*) as c FROM jobs")
    .get() as { c: number };
  if (jobCount.c === 0) {
    const insertJob = db.prepare(`
      INSERT INTO jobs (title, category, location, shift, salary_range, interview_date, description, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const j of SEED_JOBS) {
      insertJob.run(
        j.title,
        j.category,
        j.location,
        j.shift,
        j.salaryRange,
        j.interviewDate,
        j.description,
        j.isActive ? 1 : 0
      );
    }
  }

  const testCount = db
    .prepare("SELECT COUNT(*) as c FROM testimonials")
    .get() as { c: number };
  if (testCount.c === 0) {
    const insertTest = db.prepare(`
      INSERT INTO testimonials (author, role, quote, rating, is_active)
      VALUES (?, ?, ?, ?, 1)
    `);
    for (const t of SEED_TESTIMONIALS) {
      insertTest.run(t.author, t.role, t.quote, t.rating);
    }
  }
}

export function getDb(): DatabaseSync {
  if (!globalThis.__krishnaDb) {
    globalThis.__krishnaDb = initDatabase();
  }
  return globalThis.__krishnaDb;
}

export function getSettings(): SiteSettings {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as Array<{
    key: string;
    value: string;
  }>;
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return { ...DEFAULT_SETTINGS, ...map } as SiteSettings;
}

export function updateSettings(patch: Partial<SiteSettings>): SiteSettings {
  const db = getDb();
  const stmt = db.prepare(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  );
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined && k in DEFAULT_SETTINGS) {
      stmt.run(k, String(v));
    }
  }
  return getSettings();
}

export function getServices(activeOnly = false): ServiceItem[] {
  const db = getDb();
  const sql = activeOnly
    ? "SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM services ORDER BY sort_order ASC, id ASC";
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    shortDesc: String(r.short_desc),
    fullDesc: String(r.full_desc),
    highlights: JSON.parse(String(r.highlights_json || "[]")),
    iconName: String(r.icon_name),
    isActive: Boolean(r.is_active),
    sortOrder: Number(r.sort_order),
  }));
}

export function upsertService(input: Partial<ServiceItem> & { title: string }) {
  const db = getDb();
  const slug =
    input.slug?.trim() ||
    input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  const highlights = JSON.stringify(input.highlights ?? []);
  if (input.id) {
    db.prepare(
      `UPDATE services SET slug=?, title=?, short_desc=?, full_desc=?, highlights_json=?, icon_name=?, is_active=?, sort_order=? WHERE id=?`
    ).run(
      slug,
      input.title,
      input.shortDesc ?? "",
      input.fullDesc ?? "",
      highlights,
      input.iconName ?? "ShieldCheck",
      input.isActive === false ? 0 : 1,
      input.sortOrder ?? 10,
      input.id
    );
    return input.id;
  }
  const res = db
    .prepare(
      `INSERT INTO services (slug, title, short_desc, full_desc, highlights_json, icon_name, is_active, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      input.title,
      input.shortDesc ?? "",
      input.fullDesc ?? "",
      highlights,
      input.iconName ?? "ShieldCheck",
      input.isActive === false ? 0 : 1,
      input.sortOrder ?? 10
    );
  return Number(res.lastInsertRowid);
}

export function deleteService(id: number) {
  getDb().prepare("DELETE FROM services WHERE id = ?").run(id);
}

export function getBlogs(publishedOnly = false): BlogPost[] {
  const db = getDb();
  const sql = publishedOnly
    ? "SELECT * FROM blogs WHERE is_published = 1 ORDER BY publish_date DESC, id DESC"
    : "SELECT * FROM blogs ORDER BY publish_date DESC, id DESC";
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map(mapBlogRow);
}

export function getBlogBySlug(slug: string): BlogPost | null {
  const row = getDb()
    .prepare("SELECT * FROM blogs WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapBlogRow(row) : null;
}

function mapBlogRow(r: Record<string, unknown>): BlogPost {
  return {
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    category: String(r.category),
    excerpt: String(r.excerpt),
    content: String(r.content),
    author: String(r.author),
    imageUrl: String(r.image_url),
    publishDate: String(r.publish_date),
    readTime: String(r.read_time),
    isPublished: Boolean(r.is_published),
    createdAt: String(r.created_at),
  };
}

export function upsertBlog(input: Partial<BlogPost> & { title: string }) {
  const db = getDb();
  const baseSlug =
    input.slug?.trim() ||
    input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  const publishDate = input.publishDate || new Date().toISOString().slice(0, 10);

  if (input.id) {
    db.prepare(
      `UPDATE blogs SET slug=?, title=?, category=?, excerpt=?, content=?, author=?, image_url=?, publish_date=?, read_time=?, is_published=? WHERE id=?`
    ).run(
      baseSlug,
      input.title,
      input.category ?? "Company News",
      input.excerpt ?? "",
      input.content ?? "",
      input.author ?? "Krishna Security Desk",
      input.imageUrl ?? "/images/guard-gate-team.jpg",
      publishDate,
      input.readTime ?? "4 min read",
      input.isPublished === false ? 0 : 1,
      input.id
    );
    return input.id;
  }

  const existing = db.prepare("SELECT id FROM blogs WHERE slug = ?").get(baseSlug);
  const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
  const res = db
    .prepare(
      `INSERT INTO blogs (slug, title, category, excerpt, content, author, image_url, publish_date, read_time, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      input.title,
      input.category ?? "Company News",
      input.excerpt ?? "",
      input.content ?? "",
      input.author ?? "Krishna Security Desk",
      input.imageUrl ?? "/images/guard-gate-team.jpg",
      publishDate,
      input.readTime ?? "4 min read",
      input.isPublished === false ? 0 : 1
    );
  return Number(res.lastInsertRowid);
}

export function deleteBlog(id: number) {
  getDb().prepare("DELETE FROM blogs WHERE id = ?").run(id);
}

export function getClients(featuredOnly = false): ClientItem[] {
  const db = getDb();
  const sql = featuredOnly
    ? "SELECT * FROM clients WHERE is_featured = 1 ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM clients ORDER BY is_featured DESC, sort_order ASC, id ASC";
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    location: String(r.location),
    sector: String(r.sector),
    logoUrl: r.logo_url ? String(r.logo_url) : null,
    logoBg: r.logo_bg ? String(r.logo_bg) : null,
    isFeatured: Boolean(r.is_featured),
    sortOrder: Number(r.sort_order),
  }));
}

export function upsertClient(input: Partial<ClientItem> & { name: string }) {
  const db = getDb();
  if (input.id) {
    db.prepare(
      `UPDATE clients SET name=?, location=?, sector=?, logo_url=?, logo_bg=?, is_featured=?, sort_order=? WHERE id=?`
    ).run(
      input.name,
      input.location ?? "Delhi NCR",
      input.sector ?? "Commercial & Corporate",
      input.logoUrl ?? null,
      input.logoBg ?? null,
      input.isFeatured ? 1 : 0,
      input.sortOrder ?? 100,
      input.id
    );
    return input.id;
  }
  const res = db
    .prepare(
      `INSERT INTO clients (name, location, sector, logo_url, logo_bg, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.name,
      input.location ?? "Delhi NCR",
      input.sector ?? "Commercial & Corporate",
      input.logoUrl ?? null,
      input.logoBg ?? null,
      input.isFeatured ? 1 : 0,
      input.sortOrder ?? 100
    );
  return Number(res.lastInsertRowid);
}

export function deleteClient(id: number) {
  getDb().prepare("DELETE FROM clients WHERE id = ?").run(id);
}

export function getJobs(activeOnly = false): JobOpening[] {
  const db = getDb();
  const sql = activeOnly
    ? "SELECT * FROM jobs WHERE is_active = 1 ORDER BY interview_date ASC, id ASC"
    : "SELECT * FROM jobs ORDER BY interview_date ASC, id ASC";
  const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    title: String(r.title),
    category: String(r.category),
    location: String(r.location),
    shift: String(r.shift),
    salaryRange: String(r.salary_range),
    interviewDate: String(r.interview_date),
    description: String(r.description),
    isActive: Boolean(r.is_active),
  }));
}

export function upsertJob(input: Partial<JobOpening> & { title: string }) {
  const db = getDb();
  const interviewDate =
    input.interviewDate || new Date().toISOString().slice(0, 10);
  if (input.id) {
    db.prepare(
      `UPDATE jobs SET title=?, category=?, location=?, shift=?, salary_range=?, interview_date=?, description=?, is_active=? WHERE id=?`
    ).run(
      input.title,
      input.category ?? "Security Guard",
      input.location ?? "Delhi NCR",
      input.shift ?? "Day & Night Shifts",
      input.salaryRange ?? "As per Delhi Govt. norms",
      interviewDate,
      input.description ?? "",
      input.isActive === false ? 0 : 1,
      input.id
    );
    return input.id;
  }
  const res = db
    .prepare(
      `INSERT INTO jobs (title, category, location, shift, salary_range, interview_date, description, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.title,
      input.category ?? "Security Guard",
      input.location ?? "Delhi NCR",
      input.shift ?? "Day & Night Shifts",
      input.salaryRange ?? "As per Delhi Govt. norms",
      interviewDate,
      input.description ?? "",
      input.isActive === false ? 0 : 1
    );
  return Number(res.lastInsertRowid);
}

export function deleteJob(id: number) {
  getDb().prepare("DELETE FROM jobs WHERE id = ?").run(id);
}

export function getTestimonials(activeOnly = true): TestimonialItem[] {
  const sql = activeOnly
    ? "SELECT * FROM testimonials WHERE is_active = 1 ORDER BY id ASC"
    : "SELECT * FROM testimonials ORDER BY id ASC";
  const rows = getDb().prepare(sql).all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    author: String(r.author),
    role: String(r.role),
    quote: String(r.quote),
    rating: Number(r.rating),
    isActive: Boolean(r.is_active),
  }));
}

export function getEnquiries(): EnquiryItem[] {
  const rows = getDb()
    .prepare("SELECT * FROM enquiries ORDER BY id DESC")
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    type: (String(r.type) as EnquiryItem["type"]) || "quote",
    name: String(r.name),
    phone: String(r.phone),
    email: String(r.email),
    service: String(r.service),
    sector: String(r.sector),
    message: String(r.message),
    status: (String(r.status) as EnquiryItem["status"]) || "New",
    adminNotes: String(r.admin_notes),
    createdAt: String(r.created_at),
  }));
}

export function createEnquiry(input: {
  type?: EnquiryItem["type"];
  name: string;
  phone: string;
  email?: string;
  service?: string;
  sector?: string;
  message?: string;
}): number {
  const res = getDb()
    .prepare(
      `INSERT INTO enquiries (type, name, phone, email, service, sector, message) VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.type ?? "quote",
      input.name.trim(),
      input.phone.trim(),
      (input.email ?? "").trim(),
      (input.service ?? "").trim(),
      (input.sector ?? "").trim(),
      (input.message ?? "").trim()
    );
  return Number(res.lastInsertRowid);
}

export function updateEnquiry(
  id: number,
  patch: { status?: EnquiryItem["status"]; adminNotes?: string }
) {
  const db = getDb();
  if (patch.status !== undefined && patch.adminNotes !== undefined) {
    db.prepare("UPDATE enquiries SET status=?, admin_notes=? WHERE id=?").run(
      patch.status,
      patch.adminNotes,
      id
    );
  } else if (patch.status !== undefined) {
    db.prepare("UPDATE enquiries SET status=? WHERE id=?").run(patch.status, id);
  } else if (patch.adminNotes !== undefined) {
    db.prepare("UPDATE enquiries SET admin_notes=? WHERE id=?").run(
      patch.adminNotes,
      id
    );
  }
}

export function deleteEnquiry(id: number) {
  getDb().prepare("DELETE FROM enquiries WHERE id = ?").run(id);
}
