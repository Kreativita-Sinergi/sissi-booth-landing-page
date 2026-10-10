/** Bentuk data API fotobox-service (docs/api.md §7) yang dipakai dashboard. */

export type Point = { date: string; revenue: number; transactions: number };
export type Group = { key: string; label: string; transactions: number; revenue: number };

export type Totals = { transactions: number; abandoned: number; revenue: number; sheets: number; gifs: number };

export type Money = Totals & {
  event_revenue: number;
  events: number;
  total_revenue: number;
  paper_cost: number;
  other_cost: number;
  subscription_cost: number;
  profit: number;
};

export type OwnerOverview = {
  from: string;
  to: string;
  current: Money;
  previous: Money;
  daily: Point[];
  by_layout: Group[];
  by_device: Group[];
  by_frame?: Group[];
  by_filter?: Group[];
  /** 24 baris, jam WIB 0–23. */
  by_hour?: Hour[];
  paper_cost_per_sheet: number;
};

export type Hour = { hour: number; transactions: number; revenue: number };

export type Expiring = { license_id: string; owner_id: string; owner_name: string; owner_email: string; owner_phone: string; plan: string; ends_at: string };

export type AdminOverview = {
  from: string;
  to: string;
  counts: {
    owners: number;
    owners_new: number;
    subscribers: number;
    licenses_active: number;
    licenses_expiring_7d: number;
    licenses_expired: number;
    licenses_suspended: number;
    devices: number;
    devices_active_24h: number;
  };
  subscription_revenue: number;
  subscription_payments: number;
  previous_subscription_revenue: number;
  subscription_daily: Point[];
  by_plan: Group[];
  booth: Totals;
  booth_daily: Point[];
  top_owners: Group[];
  expiring: Expiring[];
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  created_at: string;
  status: "active" | "expired" | "suspended" | "none";
  active_until: string | null;
  licenses: number;
  devices: number;
  last_seen_at: string | null;
  paid_total: number;
  last_paid_at: string | null;
  transactions_30d: number;
  revenue_30d: number;
};

export type License = {
  id: string;
  owner_id: string;
  plan: "daily" | "monthly" | "yearly";
  starts_at: string;
  ends_at: string;
  max_devices: number;
  active_devices: number;
  status: "scheduled" | "active" | "expired" | "suspended";
  key_hint: string;
  created_at: string;
  owner_name?: string;
  owner_email?: string;
};

export type Device = { id: string; license_id: string; name: string; platform: string; last_seen_at: string | null; created_at: string };

export type Booth = {
  id: string;
  name: string;
  platform: string;
  app_version: string;
  paper_left: number | null;
  paper_capacity: number | null;
  last_seen_at: string | null;
  created_at: string;
  license_id: string;
  key_hint: string;
  owner_id: string;
  owner_name: string;
  transactions_30d: number;
  revenue_30d: number;
};

export type Payment = {
  id: string;
  owner_id: string;
  owner_name: string;
  owner_email: string;
  license_id: string | null;
  key_hint: string;
  amount: number;
  method: string;
  plan: string;
  periods: number;
  paid_at: string;
  note: string;
  status: "valid" | "void";
  recorded_by: string;
};

export type Transaction = {
  id: string;
  device_id: string;
  device_name: string;
  owner_id: string;
  owner_name?: string;
  session_code: string;
  occurred_at: string;
  mode: "kiosk" | "event";
  layout: string;
  frame: string;
  shots: number;
  gif: boolean;
  amount: number;
  payment_method: string;
  status: "completed" | "abandoned";
  sheets: number;
  // W4 (api.md §10.3)
  kind?: "session" | "extra";
  package_name?: string;
  extra_sheets?: number;
  operator_name?: string;
  ticket_code?: string;
  ticket_problem?: "" | "unknown" | "used" | "voided" | "expired";
  discount_code?: string;
  discount_amount?: number;
};

export type OwnerProfile = { id: string; name: string; email: string; phone: string; paper_cost: number; created_at: string };

export type BoothEvent = {
  id: string;
  device_id: string | null;
  name: string;
  client_name: string;
  starts_on: string;
  ends_on: string;
  contract_amount: number;
  other_cost: number;
  note: string;
  transactions: number;
  revenue: number;
  sheets: number;
};

export type GallerySession = {
  code: string;
  url: string;
  device_id: string;
  device_name: string;
  created_at: string;
  expires_at: string;
  files: number;
  size_bytes: number;
  preview_url: string;
};

export type AuditEntry = { id: string; actor_kind: string; actor_name: string; action: string; target: string; detail: string; created_at: string };

export type AdminAccount = { id: string; name: string; email: string; created_at: string };

// --- Template bingkai (docs/api.md §8) ---

export type TemplateFormat = "strip_2x6" | "4r_portrait" | "4r_landscape";
export type SlotShape = "rect" | "rounded" | "circle" | "heart" | "star" | "frame" | "custom";

export type SlotLayer = "below" | "above";

/**
 * Slot foto: posisi & ukuran relatif terhadap bingkai (0–1), rotasi derajat di titik tengah. `layer`: di bawah
 * bingkai (terlihat lewat lubang) atau di atas bingkai (seperti stiker); kosong = di bawah.
 */
export type Slot = { x: number; y: number; w: number; h: number; rotation: number; shape: SlotShape; radius?: number; layer?: SlotLayer;
  /** Hanya "custom": poligon bentuk bebas, titik relatif terhadap kotak slot (0–1). */
  points?: [number, number][];
  /** Opsional, "custom": kendali kurva Bézier per titik [masukX, masukY, keluarX, keluarY] (ruang sama dengan points). */
  handles?: Handle[];
};

export type Handle = [number, number, number, number];

export type TemplateCategory = { id: string; slug: string; name: string; sort: number; templates: number };

/** Gambar lapisan di template: posisi relatif bingkai (0–1, sebelum rotasi); `url` hanya dari server. */
export type TemplateImage = { asset_id: string; x: number; y: number; w: number; h: number; rotation: number; url: string };

/** File gambar lapisan yang sudah diunggah (`POST …/template-assets`). */
export type TemplateAsset = { id: string; url: string; mime: string; width: number; height: number; size: number; created_at: string };

export type FrameTemplate = {
  id: string;
  name: string;
  source: "builtin" | "mine";
  format: TemplateFormat;
  width: number;
  height: number;
  frame_url: string;
  frame_overlay: boolean;
  slots: Slot[];
  /** Gambar lapisan (hiasan) — digambar paling atas, urutan = belakang → depan. Data lama: kosong. */
  images?: TemplateImage[];
  categories: { id: string; slug: string; name: string }[];
  active: boolean;
  sort: number;
  version: number;
  created_at: string;
  updated_at: string;
};

// --- Tema booth (api.md §9) ---

export type ThemeColors = { background: string; surface: string; primary: string; ink: string };

export type Theme = {
  id: string;
  slug: string;
  name: string;
  description: string;
  colors: ThemeColors;
  categories: { id: string; slug: string; name: string }[];
  builtin: boolean;
  package_url: string | null;
  package_size: number;
  version: number;
  active: boolean;
  sort: number;
  /** Hanya admin: jumlah booth yang memilih tema ini. */
  booths?: number;
};

export type TemplateFilter = "theme" | "all" | "categories";

export type BoothAppearance = {
  booth_id: string;
  /** Pilihan pemilik (null = Default). */
  theme_id: string | null;
  /** Tema efektif (paket harian / nonaktif → Default). */
  theme: { slug: string; name: string; colors: ThemeColors };
  theme_locked: boolean;
  template_filter: TemplateFilter;
  template_category_ids: string[];
};

// --- Paket, operator, kode (api.md §10) ---

export type SalesPackage = { id: string; name: string; price: number; sheets: number; active: boolean; sort: number };
export type PrintSettings = { extra_sheet_price: number; max_sheets: number };
export type Operator = { id: string; name: string; active: boolean; created_at: string; last_used_at: string | null };
export type PayMethod = "cash" | "qris" | "ticket";
export type BoothPayment = { booth_id: string; methods: PayMethod[] };
export type TicketBatch = {
  id: string;
  name: string;
  package: { id: string | null; name: string; price: number; sheets: number };
  count: number;
  used: number;
  voided: number;
  expires_at: string | null;
  created_at: string;
};
export type TicketCode = { id: string; code: string; status: "available" | "used" | "voided" | "expired"; used_at: string | null; booth_name: string | null };
export type DiscountCode = {
  id: string;
  code: string;
  kind: "percent" | "amount";
  value: number;
  max_uses: number | null;
  uses: number;
  starts_on: string | null;
  ends_on: string | null;
  active: boolean;
};
export type CashSummary = {
  cash_total: number;
  cash_count: number;
  by_day: { date: string; amount: number; count: number }[];
  by_operator: { operator_id: string | null; name: string; amount: number; count: number }[];
  by_method: { method: string; amount: number; count: number }[];
};
