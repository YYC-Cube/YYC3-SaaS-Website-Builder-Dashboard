import { useState, useRef } from "react";
import {
  Search, Bell, ChevronDown, ChevronRight, Monitor, Smartphone,
  FileText, Download, Send, Rocket, Check, Plus, X, Globe,
  MessageCircle, Calendar, CreditCard, MessagesSquare, Bot,
  BarChart2, Zap, Stethoscope, Leaf, GraduationCap, Building2,
  Home, UtensilsCrossed, Star, Clock, DollarSign, Layers,
  LayoutGrid, BookOpen, Image, Phone,
  Info, Settings, ChevronUp,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Industry = "Doctor" | "Homeopathy" | "School" | "Hotel" | "Real Estate" | "Restaurant";
type ColorTheme = "Blue" | "Green" | "Black Gold" | "Purple" | "Custom";
type Page = "Home" | "About" | "Services" | "Blog" | "Gallery" | "Contact";
type Feature =
  | "WhatsApp Integration"
  | "Appointment Booking"
  | "Payment Gateway"
  | "Live Chat"
  | "Chatbot"
  | "SEO"
  | "AEO";
type PreviewMode = "desktop" | "mobile";
type SidebarSection = "industry" | "template" | "color" | "pages" | "features";

// ─── Data ────────────────────────────────────────────────────────────────────

const industries: { id: Industry; icon: React.ReactNode; color: string }[] = [
  { id: "Doctor", icon: <Stethoscope size={15} />, color: "#3B82F6" },
  { id: "Homeopathy", icon: <Leaf size={15} />, color: "#10B981" },
  { id: "School", icon: <GraduationCap size={15} />, color: "#F59E0B" },
  { id: "Hotel", icon: <Building2 size={15} />, color: "#8B5CF6" },
  { id: "Real Estate", icon: <Home size={15} />, color: "#EF4444" },
  { id: "Restaurant", icon: <UtensilsCrossed size={15} />, color: "#F97316" },
];

const colorThemes: { id: ColorTheme; primary: string; secondary: string; label: string }[] = [
  { id: "Blue", primary: "#3B82F6", secondary: "#1D4ED8", label: "Ocean Blue" },
  { id: "Green", primary: "#10B981", secondary: "#047857", label: "Emerald" },
  { id: "Black Gold", primary: "#D97706", secondary: "#1C1917", label: "Black Gold" },
  { id: "Purple", primary: "#8B5CF6", secondary: "#5B21B6", label: "Royal Purple" },
  { id: "Custom", primary: "#6366F1", secondary: "#4F46E5", label: "Custom Brand" },
];

const pages: { id: Page; icon: React.ReactNode }[] = [
  { id: "Home", icon: <Home size={13} /> },
  { id: "About", icon: <Info size={13} /> },
  { id: "Services", icon: <Layers size={13} /> },
  { id: "Blog", icon: <BookOpen size={13} /> },
  { id: "Gallery", icon: <Image size={13} /> },
  { id: "Contact", icon: <Phone size={13} /> },
];

const features: { id: Feature; icon: React.ReactNode; price: number; days: number }[] = [
  { id: "WhatsApp Integration", icon: <MessageCircle size={14} />, price: 2000, days: 1 },
  { id: "Appointment Booking", icon: <Calendar size={14} />, price: 8000, days: 4 },
  { id: "Payment Gateway", icon: <CreditCard size={14} />, price: 10000, days: 5 },
  { id: "Live Chat", icon: <MessagesSquare size={14} />, price: 5000, days: 2 },
  { id: "Chatbot", icon: <Bot size={14} />, price: 15000, days: 7 },
  { id: "SEO", icon: <BarChart2 size={14} />, price: 6000, days: 3 },
  { id: "AEO", icon: <Zap size={14} />, price: 8000, days: 4 },
];

const templates = [
  { id: 1, name: "Clarity", industry: "Doctor", accent: "#3B82F6", preview: ["#EFF6FF", "#DBEAFE", "#93C5FD"] },
  { id: 2, name: "Vitalis", industry: "Homeopathy", accent: "#10B981", preview: ["#ECFDF5", "#D1FAE5", "#6EE7B7"] },
  { id: 3, name: "Scholar", industry: "School", accent: "#F59E0B", preview: ["#FFFBEB", "#FEF3C7", "#FCD34D"] },
  { id: 4, name: "Prestige", industry: "Hotel", accent: "#8B5CF6", preview: ["#F5F3FF", "#EDE9FE", "#C4B5FD"] },
  { id: 5, name: "Luxe", industry: "Real Estate", accent: "#EF4444", preview: ["#FFF1F2", "#FFE4E6", "#FCA5A5"] },
  { id: 6, name: "Saveur", industry: "Restaurant", accent: "#F97316", preview: ["#FFF7ED", "#FFEDD5", "#FDBA74"] },
];

// ─── Subcomponents ────────────────────────────────────────────────────────────

function SectionHeader({
  label,
  open,
  onClick,
}: {
  label: string;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left group hover:bg-white/5 transition-colors"
    >
      <span className="text-[11px] font-semibold tracking-widest uppercase text-[#6B7094] group-hover:text-[#9DA3C0] transition-colors">
        {label}
      </span>
      {open ? (
        <ChevronUp size={13} className="text-[#6B7094]" />
      ) : (
        <ChevronDown size={13} className="text-[#6B7094]" />
      )}
    </button>
  );
}

function TemplateThumbnail({ t, selected }: { t: typeof templates[number]; selected: boolean }) {
  return (
    <div
      className={`relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200 group ${
        selected ? "ring-2 ring-offset-2 ring-offset-[#0A0C13]" : "ring-1 ring-white/10 hover:ring-white/20"
      }`}
      style={selected ? { ringColor: t.accent } : {}}
    >
      {selected && (
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: t.accent }}
        />
      )}
      {/* Mini website mockup */}
      <div className="aspect-[4/3] flex flex-col bg-white/5 p-1 gap-[2px]">
        {/* Nav bar */}
        <div
          className="h-[6px] rounded-sm w-full"
          style={{ background: t.accent, opacity: 0.9 }}
        />
        {/* Hero */}
        <div
          className="flex-1 rounded-sm"
          style={{ background: `linear-gradient(135deg, ${t.preview[0]}22, ${t.preview[1]}44)` }}
        />
        {/* Cards row */}
        <div className="flex gap-[2px] h-[8px]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ background: t.preview[i % 3] + "44" }}
            />
          ))}
        </div>
      </div>
      {selected && (
        <div
          className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
          style={{ background: t.accent }}
        >
          <Check size={9} color="white" />
        </div>
      )}
      <div className="px-2 py-1.5 bg-white/5">
        <p className="text-[10px] font-semibold text-[#C5C8D8]">{t.name}</p>
        <p className="text-[9px] text-[#6B7094]">{t.industry}</p>
      </div>
    </div>
  );
}

// Website preview content based on industry
function WebsitePreview({
  industry,
  colorTheme,
  pages: selectedPages,
  mode,
}: {
  industry: Industry;
  colorTheme: ColorTheme;
  pages: Page[];
  mode: PreviewMode;
}) {
  const theme = colorThemes.find((c) => c.id === colorTheme)!;
  const industryData = {
    Doctor: { headline: "Expert Healthcare You Can Trust", sub: "Compassionate care for your whole family", hero: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&h=400&fit=crop&auto=format" },
    Homeopathy: { headline: "Natural Healing, Lasting Wellness", sub: "Holistic homeopathic treatments for mind & body", hero: "https://images.unsplash.com/photo-1543362906-acfc16c67564?w=800&h=400&fit=crop&auto=format" },
    School: { headline: "Nurturing Minds, Shaping Futures", sub: "Excellence in education since 2001", hero: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=400&fit=crop&auto=format" },
    Hotel: { headline: "Where Luxury Meets Comfort", sub: "An unforgettable stay in the heart of the city", hero: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=400&fit=crop&auto=format" },
    "Real Estate": { headline: "Find Your Dream Home", sub: "Premium properties in prime locations", hero: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=400&fit=crop&auto=format" },
    Restaurant: { headline: "A Culinary Journey Awaits", sub: "Farm-to-table dining with soulful flavors", hero: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop&auto=format" },
  };
  const data = industryData[industry];
  const navPages = selectedPages.length > 0 ? selectedPages : ["Home", "About", "Services"];

  return (
    <div className="w-full h-full bg-white overflow-auto text-gray-900 font-sans rounded-b-lg" style={{ fontFamily: "system-ui, sans-serif" }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-3 border-b border-gray-100 sticky top-0 bg-white z-10 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md" style={{ background: theme.primary }} />
          <span className="font-bold text-sm text-gray-900">{industry === "Real Estate" ? "LuxeRealty" : industry + "Pro"}</span>
        </div>
        <div className="flex gap-4">
          {navPages.slice(0, 5).map((p) => (
            <span key={p} className="text-xs font-medium text-gray-600 hover:text-gray-900 cursor-pointer">{p}</span>
          ))}
        </div>
        <button
          className="text-xs font-semibold text-white px-3 py-1.5 rounded-md"
          style={{ background: theme.primary }}
        >
          {industry === "Doctor" ? "Book Appointment" : industry === "Hotel" ? "Book Now" : industry === "Restaurant" ? "Reserve Table" : "Get Started"}
        </button>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ height: mode === "mobile" ? "160px" : "220px" }}>
        <img src={data.hero} alt={industry} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${theme.primary}CC, ${theme.secondary}99)` }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-white font-bold leading-tight" style={{ fontSize: mode === "mobile" ? "14px" : "20px" }}>
            {data.headline}
          </h1>
          <p className="text-white/80 mt-1" style={{ fontSize: mode === "mobile" ? "10px" : "12px" }}>
            {data.sub}
          </p>
          <button
            className="mt-3 text-xs font-semibold px-4 py-1.5 rounded-full bg-white"
            style={{ color: theme.primary }}
          >
            {industry === "Doctor" || industry === "Homeopathy" ? "Book Consultation" : "Learn More"}
          </button>
        </div>
      </div>

      {/* Feature cards */}
      <div className="px-6 py-5 grid grid-cols-3 gap-3">
        {["24/7 Support", "Trusted Experts", "Top Rated"].map((item, i) => (
          <div key={i} className="rounded-xl border border-gray-100 p-3 text-center shadow-sm">
            <div
              className="w-7 h-7 rounded-lg mx-auto mb-2 flex items-center justify-center"
              style={{ background: theme.primary + "22" }}
            >
              <div className="w-3 h-3 rounded-sm" style={{ background: theme.primary }} />
            </div>
            <p className="text-[10px] font-semibold text-gray-700">{item}</p>
          </div>
        ))}
      </div>

      {/* CTA strip */}
      <div className="mx-6 mb-6 rounded-xl p-4 text-center" style={{ background: theme.primary + "11" }}>
        <p className="text-xs font-semibold" style={{ color: theme.primary }}>
          Ready to get started? Connect with us today.
        </p>
        <button
          className="mt-2 text-[11px] text-white px-4 py-1.5 rounded-lg font-semibold"
          style={{ background: theme.primary }}
        >
          Contact Us
        </button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry>("Doctor");
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [selectedColor, setSelectedColor] = useState<ColorTheme>("Blue");
  const [selectedPages, setSelectedPages] = useState<Page[]>(["Home", "About", "Services"]);
  const [selectedFeatures, setSelectedFeatures] = useState<Feature[]>(["WhatsApp Integration", "SEO"]);
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");
  const [openSections, setOpenSections] = useState<SidebarSection[]>(["industry", "template", "color", "pages", "features"]);
  const [customColor, setCustomColor] = useState("#6366F1");
  const colorInputRef = useRef<HTMLInputElement>(null);

  const toggleSection = (s: SidebarSection) =>
    setOpenSections((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const togglePage = (p: Page) =>
    setSelectedPages((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]);

  const toggleFeature = (f: Feature) =>
    setSelectedFeatures((prev) => prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]);

  const basePrice = 15000;
  const featurePrice = selectedFeatures.reduce(
    (acc, f) => acc + (features.find((x) => x.id === f)?.price ?? 0), 0
  );
  const pagePrice = Math.max(0, (selectedPages.length - 3)) * 3000;
  const totalPrice = basePrice + featurePrice + pagePrice;
  const totalDays = 7 + selectedFeatures.reduce((acc, f) => acc + (features.find((x) => x.id === f)?.days ?? 0), 0);
  const activeTheme = colorThemes.find((c) => c.id === selectedColor)!;

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: "#0D0F17", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* ── Top Nav ── */}
      <header
        className="flex items-center justify-between px-5 py-0 shrink-0 z-50"
        style={{
          height: "56px",
          background: "#0A0C13",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
              <Globe size={14} color="white" />
            </div>
            <span className="text-sm font-bold text-white tracking-tight">SiteForge</span>
          </div>
          <div className="w-px h-4 bg-white/10 mx-1" />
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: "rgba(99,102,241,0.2)", color: "#A5B4FC" }}
          >
            PRO
          </span>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg w-64" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <Search size={13} className="text-[#6B7094]" />
          <span className="text-xs text-[#6B7094]">Search templates, clients...</span>
          <kbd className="ml-auto text-[9px] text-[#6B7094] px-1.5 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>⌘K</kbd>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Bell size={15} className="text-[#9DA3C0]" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Settings size={15} className="text-[#9DA3C0]" />
          </button>
          <div className="w-px h-4 bg-white/10 mx-1" />
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white" style={{ background: "linear-gradient(135deg, #6366F1, #EC4899)" }}>
              AK
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-white leading-none">Arjun Kumar</p>
              <p className="text-[10px] text-[#6B7094] leading-none mt-0.5">Agency Pro</p>
            </div>
            <ChevronDown size={12} className="text-[#6B7094]" />
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Sidebar ── */}
        <aside
          className="flex flex-col overflow-y-auto shrink-0"
          style={{
            width: "256px",
            background: "#0A0C13",
            borderRight: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex-1 p-3 space-y-1">

            {/* Industry */}
            <SectionHeader label="Industry" open={openSections.includes("industry")} onClick={() => toggleSection("industry")} />
            {openSections.includes("industry") && (
              <div className="overflow-hidden">
                <div className="grid grid-cols-2 gap-1.5 px-1 pb-2">
                  {industries.map((ind) => {
                    const active = selectedIndustry === ind.id;
                    return (
                      <button
                        key={ind.id}
                        onClick={() => setSelectedIndustry(ind.id)}
                        className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-left transition-all duration-150"
                        style={{
                          background: active ? ind.color + "22" : "rgba(255,255,255,0.03)",
                          border: `1px solid ${active ? ind.color + "55" : "rgba(255,255,255,0.06)"}`,
                        }}
                      >
                        <span style={{ color: active ? ind.color : "#6B7094" }}>{ind.icon}</span>
                        <span className="text-[11px] font-medium" style={{ color: active ? "#E8EAF0" : "#9DA3C0" }}>
                          {ind.id}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Template */}
            <SectionHeader label="Template" open={openSections.includes("template")} onClick={() => toggleSection("template")} />
            {openSections.includes("template") && (
              <div className="overflow-hidden">
                <div className="grid grid-cols-2 gap-2 px-1 pb-2">
                  {templates.map((t) => (
                    <div key={t.id} onClick={() => { setSelectedTemplate(t.id); setSelectedIndustry(t.industry as Industry); }}>
                      <TemplateThumbnail t={t} selected={selectedTemplate === t.id} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Color Theme */}
            <SectionHeader label="Color Theme" open={openSections.includes("color")} onClick={() => toggleSection("color")} />
            {openSections.includes("color") && (
              <div className="overflow-hidden">
                <div className="space-y-1 px-1 pb-2">
                  {colorThemes.map((ct) => {
                    const active = selectedColor === ct.id;
                    return (
                      <button
                        key={ct.id}
                        onClick={() => {
                          setSelectedColor(ct.id);
                          if (ct.id === "Custom" && colorInputRef.current) colorInputRef.current.click();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-all duration-150"
                        style={{
                          background: active ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.02)",
                          border: `1px solid ${active ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)"}`,
                        }}
                      >
                        <div className="flex">
                          <div className="w-4 h-4 rounded-l-full" style={{ background: ct.primary }} />
                          <div className="w-4 h-4 rounded-r-full" style={{ background: ct.secondary }} />
                        </div>
                        <span className="text-[11px] font-medium text-[#C5C8D8] flex-1 text-left">{ct.label}</span>
                        {active && <Check size={11} className="text-white/60" />}
                        {ct.id === "Custom" && (
                          <input
                            ref={colorInputRef}
                            type="color"
                            value={customColor}
                            onChange={(e) => setCustomColor(e.target.value)}
                            className="w-0 h-0 opacity-0 absolute"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Pages */}
            <SectionHeader label="Pages" open={openSections.includes("pages")} onClick={() => toggleSection("pages")} />
            {openSections.includes("pages") && (
              <div className="overflow-hidden">
                <div className="grid grid-cols-2 gap-1.5 px-1 pb-2">
                  {pages.map((p) => {
                    const active = selectedPages.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        onClick={() => togglePage(p.id)}
                        className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg transition-all duration-150"
                        style={{
                          background: active ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.03)",
                          border: `1px solid ${active ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.06)"}`,
                        }}
                      >
                        <span style={{ color: active ? "#A5B4FC" : "#6B7094" }}>{p.icon}</span>
                        <span className="text-[11px] font-medium" style={{ color: active ? "#E8EAF0" : "#9DA3C0" }}>
                          {p.id}
                        </span>
                        {active && <Check size={10} className="ml-auto text-[#6366F1]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Features */}
            <SectionHeader label="Features" open={openSections.includes("features")} onClick={() => toggleSection("features")} />
            {openSections.includes("features") && (
              <div className="overflow-hidden">
                <div className="space-y-1 px-1 pb-2">
                  {features.map((f) => {
                    const active = selectedFeatures.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        onClick={() => toggleFeature(f.id)}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-all duration-150"
                        style={{
                          background: active ? "rgba(99,102,241,0.12)" : "rgba(255,255,255,0.02)",
                          border: `1px solid ${active ? "rgba(99,102,241,0.35)" : "rgba(255,255,255,0.05)"}`,
                        }}
                      >
                        <div
                          className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                          style={{ background: active ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.06)" }}
                        >
                          <span style={{ color: active ? "#A5B4FC" : "#6B7094" }}>{f.icon}</span>
                        </div>
                        <span className="text-[11px] font-medium flex-1 text-left" style={{ color: active ? "#E8EAF0" : "#9DA3C0" }}>
                          {f.id}
                        </span>
                        <span className="text-[9px] font-mono" style={{ color: active ? "#6366F1" : "#4A4F6A" }}>
                          +₹{(f.price / 1000).toFixed(0)}k
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar bottom: project count */}
          <div className="p-3 border-t border-white/5">
            <div className="flex items-center gap-2 px-2 py-2 rounded-lg" style={{ background: "rgba(99,102,241,0.08)" }}>
              <LayoutGrid size={13} className="text-[#6366F1]" />
              <span className="text-[11px] text-[#9DA3C0]">14 active projects</span>
              <ChevronRight size={11} className="ml-auto text-[#6B7094]" />
            </div>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 flex flex-col overflow-hidden" style={{ background: "#0D0F17" }}>

          {/* Top bar: preview controls + action buttons */}
          <div
            className="flex items-center justify-between px-5 py-3 shrink-0"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            {/* Preview mode toggle */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 p-1 rounded-lg" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <button
                  onClick={() => setPreviewMode("desktop")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
                  style={{
                    background: previewMode === "desktop" ? "rgba(255,255,255,0.1)" : "transparent",
                    color: previewMode === "desktop" ? "#E8EAF0" : "#6B7094",
                  }}
                >
                  <Monitor size={13} />
                  Desktop
                </button>
                <button
                  onClick={() => setPreviewMode("mobile")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
                  style={{
                    background: previewMode === "mobile" ? "rgba(255,255,255,0.1)" : "transparent",
                    color: previewMode === "mobile" ? "#E8EAF0" : "#6B7094",
                  }}
                >
                  <Smartphone size={13} />
                  Mobile
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-xs text-[#6B7094]">Live Preview</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/8"
                style={{ background: "rgba(255,255,255,0.05)", color: "#C5C8D8", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <FileText size={13} />
                Generate Proposal
              </button>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/8"
                style={{ background: "rgba(255,255,255,0.05)", color: "#C5C8D8", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <Download size={13} />
                Download PDF
              </button>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{ background: "rgba(99,102,241,0.15)", color: "#A5B4FC", border: "1px solid rgba(99,102,241,0.3)" }}
              >
                <Send size={13} />
                Send Quotation
              </button>
              <button
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
              >
                <Rocket size={13} />
                Start Project
              </button>
            </div>
          </div>

          {/* Content grid */}
          <div className="flex-1 overflow-auto p-5 gap-5 grid" style={{ gridTemplateColumns: "1fr 320px" }}>

            {/* Left: Preview */}
            <div className="flex flex-col gap-4">
              {/* Browser chrome */}
              <div
                className="flex-1 rounded-xl overflow-hidden flex flex-col"
                style={{
                  background: "#13151F",
                  border: "1px solid rgba(255,255,255,0.08)",
                  minHeight: "400px",
                }}
              >
                {/* Browser bar */}
                <div
                  className="flex items-center gap-3 px-4 py-2.5 shrink-0"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#0F1117" }}
                >
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#EF4444]/70" />
                    <div className="w-3 h-3 rounded-full bg-[#F59E0B]/70" />
                    <div className="w-3 h-3 rounded-full bg-[#10B981]/70" />
                  </div>
                  <div
                    className="flex-1 flex items-center gap-2 px-3 py-1 rounded-md"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
                  >
                    <Globe size={11} className="text-[#6B7094]" />
                    <span className="text-[11px] text-[#6B7094] font-mono">
                      {selectedIndustry.toLowerCase().replace(" ", "")}.siteforge.app
                    </span>
                  </div>
                  <Star size={12} className="text-[#6B7094]" />
                </div>

                {/* Preview frame */}
                <div
                  className="flex-1 flex items-start justify-center overflow-auto"
                  style={{ background: "#0D0F17", padding: previewMode === "mobile" ? "24px" : "0" }}
                >
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={
                      previewMode === "mobile"
                        ? {
                            width: "375px",
                            height: "667px",
                            borderRadius: "24px",
                            border: "1px solid rgba(255,255,255,0.12)",
                            boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
                          }
                        : {
                            width: "100%",
                            height: "100%",
                            borderRadius: "0",
                          }
                    }
                  >
                    <WebsitePreview
                      industry={selectedIndustry}
                      colorTheme={selectedColor}
                      pages={selectedPages}
                      mode={previewMode}
                    />
                  </div>
                </div>
              </div>

              {/* Feature tags summary */}
              <div
                className="rounded-xl p-4"
                style={{ background: "#13151F", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-[#E8EAF0]">Selected Configuration</p>
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(99,102,241,0.15)", color: "#A5B4FC" }}
                  >
                    {selectedPages.length} pages · {selectedFeatures.length} features
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span
                    className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full"
                    style={{ background: activeTheme.primary + "22", color: activeTheme.primary }}
                  >
                    {industries.find((i) => i.id === selectedIndustry)?.icon}
                    {selectedIndustry}
                  </span>
                  {selectedPages.map((p) => (
                    <span
                      key={p}
                      className="text-[10px] px-2 py-1 rounded-full text-[#9DA3C0]"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {p}
                    </span>
                  ))}
                  {selectedFeatures.map((f) => (
                    <span
                      key={f}
                      className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full"
                      style={{ background: "rgba(99,102,241,0.12)", color: "#A5B4FC", border: "1px solid rgba(99,102,241,0.25)" }}
                    >
                      {features.find((x) => x.id === f)?.icon}
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-4">

              {/* Timeline card */}
              <div
                className="rounded-xl p-4"
                style={{ background: "#13151F", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={14} className="text-[#F59E0B]" />
                  <p className="text-xs font-semibold text-[#E8EAF0]">Project Timeline</p>
                </div>
                <div className="space-y-2.5">
                  {[
                    { label: "Design & Prototyping", days: 3, color: "#6366F1" },
                    { label: "Development", days: Math.max(3, totalDays - 6), color: "#10B981" },
                    { label: "Content & SEO Setup", days: selectedFeatures.includes("SEO") ? 3 : 1, color: "#F59E0B" },
                    { label: "Testing & Launch", days: 2, color: "#EC4899" },
                  ].map((phase) => (
                    <div key={phase.label}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[11px] text-[#9DA3C0]">{phase.label}</span>
                        <span className="text-[10px] font-mono text-[#6B7094]">{phase.days}d</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/5">
                        <div
                          className="h-1.5 rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(100, (phase.days / totalDays) * 100)}%`,
                            background: phase.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="mt-4 flex items-center justify-between px-3 py-2 rounded-lg"
                  style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)" }}
                >
                  <span className="text-[11px] text-[#FCD34D]">Estimated delivery</span>
                  <span className="text-[11px] font-bold text-[#F59E0B] font-mono">{totalDays} days</span>
                </div>
              </div>

              {/* Pricing card */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(99,102,241,0.3)" }}
              >
                {/* Header */}
                <div
                  className="px-4 py-3 flex items-center justify-between"
                  style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))", borderBottom: "1px solid rgba(99,102,241,0.2)" }}
                >
                  <div className="flex items-center gap-2">
                    <DollarSign size={14} className="text-[#A5B4FC]" />
                    <p className="text-xs font-bold text-white">Package Pricing</p>
                  </div>
                  <span
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(99,102,241,0.3)", color: "#C4B5FD" }}
                  >
                    Custom Quote
                  </span>
                </div>

                <div className="p-4 space-y-3" style={{ background: "#13151F" }}>
                  {/* Price breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-[#9DA3C0]">Base website ({selectedPages.length} pages)</span>
                      <span className="text-[11px] font-mono text-[#C5C8D8]">₹{(basePrice + pagePrice).toLocaleString()}</span>
                    </div>
                    {selectedFeatures.map((f) => {
                      const feat = features.find((x) => x.id === f)!;
                      return (
                        <div key={f} className="flex justify-between items-center">
                          <span className="text-[11px] text-[#9DA3C0] flex items-center gap-1">
                            {feat.icon}
                            {f}
                          </span>
                          <span className="text-[11px] font-mono text-[#C5C8D8]">₹{feat.price.toLocaleString()}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Total */}
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-white">Total</span>
                    <div className="text-right">
                      <span
                        className="text-xl font-bold"
                        style={{ color: "#A5B4FC" }}
                      >
                        ₹{totalPrice.toLocaleString()}
                      </span>
                      <p className="text-[9px] text-[#6B7094] mt-0.5">≈ ${Math.round(totalPrice / 84)} USD</p>
                    </div>
                  </div>

                  {/* Tier badges */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {[
                      { label: "Starter", price: "₹15k", active: totalPrice < 25000 },
                      { label: "Pro", price: "₹35k", active: totalPrice >= 25000 && totalPrice < 60000 },
                      { label: "Enterprise", price: "₹75k+", active: totalPrice >= 60000 },
                    ].map((tier) => (
                      <div
                        key={tier.label}
                        className="text-center py-2 rounded-lg"
                        style={{
                          background: tier.active ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.03)",
                          border: `1px solid ${tier.active ? "rgba(99,102,241,0.5)" : "rgba(255,255,255,0.06)"}`,
                        }}
                      >
                        <p className="text-[9px] font-bold" style={{ color: tier.active ? "#A5B4FC" : "#4A4F6A" }}>{tier.label}</p>
                        <p className="text-[10px] font-mono mt-0.5" style={{ color: tier.active ? "#C4B5FD" : "#4A4F6A" }}>{tier.price}</p>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    className="w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 flex items-center justify-center gap-2"
                    style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
                  >
                    <Rocket size={14} />
                    Start This Project
                  </button>
                  <button
                    className="w-full py-2 rounded-xl text-xs font-semibold transition-all hover:bg-white/8 flex items-center justify-center gap-2"
                    style={{ background: "rgba(255,255,255,0.04)", color: "#9DA3C0", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <Send size={12} />
                    Send to Client
                  </button>
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Projects Done", value: "142", icon: <Check size={12} />, color: "#10B981" },
                  { label: "Avg. Rating", value: "4.9★", icon: <Star size={12} />, color: "#F59E0B" },
                  { label: "Clients", value: "68", icon: <Globe size={12} />, color: "#6366F1" },
                  { label: "This Month", value: "₹3.2L", icon: <DollarSign size={12} />, color: "#EC4899" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-3"
                    style={{ background: "#13151F", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span style={{ color: stat.color }}>{stat.icon}</span>
                      <span className="text-[10px] text-[#6B7094]">{stat.label}</span>
                    </div>
                    <p className="text-sm font-bold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
