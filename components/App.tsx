"use client";

import { useState, useRef } from "react";

/* Enana Ladies Salon — basic website with non-clickable service cards, and a
   booking system limited to only 4 selectable services. Full salon category
   structure built below since real services beyond those 4 aren't documented;
   all names/prices are placeholders to confirm with the salon before pitching. */

interface Category {
  id: string;
  name: string;
  icon: string;
  tag: string;
}

interface Service {
  id: string;
  name: string;
  price: number;
  dur: string;
}

interface Stylist {
  id: string;
  name: string;
  role: string;
  initials: string;
  tags: string[];
}

const CATEGORIES: Category[] = [
  { id: "hair", name: "Hair Care", icon: "drop", tag: "Cuts, color & styling" },
  { id: "nails", name: "Nail Care", icon: "nail", tag: "Manicure & pedicure" },
  { id: "face", name: "Face & Skin", icon: "face", tag: "Facials & threading" },
  { id: "body", name: "Spa & Body", icon: "lotus", tag: "Massage & relaxation" },
];

const SERVICES: Record<string, Service[]> = {
  hair: [
    { id: "h1", name: "Haircut & Style", price: 85, dur: "45 min" },
    { id: "h2", name: "Blowdry", price: 60, dur: "30 min" },
    { id: "h3", name: "Hair Color — Full", price: 210, dur: "90 min" },
    { id: "h4", name: "Hair Treatment", price: 120, dur: "45 min" },
  ],
  nails: [
    { id: "n1", name: "Classic Manicure", price: 55, dur: "35 min" },
    { id: "n2", name: "Gel Manicure", price: 90, dur: "50 min" },
    { id: "n3", name: "Classic Pedicure", price: 75, dur: "45 min" },
  ],
  face: [
    { id: "f1", name: "Classic Facial", price: 140, dur: "50 min" },
    { id: "f2", name: "Eyebrow Threading", price: 28, dur: "15 min" },
  ],
  body: [{ id: "b1", name: "Relaxing Body Massage", price: 190, dur: "60 min" }],
};

const STYLISTS: Stylist[] = [
  { id: "any", name: "No Preference", role: "First available specialist", initials: "★", tags: ["hair", "nails", "face", "body"] },
  { id: "st1", name: "Lina M.", role: "Senior Stylist", initials: "LM", tags: ["hair"] },
  { id: "st2", name: "Rana K.", role: "Nail Technician", initials: "RK", tags: ["nails"] },
  { id: "st3", name: "Dina S.", role: "Skin Specialist", initials: "DS", tags: ["face", "body"] },
];

const TIMES = ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "2:00 PM", "2:30 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DATES = [29, 30, 1, 2, 3, 4];
const STEPS = ["Category", "Service", "Stylist", "Date & Time", "Details", "Confirm"];

function CatIcon({ type, size = 32 }: { type?: string; size?: number }) {
  const s = { fill: "none", stroke: "#9B7EBD", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const g: Record<string, JSX.Element> = {
    drop: <g><path d="M24 8 Q34 22 34 30 A10 10 0 1 1 14 30 Q14 22 24 8Z" {...s} /></g>,
    nail: <g><rect x="18" y="10" width="12" height="28" rx="6" {...s} /><path d="M18 18 Q24 14 30 18" {...s} /></g>,
    face: <g><circle cx="24" cy="24" r="12" {...s} /><path d="M19 22 Q21 20 23 22 M25 22 Q27 20 29 22" {...s} /><path d="M20 29 Q24 32 28 29" {...s} /></g>,
    lotus: <g><path d="M24 34 Q24 22 24 22 Q30 26 30 34 M24 34 Q24 22 24 22 Q18 26 18 34 M24 34 Q14 28 14 30 Q14 34 24 34 M24 34 Q34 28 34 30 Q34 34 24 34" {...s} /></g>,
  };
  return <svg viewBox="0 0 48 48" width={size} height={size}>{(type && g[type]) || g.drop}</svg>;
}

function Sparks() {
  const cols = ["#9B7EBD", "#C0C0C8", "#3A3640", "#F2C4C8", "#fff"];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 400, overflow: "hidden" }}>
      {Array.from({ length: 80 }).map((_, i) => {
        const sz = 5 + Math.random() * 8, circle = i % 2 === 0;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "-20px",
              left: `${Math.random() * 100}%`,
              width: `${sz}px`,
              height: circle ? `${sz}px` : `${sz * 0.45}px`,
              background: cols[i % cols.length],
              borderRadius: circle ? "50%" : "2px",
              animation: `fall ${2 + Math.random() * 2}s ease-in ${Math.random() * 0.6}s forwards`,
            }}
          />
        );
      })}
    </div>
  );
}

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return <div style={{ animation: `fadeUp .4s cubic-bezier(.22,.68,0,1.2) ${delay}ms both` }}>{children}</div>;
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{background:#1A1820;color:#F5F0F2;font-family:'Jost',system-ui,sans-serif;-webkit-font-smoothing:antialiased;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}
  @keyframes meshShift{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
  @keyframes glowDrift{0%,100%{opacity:.5;transform:translate(0,0) scale(1);}50%{opacity:.75;transform:translate(4%,3%) scale(1.1);}}
  @keyframes fall{0%{transform:translateY(-20px) rotate(0);opacity:1;}100%{transform:translateY(110vh) rotate(540deg);opacity:0;}}
  @keyframes pop{0%{transform:scale(0);opacity:0;}65%{transform:scale(1.2);}100%{transform:scale(1);opacity:1;}}

  /* BG — lavender/silver/charcoal/blush gradient mesh + glow orbs */
  .bg{position:fixed;inset:0;z-index:0;overflow:hidden;background:linear-gradient(125deg,#1A1820,#241F2C,#1C1A22,#2A2230);background-size:300% 300%;animation:meshShift 27s ease-in-out infinite;}
  .glow{position:absolute;border-radius:50%;filter:blur(110px);}
  .g1{width:55vw;height:55vw;top:-20%;left:-14%;background:radial-gradient(circle,#9B7EBD45,transparent 70%);animation:glowDrift 19s ease-in-out infinite;}
  .g2{width:45vw;height:45vw;bottom:-18%;right:-12%;background:radial-gradient(circle,#C0C0C835,transparent 70%);animation:glowDrift 23s ease-in-out infinite 2s;}
  .g3{width:38vw;height:38vw;top:40%;left:55%;background:radial-gradient(circle,#F2C4C830,transparent 70%);animation:glowDrift 25s ease-in-out infinite 4s;}

  .page{position:relative;z-index:1;}

  .nav{display:flex;align-items:center;justify-content:space-between;padding:16px 32px;border-bottom:1px solid #2E2A38;position:sticky;top:0;background:rgba(26,24,32,.88);backdrop-filter:blur(20px);z-index:200;}
  .logo-main{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:700;letter-spacing:2px;color:#F5F0F2;cursor:pointer;}
  .logo-main span{color:#9B7EBD;}
  .logo-sub{font-size:9px;letter-spacing:4px;color:#8C84A0;text-transform:uppercase;margin-top:1px;}
  .btn-gold{background:linear-gradient(135deg,#9B7EBD,#C0C0C8);color:#1A1820;border:none;padding:11px 26px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer;font-family:'Jost',sans-serif;transition:all .2s;border-radius:10px;box-shadow:0 4px 16px #9B7EBD40;}
  .btn-gold:hover{transform:translateY(-1px);box-shadow:0 6px 22px #9B7EBD55;}
  .btn-gold:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none;}
  .btn-soft{background:#241F2C;color:#9B7EBD;border:1px solid #2E2A38;padding:11px 22px;font-size:11px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;font-family:'Jost',sans-serif;transition:all .2s;border-radius:10px;}
  .btn-soft:hover{border-color:#9B7EBD;box-shadow:0 3px 12px #9B7EBD25;}

  .hero{padding:74px 32px 60px;border-bottom:1px solid #2E2A38;display:grid;grid-template-columns:1fr auto;gap:40px;align-items:end;}
  .hero-eye{font-size:10px;letter-spacing:5px;color:#9B7EBD;text-transform:uppercase;margin-bottom:16px;}
  .hero-title{font-family:'Cormorant Garamond',serif;font-size:clamp(44px,6.5vw,72px);font-weight:700;line-height:1.02;color:#F5F0F2;}
  .hero-title em{color:#9B7EBD;font-style:italic;}
  .hero-body{margin-top:16px;font-size:14px;color:#B4ACC0;line-height:1.9;font-weight:400;max-width:380px;}
  .hero-stats{display:flex;gap:40px;margin-top:34px;}
  .stat-n{font-family:'Cormorant Garamond',serif;font-size:34px;font-weight:600;color:#9B7EBD;}
  .stat-l{font-size:9px;letter-spacing:3px;color:#8C84A0;text-transform:uppercase;margin-top:3px;}
  .hero-cta{display:flex;gap:10px;margin-top:34px;}
  .badge-stars{color:#9B7EBD;font-size:15px;letter-spacing:2px;}
  .badge-text{font-size:11px;color:#8C84A0;margin-top:4px;}

  .sec{padding:54px 32px;border-bottom:1px solid #2E2A38;}
  .sec-eye{font-size:9px;letter-spacing:5px;color:#9B7EBD;text-transform:uppercase;margin-bottom:8px;}
  .sec-title{font-family:'Cormorant Garamond',serif;font-size:clamp(26px,3vw,38px);font-weight:600;color:#F5F0F2;margin-bottom:6px;}
  .sec-desc{font-size:13px;color:#B4ACC0;margin-bottom:26px;}

  .cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px;}
  .cat-card{background:#2E2A3A;border:1px solid #3E3850;border-radius:16px;padding:22px 20px;cursor:pointer;transition:transform .25s,border-color .25s,box-shadow .08s;box-shadow:0 2px 10px rgba(0,0,0,.4);}
  .cat-card:hover{transform:translateY(-4px);box-shadow:0 14px 32px rgba(155,126,189,.18);border-color:#9B7EBD;}
  .cat-card.sel{border-color:#9B7EBD;box-shadow:0 0 0 1px #9B7EBD,0 0 24px 2px #9B7EBD55,0 0 60px #9B7EBD22;}
  .cat-icon{width:52px;height:52px;border-radius:12px;background:linear-gradient(135deg,#3E3850,#2E2A3A);border:1px solid #4A4460;display:flex;align-items:center;justify-content:center;margin-bottom:14px;}
  .cat-name{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:#F5F0F2;}
  .cat-tag{font-size:11px;color:#B4ACC0;margin-top:5px;line-height:1.5;}
  .cat-arrow{margin-top:12px;font-size:10px;color:#9B7EBD;letter-spacing:2px;text-transform:uppercase;}

  .srv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px;}
  .srv-card{background:#2E2A3A;border:1px solid #3E3850;border-radius:12px;padding:15px 18px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;transition:transform .2s,border-color .2s,box-shadow .08s;box-shadow:0 2px 8px rgba(0,0,0,.35);}
  .srv-card:hover{transform:translateY(-2px);border-color:#9B7EBD;box-shadow:0 8px 22px rgba(155,126,189,.16);}
  .srv-card.sel{border-color:#9B7EBD;box-shadow:0 0 0 1px #9B7EBD,0 0 22px 2px #9B7EBD55,0 0 50px #9B7EBD22;background:#3A3448;}
  .srv-name{font-size:14px;font-weight:500;color:#F5F0F2;line-height:1.3;}
  .srv-dur{font-size:11px;color:#8C84A0;margin-top:3px;}
  .srv-price{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:600;color:#9B7EBD;white-space:nowrap;}

  .sty-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;}
  .sty-card{background:#2E2A3A;border:1px solid #3E3850;border-radius:14px;padding:20px 14px 18px;cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center;transition:transform .2s,border-color .2s,box-shadow .08s;box-shadow:0 2px 8px rgba(0,0,0,.35);}
  .sty-card:hover{transform:translateY(-3px);border-color:#9B7EBD;box-shadow:0 8px 22px rgba(155,126,189,.16);}
  .sty-card.sel{border-color:#9B7EBD;box-shadow:0 0 0 1px #9B7EBD,0 0 22px 2px #9B7EBD55,0 0 50px #9B7EBD22;background:#3A3448;}
  .sty-av{width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#9B7EBD,#7A5E9C);display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:#fff;margin-bottom:10px;}
  .sty-card.any .sty-av{background:linear-gradient(135deg,#F2C4C8,#9B7EBD);font-size:22px;}
  .sty-name{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;color:#F5F0F2;}
  .sty-role{font-size:10px;color:#B4ACC0;margin-top:3px;}

  .cal-days{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:20px;}
  .cal-day{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 13px;background:#2E2A3A;border:1px solid #3E3850;cursor:pointer;min-width:52px;border-radius:12px;transition:all .2s;}
  .cal-day:hover{border-color:#9B7EBD;}
  .cal-day.sel{background:linear-gradient(135deg,#9B7EBD,#7A5E9C);border-color:#9B7EBD;box-shadow:0 0 18px 1px #9B7EBD55;}
  .cal-day.sel .cal-dn,.cal-day.sel .cal-dd{color:#fff;}
  .cal-dn{font-size:9px;letter-spacing:2px;color:#8C84A0;text-transform:uppercase;}
  .cal-dd{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:#F5F0F2;}
  .times-eye{font-size:9px;letter-spacing:4px;color:#9B7EBD;text-transform:uppercase;margin-bottom:10px;}
  .times-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:6px;}
  .t-btn{padding:9px 6px;background:#2E2A3A;border:1px solid #3E3850;color:#B4ACC0;font-size:11px;cursor:pointer;text-align:center;font-family:'Jost',sans-serif;transition:all .2s;border-radius:8px;}
  .t-btn:hover{border-color:#9B7EBD;color:#F5F0F2;}
  .t-btn.sel{background:linear-gradient(135deg,#9B7EBD,#7A5E9C);color:#fff;border-color:#9B7EBD;font-weight:600;box-shadow:0 0 18px 1px #9B7EBD55;}

  .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .f-group{display:flex;flex-direction:column;gap:6px;}
  .f-group.full{grid-column:1/-1;}
  .f-label{font-size:9px;letter-spacing:3px;color:#9B7EBD;text-transform:uppercase;}
  .f-input{background:#2E2A3A;border:1px solid #3E3850;color:#F5F0F2;padding:12px 14px;font-size:13px;font-family:'Jost',sans-serif;outline:none;transition:all .2s;width:100%;border-radius:10px;}
  .f-input:focus{border-color:#9B7EBD;box-shadow:0 0 0 3px #9B7EBD20;}
  .f-input::placeholder{color:#5A5468;}

  .sum-box{background:#2E2A3A;border:1px solid #3E3850;padding:24px;margin-bottom:20px;border-radius:16px;box-shadow:0 4px 18px rgba(0,0,0,.4);}
  .sum-preview{display:flex;gap:14px;align-items:center;padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid #3E3850;}
  .sum-icon{width:52px;height:52px;background:linear-gradient(135deg,#3E3850,#2E2A3A);border:1px solid #4A4460;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .sum-svc-name{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:#F5F0F2;}
  .sum-svc-meta{font-size:11px;color:#8C84A0;margin-top:2px;}
  .sum-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #1A1820;}
  .sum-k{font-size:10px;color:#8C84A0;letter-spacing:1px;}
  .sum-v{font-size:12px;color:#F5F0F2;font-weight:500;}
  .sum-total{display:flex;justify-content:space-between;padding-top:16px;margin-top:4px;}
  .sum-tl{font-size:10px;color:#9B7EBD;letter-spacing:3px;text-transform:uppercase;align-self:center;}
  .sum-tv{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:700;color:#9B7EBD;}

  .step-bar{display:flex;align-items:center;margin-bottom:40px;overflow-x:auto;padding-bottom:2px;}
  .step-item{display:flex;align-items:center;gap:6px;flex-shrink:0;}
  .step-circ{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;border:1.5px solid #3E3850;color:#5A5468;background:#2E2A3A;flex-shrink:0;transition:all .3s;}
  .step-circ.active{border-color:#9B7EBD;color:#9B7EBD;background:#3A3448;}
  .step-circ.done{border-color:#9B7EBD;color:#fff;background:linear-gradient(135deg,#9B7EBD,#7A5E9C);}
  .step-txt{font-size:9px;letter-spacing:1px;color:#5A5468;text-transform:uppercase;white-space:nowrap;transition:color .3s;}
  .step-txt.active{color:#9B7EBD;}
  .step-ln{flex:1;height:1px;background:#3E3850;min-width:10px;transition:background .3s;}
  .step-ln.done{background:#9B7EBD;}

  .bk-wrap{max-width:840px;margin:0 auto;padding:48px 32px;}

  .suc-wrap{text-align:center;padding:80px 32px;max-width:440px;margin:0 auto;animation:fadeUp .5s ease both;}
  .suc-icon{width:74px;height:74px;background:linear-gradient(135deg,#9B7EBD,#7A5E9C);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;font-size:32px;color:#fff;animation:pop .6s cubic-bezier(.22,1.4,.36,1) both;box-shadow:0 8px 28px #9B7EBD50;}
  .suc-title{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:700;color:#F5F0F2;margin-bottom:12px;}
  .suc-sub{font-size:13px;color:#B4ACC0;line-height:1.9;margin-bottom:24px;}
  .suc-ref{font-size:10px;color:#9B7EBD;letter-spacing:4px;text-transform:uppercase;margin-bottom:28px;padding:10px 22px;border:1px solid #3E3850;display:inline-block;border-radius:10px;background:#2E2A3A;}

  @media(max-width:640px){
    .nav{padding:12px 18px;}
    .hero{padding:48px 18px 40px;grid-template-columns:1fr;}
    .sec{padding:40px 18px;}
    .bk-wrap{padding:32px 18px;}
    .form-grid{grid-template-columns:1fr;}
    .srv-grid{grid-template-columns:1fr;}
  }
`;

interface Selection {
  cat: string | null;
  service: string | null;
  stylist: string | null;
  day: number | null;
  time: string | null;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export default function App() {
  const [view, setView] = useState<"home" | "booking">("home");
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState<Selection>({ cat: null, service: null, stylist: null, day: null, time: null });
  const [form, setForm] = useState<FormData>({ name: "", phone: "", email: "", notes: "" });
  const [booked, setBooked] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const advance = (s: number) =>
    setTimeout(() => {
      setStep(s);
      topRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 150);

  const cat = CATEGORIES.find((c) => c.id === sel.cat);
  const svc = sel.cat ? SERVICES[sel.cat]?.find((s) => s.id === sel.service) : null;
  const stylist = STYLISTS.find((s) => s.id === sel.stylist);
  const availStylists = STYLISTS.filter((s) => s.id === "any" || (sel.cat && s.tags.includes(sel.cat)));

  const start = () => {
    setSel({ cat: null, service: null, stylist: null, day: null, time: null });
    setForm({ name: "", phone: "", email: "", notes: "" });
    setBooked(false);
    setStep(0);
    setView("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{css}</style>
      <div className="bg">
        <div className="glow g1" />
        <div className="glow g2" />
        <div className="glow g3" />
      </div>

      <div className="page">
        <nav className="nav">
          <div
            onClick={() => {
              setView("home");
              setBooked(false);
            }}
            style={{ cursor: "pointer" }}
          >
            <div className="logo-main">ENANA<span>.</span></div>
            <div className="logo-sub">Ladies Salon · Dubai</div>
          </div>
          <button className="btn-gold" onClick={start}>Book Now</button>
        </nav>

        {view === "home" && (
          <>
            <div className="hero">
              <div>
                <FadeUp delay={0}><div className="hero-eye">Dubai</div></FadeUp>
                <FadeUp delay={70}><h1 className="hero-title">Beauty, <em>Elevated</em>.</h1></FadeUp>
                <FadeUp delay={130}><p className="hero-body">Hair, nails, skin & spa treatments. Book your visit in under a minute.</p></FadeUp>
                <FadeUp delay={180}>
                  <div className="hero-stats">
                    <div><div className="stat-n">4.3★</div><div className="stat-l">Rating</div></div>
                    <div><div className="stat-n">100</div><div className="stat-l">Reviews</div></div>
                  </div>
                </FadeUp>
                <FadeUp delay={230}>
                  <div className="hero-cta">
                    <button className="btn-gold" onClick={start}>Book Appointment</button>
                    <button className="btn-soft" onClick={() => document.getElementById("cat-sec")?.scrollIntoView({ behavior: "smooth" })}>View Services</button>
                  </div>
                </FadeUp>
              </div>
              <FadeUp delay={100}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
                  <div className="badge-stars">★★★★★</div>
                  <div className="badge-text">4.3 · 100 Reviews</div>
                </div>
              </FadeUp>
            </div>

            <div className="sec" id="cat-sec">
              <div className="sec-eye">What We Offer</div>
              <div className="sec-title">Explore by Category</div>
              <div className="sec-desc">Tap a category to see services and prices.</div>
              <div className="cat-grid">
                {CATEGORIES.map((c, i) => (
                  <FadeUp key={c.id} delay={i * 55}>
                    <div
                      className="cat-card"
                      onClick={() => {
                        setSel((p) => ({ ...p, cat: c.id }));
                        setView("booking");
                        setStep(1);
                      }}
                    >
                      <div className="cat-icon"><CatIcon type={c.icon} /></div>
                      <div className="cat-name">{c.name}</div>
                      <div className="cat-tag">{c.tag}</div>
                      <div className="cat-arrow">Tap to book →</div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </>
        )}

        {view === "booking" && !booked && (
          <div className="bk-wrap" ref={topRef}>
            <div className="step-bar">
              {STEPS.map((s, i) => (
                <div key={i} className="step-item" style={{ flex: i < STEPS.length - 1 ? 1 : 0 }}>
                  <div className={`step-circ ${i < step ? "done" : i === step ? "active" : ""}`}>{i < step ? "✓" : i + 1}</div>
                  <div className={`step-txt ${i === step ? "active" : ""}`}>{s}</div>
                  {i < STEPS.length - 1 && <div className={`step-ln ${i < step ? "done" : ""}`} />}
                </div>
              ))}
            </div>

            {step === 0 && (
              <FadeUp>
                <div className="sec-eye">Step 1</div>
                <div className="sec-title">Choose a Category</div>
                <div className="sec-desc">What are you here for today?</div>
                <div className="cat-grid">
                  {CATEGORIES.map((c, i) => (
                    <FadeUp key={c.id} delay={i * 45}>
                      <div
                        className={`cat-card ${sel.cat === c.id ? "sel" : ""}`}
                        onClick={() => {
                          setSel((p) => ({ ...p, cat: c.id, service: null, stylist: null }));
                          advance(1);
                        }}
                      >
                        <div className="cat-icon"><CatIcon type={c.icon} /></div>
                        <div className="cat-name">{c.name}</div>
                        <div className="cat-tag">{c.tag}</div>
                      </div>
                    </FadeUp>
                  ))}
                </div>
              </FadeUp>
            )}

            {step === 1 && (
              <FadeUp>
                <div className="sec-eye">Step 2 · {cat?.name}</div>
                <div className="sec-title">Select Your Service</div>
                <div className="sec-desc">Real prices, shown upfront.</div>
                <div className="srv-grid">
                  {(sel.cat ? SERVICES[sel.cat] : []).map((s, i) => (
                    <FadeUp key={s.id} delay={i * 25}>
                      <div
                        className={`srv-card ${sel.service === s.id ? "sel" : ""}`}
                        onClick={() => {
                          setSel((p) => ({ ...p, service: s.id }));
                          advance(2);
                        }}
                      >
                        <div><div className="srv-name">{s.name}</div><div className="srv-dur">{s.dur}</div></div>
                        <div className="srv-price">AED {s.price}</div>
                      </div>
                    </FadeUp>
                  ))}
                </div>
                <div style={{ marginTop: 20 }}><button className="btn-soft" onClick={() => setStep(0)}>← Change Category</button></div>
              </FadeUp>
            )}

            {step === 2 && (
              <FadeUp>
                <div className="sec-eye">Step 3</div>
                <div className="sec-title">Choose Your Specialist</div>
                <div className="sec-desc">Pick a favourite — or let us assign the best available.</div>
                <div className="sty-grid">
                  {availStylists.map((s, i) => (
                    <FadeUp key={s.id} delay={i * 40}>
                      <div
                        className={`sty-card ${s.id === "any" ? "any" : ""} ${sel.stylist === s.id ? "sel" : ""}`}
                        onClick={() => {
                          setSel((p) => ({ ...p, stylist: s.id }));
                          advance(3);
                        }}
                      >
                        <div className="sty-av">{s.initials}</div>
                        <div className="sty-name">{s.name}</div>
                        <div className="sty-role">{s.role}</div>
                      </div>
                    </FadeUp>
                  ))}
                </div>
                <div style={{ marginTop: 20 }}>
                  <button
                    className="btn-soft"
                    onClick={() => {
                      setSel((p) => ({ ...p, stylist: "any" }));
                      advance(3);
                    }}
                  >
                    Skip — No preference →
                  </button>
                </div>
              </FadeUp>
            )}

            {step === 3 && (
              <FadeUp>
                <div className="sec-eye">Step 4</div>
                <div className="sec-title">Pick a Date & Time</div>
                <div className="sec-desc" style={{ marginBottom: 18 }}>July 2026</div>
                <div className="cal-days">
                  {DAYS.map((d, i) => (
                    <div key={i} className={`cal-day ${sel.day === i ? "sel" : ""}`} onClick={() => setSel((p) => ({ ...p, day: i, time: null }))}>
                      <div className="cal-dn">{d}</div><div className="cal-dd">{DATES[i]}</div>
                    </div>
                  ))}
                </div>
                {sel.day !== null && (
                  <FadeUp>
                    <div className="times-eye">Available Times</div>
                    <div className="times-grid">
                      {TIMES.map((t, i) => (
                        <div
                          key={i}
                          className={`t-btn ${sel.time === t ? "sel" : ""}`}
                          onClick={() => {
                            setSel((p) => ({ ...p, time: t }));
                            advance(4);
                          }}
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  </FadeUp>
                )}
              </FadeUp>
            )}

            {step === 4 && (
              <FadeUp>
                <div className="sec-eye">Step 5</div>
                <div className="sec-title">Your Details</div>
                <div className="sec-desc">So we can confirm your appointment.</div>
                <div className="form-grid">
                  <div className="f-group">
                    <label className="f-label">Full Name *</label>
                    <input className="f-input" placeholder="Your name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div className="f-group">
                    <label className="f-label">Phone *</label>
                    <input className="f-input" placeholder="+971 5X XXX XXXX" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                  </div>
                  <div className="f-group full">
                    <label className="f-label">Email (optional)</label>
                    <input className="f-input" placeholder="your@email.com" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
                  </div>
                  <div className="f-group full">
                    <label className="f-label">Special Requests</label>
                    <input className="f-input" placeholder="Any notes for us..." value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} />
                  </div>
                </div>
              </FadeUp>
            )}

            {step === 5 && (
              <FadeUp>
                <div className="sec-eye">Step 6</div>
                <div className="sec-title">Review & Confirm</div>
                <div className="sec-desc">One last look before we lock it in.</div>
                <div className="sum-box">
                  <div className="sum-preview">
                    <div className="sum-icon"><CatIcon type={cat?.icon} size={28} /></div>
                    <div><div className="sum-svc-name">{svc?.name}</div><div className="sum-svc-meta">{cat?.name} · {svc?.dur}</div></div>
                  </div>
                  <div className="sum-row"><span className="sum-k">Specialist</span><span className="sum-v">{stylist?.id === "any" ? "First available" : stylist?.name}</span></div>
                  <div className="sum-row"><span className="sum-k">Date</span><span className="sum-v">{sel.day !== null ? `${DAYS[sel.day]}, ${DATES[sel.day]} July 2026` : "—"}</span></div>
                  <div className="sum-row"><span className="sum-k">Time</span><span className="sum-v">{sel.time}</span></div>
                  <div className="sum-row"><span className="sum-k">Name</span><span className="sum-v">{form.name}</span></div>
                  <div className="sum-row"><span className="sum-k">Phone</span><span className="sum-v">{form.phone}</span></div>
                  {form.notes && <div className="sum-row"><span className="sum-k">Notes</span><span className="sum-v">{form.notes}</span></div>}
                  <div className="sum-total"><span className="sum-tl">Total</span><span className="sum-tv">AED {svc?.price}</span></div>
                </div>
              </FadeUp>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 36 }}>
              <button className="btn-soft" onClick={() => (step > 0 ? setStep((s) => s - 1) : setView("home"))}>← {step > 0 ? "Back" : "Home"}</button>
              {step === 4 && <button className="btn-gold" disabled={!form.name || !form.phone} onClick={() => advance(5)}>Review →</button>}
              {step === 5 && <button className="btn-gold" onClick={() => setBooked(true)}>Confirm Booking</button>}
            </div>
          </div>
        )}

        {view === "booking" && booked && (
          <div className="suc-wrap">
            <Sparks />
            <div className="suc-icon">✓</div>
            <h2 className="suc-title">You&apos;re Booked!</h2>
            <p className="suc-sub">
              Your appointment at <strong style={{ color: "#9B7EBD" }}>Enana Ladies Salon</strong> is confirmed. We&apos;ll send a reminder to{" "}
              <strong style={{ color: "#9B7EBD" }}>{form.phone}</strong> before your visit.
            </p>
            <div className="suc-ref">Ref · ENL-{String(Math.floor(Math.random() * 9000) + 1000)}</div>
            <button
              className="btn-gold"
              onClick={() => {
                setView("home");
                setBooked(false);
              }}
            >
              Back to Home
            </button>
          </div>
        )}
      </div>
    </>
  );
}
