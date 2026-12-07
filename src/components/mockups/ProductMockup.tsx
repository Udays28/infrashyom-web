import { cn } from "@/lib/cn";
import {
  LayoutDashboard,
  Package,
  Truck,
  Users,
  FileText,
  Trophy,
  CalendarDays,
  Settings,
  Search,
  CheckCircle2,
  Circle,
  Sheet,
} from "lucide-react";

/**
 * Illustrative, code-built product interfaces. Data shown is sample data for
 * presentation — replace with real screenshots when Infrashyom provides them.
 */
type Kind = "orders" | "delivery" | "vendors" | "sports";

const nav: Record<Kind, { icon: typeof Package; label: string }[]> = {
  orders: [
    { icon: LayoutDashboard, label: "Overview" },
    { icon: Package, label: "Orders" },
    { icon: Users, label: "Customers" },
    { icon: FileText, label: "Reports" },
  ],
  delivery: [
    { icon: LayoutDashboard, label: "Overview" },
    { icon: Package, label: "Sales orders" },
    { icon: Truck, label: "Deliveries" },
    { icon: Users, label: "Teams" },
  ],
  vendors: [
    { icon: LayoutDashboard, label: "Overview" },
    { icon: Users, label: "Vendors" },
    { icon: FileText, label: "Invoices" },
    { icon: Sheet, label: "Sheets sync" },
  ],
  sports: [
    { icon: LayoutDashboard, label: "Overview" },
    { icon: Trophy, label: "Tournaments" },
    { icon: Users, label: "Teams" },
    { icon: CalendarDays, label: "Fixtures" },
  ],
};

const names: Record<Kind, string> = { orders: "FlowTrack", delivery: "Trackify", vendors: "Vendooos", sports: "SportBuzz" };

export function ProductMockup({ kind, className, compact }: { kind: Kind; className?: string; compact?: boolean }) {
  return (
    <div
      role="img"
      aria-label={`${names[kind]} interface preview (illustrative)`}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800 text-white shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]",
        className,
      )}
    >
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[10px] tracking-wider text-white/40">{names[kind].toLowerCase()}.app</span>
      </div>
      <div className="flex" aria-hidden>
        {!compact && (
          <aside className="hidden w-40 shrink-0 border-r border-white/[0.07] p-3 sm:block">
            <p className="mb-4 px-2 text-[13px] font-semibold tracking-tight">
              {names[kind]}
              <span className="text-lime">.</span>
            </p>
            <ul className="space-y-1">
              {nav[kind].map(({ icon: I, label }, i) => (
                <li
                  key={label}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px]",
                    i === 1 ? "bg-white/[0.08] text-white" : "text-white/45",
                  )}
                >
                  <I className="size-3.5" /> {label}
                </li>
              ))}
              <li className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] text-white/45">
                <Settings className="size-3.5" /> Settings
              </li>
            </ul>
          </aside>
        )}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex h-7 flex-1 items-center gap-2 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 text-[10px] text-white/35">
              <Search className="size-3" /> Search…
            </div>
            <span className="rounded-md bg-lime px-2.5 py-1.5 text-[10px] font-semibold text-ink">+ New</span>
          </div>
          {kind === "orders" && <Orders />}
          {kind === "delivery" && <Delivery />}
          {kind === "vendors" && <Vendors />}
          {kind === "sports" && <Sports />}
        </div>
      </div>
    </div>
  );
}

function Kpis({ items }: { items: { label: string; value: string; tone?: "lime" }[] }) {
  return (
    <div className="mb-4 grid grid-cols-3 gap-2">
      {items.map((k) => (
        <div key={k.label} className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
          <p className="text-[9px] uppercase tracking-wider text-white/40">{k.label}</p>
          <p className={cn("mt-1 text-lg font-semibold tracking-tight", k.tone === "lime" && "text-lime")}>{k.value}</p>
        </div>
      ))}
    </div>
  );
}

const pill = (s: string) =>
  cn(
    "rounded-full px-2 py-0.5 text-[9px] font-medium",
    s === "Delivered" || s === "Paid" || s === "Completed" || s === "Final"
      ? "bg-lime/15 text-lime"
      : s === "In transit" || s === "Processing" || s === "Live" || s === "Due"
        ? "bg-sky-400/15 text-sky-300"
        : "bg-white/10 text-white/60",
  );

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-white/[0.07]">
      <div className="grid grid-cols-4 gap-2 border-b border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[9px] uppercase tracking-wider text-white/35">
        {head.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-4 items-center gap-2 border-b border-white/[0.05] px-3 py-2 text-[10.5px] last:border-0">
          <span className="font-mono text-white/80">{r[0]}</span>
          <span className="truncate text-white/60">{r[1]}</span>
          <span className="text-white/60">{r[2]}</span>
          <span>
            <span className={pill(r[3])}>{r[3]}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function Orders() {
  return (
    <>
      <Kpis items={[{ label: "Open", value: "128" }, { label: "Processing", value: "42" }, { label: "Completed today", value: "86", tone: "lime" }]} />
      <div className="mb-4 flex h-16 items-end gap-1 rounded-lg border border-white/[0.07] bg-white/[0.02] p-2">
        {[30, 45, 38, 60, 52, 70, 64, 82, 75, 90, 68, 95].map((h, i) => (
          <span key={i} className={cn("flex-1 rounded-sm", i === 11 ? "bg-lime" : "bg-white/15")} style={{ height: `${h}%` }} />
        ))}
      </div>
      <Table
        head={["Order", "Customer", "Items", "Status"]}
        rows={[
          ["#1048", "Sample Retail Co.", "12", "Processing"],
          ["#1047", "Demo Traders", "4", "Pending"],
          ["#1046", "Example Foods", "20", "Completed"],
          ["#1045", "Test Store", "7", "Completed"],
        ]}
      />
    </>
  );
}

function Delivery() {
  const steps = ["Sales", "Ops", "Dispatch", "Courier", "Delivered"];
  return (
    <>
      <Kpis items={[{ label: "To dispatch", value: "24" }, { label: "In transit", value: "61" }, { label: "Delivered", value: "312", tone: "lime" }]} />
      <div className="mb-4 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
        <p className="mb-3 text-[9px] uppercase tracking-wider text-white/40">Order #TRK-2291 · journey</p>
        <div className="flex items-center">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1">
                {i < 3 ? <CheckCircle2 className="size-4 text-lime" /> : i === 3 ? <Circle className="size-4 animate-pulse-dot text-sky-300" /> : <Circle className="size-4 text-white/20" />}
                <span className="text-[8.5px] text-white/50">{s}</span>
              </div>
              {i < steps.length - 1 && <span className={cn("mx-1 mb-3 h-px flex-1", i < 3 ? "bg-lime/60" : "bg-white/10")} />}
            </div>
          ))}
        </div>
      </div>
      <Table
        head={["AWB", "Destination", "Partner", "Status"]}
        rows={[
          ["AWB…381", "Pune, MH", "NimbusPost", "In transit"],
          ["AWB…377", "Jaipur, RJ", "NimbusPost", "Delivered"],
          ["AWB…372", "Indore, MP", "NimbusPost", "Pending"],
        ]}
      />
    </>
  );
}

function Vendors() {
  return (
    <>
      <div className="mb-4 flex items-center justify-between rounded-lg border border-lime/25 bg-lime/[0.06] px-3 py-2">
        <span className="flex items-center gap-2 text-[10.5px] text-white/80">
          <Sheet className="size-3.5 text-lime" /> Google Sheets · last synced just now
        </span>
        <span className="text-[9px] font-medium text-lime">Synced</span>
      </div>
      <Kpis items={[{ label: "Vendors", value: "36" }, { label: "Outstanding", value: "₹4.2L" }, { label: "Paid this month", value: "₹9.8L", tone: "lime" }]} />
      <Table
        head={["Invoice", "Vendor", "Amount", "Status"]}
        rows={[
          ["INV-0192", "Sample Textiles", "₹48,500", "Due"],
          ["INV-0191", "Demo Prints", "₹12,300", "Paid"],
          ["INV-0190", "Example Fabrics", "₹96,000", "Paid"],
          ["INV-0189", "Test Stitching", "₹22,750", "Pending"],
        ]}
      />
    </>
  );
}

function Sports() {
  return (
    <>
      <Kpis items={[{ label: "Teams", value: "16" }, { label: "Players", value: "240" }, { label: "Matches", value: "31", tone: "lime" }]} />
      <div className="mb-4 grid grid-cols-2 gap-2">
        {[
          ["Team A", "Team B", "2 – 1", "Final"],
          ["Team C", "Team D", "0 – 0", "Live"],
        ].map(([a, b, s, st]) => (
          <div key={a} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <div className="flex items-center justify-between text-[9px] text-white/40">
              <span>Group stage</span>
              <span className={pill(st)}>{st}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span>{a}</span>
              <span className="font-mono font-semibold">{s}</span>
              <span>{b}</span>
            </div>
          </div>
        ))}
      </div>
      <Table
        head={["Fixture", "Teams", "Venue", "Status"]}
        rows={[
          ["M-14", "E vs F", "Ground 1", "Scheduled"],
          ["M-13", "G vs H", "Ground 2", "Completed"],
          ["M-12", "A vs C", "Ground 1", "Completed"],
        ]}
      />
    </>
  );
}
