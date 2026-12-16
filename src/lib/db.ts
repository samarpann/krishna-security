import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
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

interface SqliteStatement {
  all(...params: unknown[]): Record<string, unknown>[];
  get(...params: unknown[]): Record<string, unknown> | undefined;
  run(...params: unknown[]): { changes: number | bigint; lastInsertRowid: number | bigint };
}

interface SqliteDb {
  exec(sql: string): void;
  prepare(sql: string): SqliteStatement;
}

interface MemoryStore {
  settings: SiteSettings;
  services: ServiceItem[];
  blogs: BlogPost[];
  clients: ClientItem[];
  jobs: JobOpening[];
  enquiries: EnquiryItem[];
  testimonials: TestimonialItem[];
  nextIds: {
    services: number;
    blogs: number;
    clients: number;
    jobs: number;
    enquiries: number;
  };
}

const IS_READONLY_HOST = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
);
const DATA_DIR = IS_READONLY_HOST
  ? path.join(os.tmpdir(), "krishna-security-data")
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "krishna.db");
const JSON_PATH = path.join(DATA_DIR, "krishna-store.json");

declare global {
  var __krishnaDb: SqliteDb | null | undefined;
  var __krishnaMemory: MemoryStore | undefined;
}

function buildInitialStore(): MemoryStore {
  const services: ServiceItem[] = SEED_SERVICES.map((s, idx) => ({
    id: idx + 1,
    slug: s.slug,
    title: s.title,
    shortDesc: s.shortDesc,
    fullDesc: s.fullDesc,
    highlights: [...s.highlights],
    iconName: s.iconName,
    isActive: true,
    sortOrder: s.sortOrder,
  }));

  const blogs: BlogPost[] = SEED_BLOGS.map((b, idx) => ({
    id: idx + 1,
    slug: b.slug,
    title: b.title,
    category: b.category,
    excerpt: b.excerpt,
    content: b.content,
    author: b.author,
    imageUrl: b.imageUrl,
    publishDate: b.publishDate,
    readTime: b.readTime,
    isPublished: b.isPublished,
    createdAt: new Date().toISOString(),
  }));

  const clients: ClientItem[] = [
    ...SEED_FEATURED_CLIENTS.map((c, idx) => ({
      id: idx + 1,
      name: c.name,
      location: c.location,
      sector: c.sector,
      logoUrl: c.logoUrl,
      logoBg: c.logoBg,
      isFeatured: true,
      sortOrder: c.sortOrder,
    })),
    ...SEED_DIRECTORY_CLIENTS.map((c, idx) => ({
      id: SEED_FEATURED_CLIENTS.length + idx + 1,
      name: c.name,
      location: c.location,
      sector: c.sector,
      logoUrl: null,
      logoBg: null,
      isFeatured: false,
      sortOrder: 10 + idx,
    })),
  ];

  const jobs: JobOpening[] = SEED_JOBS.map((j, idx) => ({
    id: idx + 1,
    title: j.title,
    category: j.category,
    location: j.location,
    shift: j.shift,
    salaryRange: j.salaryRange,
    interviewDate: j.interviewDate,
    description: j.description,
    isActive: j.isActive,
  }));

  const testimonials: TestimonialItem[] = SEED_TESTIMONIALS.map((t, idx) => ({
    id: idx + 1,
    author: t.author,
    role: t.role,
    quote: t.quote,
    rating: t.rating,
    isActive: true,
  }));

  return {
    settings: { ...DEFAULT_SETTINGS },
    services,
    blogs,
    clients,
    jobs,
    enquiries: [],
    testimonials,
    nextIds: {
      services: services.length + 1,
      blogs: blogs.length + 1,
      clients: clients.length + 1,
      jobs: jobs.length + 1,
      enquiries: 1,
    },
  };
}

function getMemoryStore(): MemoryStore {
  if (!globalThis.__krishnaMemory) {
    try {
      if (fs.existsSync(JSON_PATH)) {
        const raw = fs.readFileSync(JSON_PATH, "utf8");
        const parsed = JSON.parse(raw) as MemoryStore;
        parsed.settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
        globalThis.__krishnaMemory = parsed;
        return globalThis.__krishnaMemory;
      }
    } catch {
      // ignore and re-seed in memory
    }
    globalThis.__krishnaMemory = buildInitialStore();
    persistMemoryStore(globalThis.__krishnaMemory);
  }
  return globalThis.__krishnaMemory;
}

function persistMemoryStore(store: MemoryStore) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(JSON_PATH, JSON.stringify(store), "utf8");
  } catch {
    // ignore read-only error; remains live in globalThis memory
  }
}

function tryInitSqlite(): SqliteDb | null {
  if (globalThis.__krishnaDb !== undefined) {
    return globalThis.__krishnaDb;
  }

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const req = createRequire(import.meta.url);
    const modName = "node:" + "sqlite";
    const sqlite = req(modName) as { DatabaseSync: new (p: string) => SqliteDb };
    const db = new sqlite.DatabaseSync(DB_PATH);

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

    seedSqliteIfNeeded(db);
    globalThis.__krishnaDb = db;
    return db;
  } catch {
    globalThis.__krishnaDb = null;
    return null;
  }
}

function seedSqliteIfNeeded(db: SqliteDb) {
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

export function getSettings(): SiteSettings {
  const db = tryInitSqlite();
  if (!db) {
    return { ...getMemoryStore().settings };
  }
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as Array<{
    key: string;
    value: string;
  }>;
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return { ...DEFAULT_SETTINGS, ...map } as SiteSettings;
}

export function updateSettings(patch: Partial<SiteSettings>): SiteSettings {
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    for (const [k, v] of Object.entries(patch)) {
      if (v !== undefined && k in DEFAULT_SETTINGS) {
        (store.settings as unknown as Record<string, string>)[k] = String(v);
      }
    }
    persistMemoryStore(store);
    return { ...store.settings };
  }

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
  const db = tryInitSqlite();
  if (!db) {
    const list = getMemoryStore().services;
    return (activeOnly ? list.filter((s) => s.isActive) : list).sort(
      (a, b) => a.sortOrder - b.sortOrder || a.id - b.id
    );
  }
  const sql = activeOnly
    ? "SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM services ORDER BY sort_order ASC, id ASC";
  const rows = db.prepare(sql).all();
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
  const slug =
    input.slug?.trim() ||
    input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  const db = tryInitSqlite();

  if (!db) {
    const store = getMemoryStore();
    if (input.id) {
      const idx = store.services.findIndex((s) => s.id === input.id);
      if (idx >= 0) {
        store.services[idx] = {
          ...store.services[idx],
          ...input,
          slug,
          highlights: input.highlights ?? store.services[idx].highlights,
        };
      }
      persistMemoryStore(store);
      return input.id;
    }
    const id = store.nextIds.services++;
    store.services.push({
      id,
      slug,
      title: input.title,
      shortDesc: input.shortDesc ?? "",
      fullDesc: input.fullDesc ?? "",
      highlights: input.highlights ?? [],
      iconName: input.iconName ?? "ShieldCheck",
      isActive: input.isActive !== false,
      sortOrder: input.sortOrder ?? 10,
    });
    persistMemoryStore(store);
    return id;
  }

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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    store.services = store.services.filter((s) => s.id !== id);
    persistMemoryStore(store);
    return;
  }
  db.prepare("DELETE FROM services WHERE id = ?").run(id);
}

export function getBlogs(publishedOnly = false): BlogPost[] {
  const db = tryInitSqlite();
  if (!db) {
    const list = getMemoryStore().blogs;
    return (publishedOnly ? list.filter((b) => b.isPublished) : [...list]).sort(
      (a, b) => b.publishDate.localeCompare(a.publishDate) || b.id - a.id
    );
  }
  const sql = publishedOnly
    ? "SELECT * FROM blogs WHERE is_published = 1 ORDER BY publish_date DESC, id DESC"
    : "SELECT * FROM blogs ORDER BY publish_date DESC, id DESC";
  const rows = db.prepare(sql).all();
  return rows.map(mapBlogRow);
}

export function getBlogBySlug(slug: string): BlogPost | null {
  const db = tryInitSqlite();
  if (!db) {
    return getMemoryStore().blogs.find((b) => b.slug === slug) ?? null;
  }
  const row = db.prepare("SELECT * FROM blogs WHERE slug = ?").get(slug);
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
  const baseSlug =
    input.slug?.trim() ||
    input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  const publishDate = input.publishDate || new Date().toISOString().slice(0, 10);
  const db = tryInitSqlite();

  if (!db) {
    const store = getMemoryStore();
    if (input.id) {
      const idx = store.blogs.findIndex((b) => b.id === input.id);
      if (idx >= 0) {
        store.blogs[idx] = {
          ...store.blogs[idx],
          ...input,
          slug: baseSlug,
          publishDate,
        };
      }
      persistMemoryStore(store);
      return input.id;
    }
    const exists = store.blogs.some((b) => b.slug === baseSlug);
    const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
    const id = store.nextIds.blogs++;
    store.blogs.unshift({
      id,
      slug,
      title: input.title,
      category: input.category ?? "Company News",
      excerpt: input.excerpt ?? "",
      content: input.content ?? "",
      author: input.author ?? "Krishna Security Desk",
      imageUrl: input.imageUrl ?? "/images/guard-gate-team.jpg",
      publishDate,
      readTime: input.readTime ?? "4 min read",
      isPublished: input.isPublished !== false,
      createdAt: new Date().toISOString(),
    });
    persistMemoryStore(store);
    return id;
  }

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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    store.blogs = store.blogs.filter((b) => b.id !== id);
    persistMemoryStore(store);
    return;
  }
  db.prepare("DELETE FROM blogs WHERE id = ?").run(id);
}

export function getClients(featuredOnly = false): ClientItem[] {
  const db = tryInitSqlite();
  if (!db) {
    const list = getMemoryStore().clients;
    return (featuredOnly ? list.filter((c) => c.isFeatured) : [...list]).sort(
      (a, b) =>
        Number(b.isFeatured) - Number(a.isFeatured) ||
        a.sortOrder - b.sortOrder ||
        a.id - b.id
    );
  }
  const sql = featuredOnly
    ? "SELECT * FROM clients WHERE is_featured = 1 ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM clients ORDER BY is_featured DESC, sort_order ASC, id ASC";
  const rows = db.prepare(sql).all();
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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    if (input.id) {
      const idx = store.clients.findIndex((c) => c.id === input.id);
      if (idx >= 0) store.clients[idx] = { ...store.clients[idx], ...input };
      persistMemoryStore(store);
      return input.id;
    }
    const id = store.nextIds.clients++;
    store.clients.push({
      id,
      name: input.name,
      location: input.location ?? "Delhi NCR",
      sector: input.sector ?? "Commercial & Corporate",
      logoUrl: input.logoUrl ?? null,
      logoBg: input.logoBg ?? null,
      isFeatured: Boolean(input.isFeatured),
      sortOrder: input.sortOrder ?? 100,
    });
    persistMemoryStore(store);
    return id;
  }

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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    store.clients = store.clients.filter((c) => c.id !== id);
    persistMemoryStore(store);
    return;
  }
  db.prepare("DELETE FROM clients WHERE id = ?").run(id);
}

export function getJobs(activeOnly = false): JobOpening[] {
  const db = tryInitSqlite();
  if (!db) {
    const list = getMemoryStore().jobs;
    return (activeOnly ? list.filter((j) => j.isActive) : [...list]).sort(
      (a, b) => a.interviewDate.localeCompare(b.interviewDate) || a.id - b.id
    );
  }
  const sql = activeOnly
    ? "SELECT * FROM jobs WHERE is_active = 1 ORDER BY interview_date ASC, id ASC"
    : "SELECT * FROM jobs ORDER BY interview_date ASC, id ASC";
  const rows = db.prepare(sql).all();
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
  const interviewDate =
    input.interviewDate || new Date().toISOString().slice(0, 10);
  const db = tryInitSqlite();

  if (!db) {
    const store = getMemoryStore();
    if (input.id) {
      const idx = store.jobs.findIndex((j) => j.id === input.id);
      if (idx >= 0) {
        store.jobs[idx] = { ...store.jobs[idx], ...input, interviewDate };
      }
      persistMemoryStore(store);
      return input.id;
    }
    const id = store.nextIds.jobs++;
    store.jobs.push({
      id,
      title: input.title,
      category: input.category ?? "Security Guard",
      location: input.location ?? "Delhi NCR",
      shift: input.shift ?? "Day & Night Shifts",
      salaryRange: input.salaryRange ?? "As per Delhi Govt. norms",
      interviewDate,
      description: input.description ?? "",
      isActive: input.isActive !== false,
    });
    persistMemoryStore(store);
    return id;
  }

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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    store.jobs = store.jobs.filter((j) => j.id !== id);
    persistMemoryStore(store);
    return;
  }
  db.prepare("DELETE FROM jobs WHERE id = ?").run(id);
}

export function getTestimonials(activeOnly = true): TestimonialItem[] {
  const db = tryInitSqlite();
  if (!db) {
    const list = getMemoryStore().testimonials;
    return activeOnly ? list.filter((t) => t.isActive) : [...list];
  }
  const sql = activeOnly
    ? "SELECT * FROM testimonials WHERE is_active = 1 ORDER BY id ASC"
    : "SELECT * FROM testimonials ORDER BY id ASC";
  const rows = db.prepare(sql).all();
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
  const db = tryInitSqlite();
  if (!db) {
    return [...getMemoryStore().enquiries].sort((a, b) => b.id - a.id);
  }
  const rows = db.prepare("SELECT * FROM enquiries ORDER BY id DESC").all();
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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    const id = store.nextIds.enquiries++;
    store.enquiries.unshift({
      id,
      type: input.type ?? "quote",
      name: input.name.trim(),
      phone: input.phone.trim(),
      email: (input.email ?? "").trim(),
      service: (input.service ?? "").trim(),
      sector: (input.sector ?? "").trim(),
      message: (input.message ?? "").trim(),
      status: "New",
      adminNotes: "",
      createdAt: new Date().toISOString().slice(0, 19).replace("T", " "),
    });
    persistMemoryStore(store);
    return id;
  }

  const res = db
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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    const item = store.enquiries.find((e) => e.id === id);
    if (item) {
      if (patch.status !== undefined) item.status = patch.status;
      if (patch.adminNotes !== undefined) item.adminNotes = patch.adminNotes;
      persistMemoryStore(store);
    }
    return;
  }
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
  const db = tryInitSqlite();
  if (!db) {
    const store = getMemoryStore();
    store.enquiries = store.enquiries.filter((e) => e.id !== id);
    persistMemoryStore(store);
    return;
  }
  db.prepare("DELETE FROM enquiries WHERE id = ?").run(id);
}
