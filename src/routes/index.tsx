import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, X, Circle, Play, Ticket, QrCode, Calendar, Sparkles, Moon, ChevronDown, Users, BarChart3, Mail, MessageCircle, Shield, Palette, Gamepad2, Vote } from "lucide-react";
import heroHeadphones from "@/assets/hero-headphones.jpg";
import checkin from "@/assets/checkin.jpg";
import celebrate from "@/assets/celebrate.jpg";
import mascot from "@/assets/mascot.png";

export const Route = createFileRoute("/")({
  component: Landing,
});

/* ---------- Small UI primitives ---------- */

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16 0 L18 14 L32 16 L18 18 L16 32 L14 18 L0 16 L14 14 Z" />
    </svg>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden>
      <path d="M20 0 C22 12 28 18 40 20 C28 22 22 28 20 40 C18 28 12 22 0 20 C12 18 18 12 20 0 Z" />
    </svg>
  );
}

function LogoTicket({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-0 ${className}`}>
      <span className="relative inline-flex items-center bg-green text-ink font-extrabold px-3 py-1.5 rounded-l-md">
        <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-paper rounded-full border border-ink/10" />
        BYOT
      </span>
      <span className="w-2" />
      <span className="relative inline-flex items-center bg-green text-ink font-extrabold px-3 py-1.5 rounded-r-md">
        <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-paper rounded-full border border-ink/10" />
        Pass
      </span>
    </div>
  );
}

function DarkPill({ children }: { children: React.ReactNode }) {
  return (
    <a href="#host" className="btn-dark group hover:scale-[1.02]">
      <span className="btn-dark-arrow"><ArrowRight className="w-4 h-4" /></span>
      <span>{children}</span>
    </a>
  );
}

/* ---------- Sections ---------- */

function Nav() {
  return (
    <header className="sticky top-4 z-40 mx-auto max-w-7xl px-4">
      <nav className="flex items-center justify-between rounded-full bg-card/70 backdrop-blur-md border border-border px-4 py-3 shadow-[0_1px_0_0_oklch(0.14_0.01_260/0.04)]">
        <LogoTicket />
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-soft">
          <a href="#customers" className="hover:text-ink">Customers</a>
          <a href="#features" className="hover:text-ink">Features</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
          <a href="#blogs" className="hover:text-ink">Blogs</a>
        </div>
        <div className="flex items-center gap-3">
          <button aria-label="Toggle theme" className="hidden sm:inline-flex w-9 h-9 items-center justify-center rounded-full border border-border bg-card">
            <Moon className="w-4 h-4" />
          </button>
          <div className="hidden lg:flex items-center gap-2 pill px-3 py-1.5">
            <div className="flex -space-x-2">
              <span className="w-6 h-6 rounded-full bg-green" />
              <span className="w-6 h-6 rounded-full bg-ink" />
              <span className="w-6 h-6 rounded-full bg-green-soft" />
            </div>
            <span className="text-sm font-semibold">1.2k Organizers</span>
          </div>
          <a href="#dashboard" className="btn-green pl-4">
            <span>Go To Dashboard</span>
            <span className="w-8 h-8 rounded-full bg-ink text-paper inline-flex items-center justify-center">
              <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden paper-lines">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 relative">
        {/* Left annotation */}
        <div className="hidden lg:block absolute left-6 top-24 text-sm">
          <Sparkle className="w-6 h-6 text-green mb-3" />
          <ul className="space-y-1.5 text-ink-soft">
            <li>Exhibitions</li>
            <li>Conferences</li>
            <li>Committee</li>
            <li>Workshops</li>
            <li>Webinars</li>
          </ul>
        </div>

        {/* Right annotation */}
        <div className="hidden lg:block absolute right-6 top-24 max-w-xs text-sm text-ink-soft leading-relaxed">
          <span className="text-green font-semibold">Trusted by 360+ organizers</span> — from startup expos, art shows, and community meetups to college fests and coding bootcamps.
        </div>

        <h1 className="font-display text-center text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.98] tracking-tight max-w-5xl mx-auto">
          <span className="block">Where Events <Sparkle className="inline-block w-10 h-10 md:w-14 md:h-14 text-green align-middle mx-2" /></span>
          <span className="block">Begin, and Memories</span>
          <span className="block mt-2">
            <span className="text-green italic">Get Made</span>
            <span className="mx-3"> with BYOT</span>
            <img src={mascot} alt="" width={64} height={64} className="inline-block w-14 h-14 md:w-20 md:h-20 align-middle -translate-y-2" />
          </span>
        </h1>

        <div className="flex justify-center mt-10">
          <DarkPill>Host With Us Now</DarkPill>
        </div>

        {/* Logo strip */}
        <div className="mt-20 border-y border-border py-8">
          <div className="flex items-center gap-12 overflow-hidden text-ink-soft/70 font-grotesk font-semibold text-lg whitespace-nowrap [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            {["KERALA STARTUP MISSION","EkStep","ACTIZO","sunbird","INITCREW","SCALEUP 2024","NES COLLEGE","EVOLVE","FAYA:80","IEEE","ELEVATE","IN50HRS","LAUNCHPAD KERALA"].concat(["KERALA STARTUP MISSION","EkStep","ACTIZO","sunbird","INITCREW"]).map((n,i)=>(
              <span key={i} className="tracking-widest">{n}</span>
            ))}
          </div>
        </div>

        {/* Feature card row */}
        <div className="mt-10 grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-3 bg-ink text-paper rounded-3xl p-5 flex flex-col justify-between min-h-[220px]">
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-paper text-ink rounded-full px-3 py-1.5">
                <span className="text-sm font-semibold">Personal Ticket Page</span>
                <span className="w-6 h-6 rounded-full bg-green inline-flex items-center justify-center"><ArrowRight className="w-3 h-3" /></span>
              </div>
              <div className="flex items-center justify-between bg-paper text-ink rounded-full px-3 py-1.5">
                <span className="w-6 h-6 rounded-full bg-green inline-flex items-center justify-center"><ArrowRight className="w-3 h-3" /></span>
                <span className="text-sm font-semibold pr-2">Networking Games</span>
              </div>
              <div className="flex items-center justify-between bg-paper text-ink rounded-full px-3 py-1.5">
                <span className="text-sm font-semibold">Community Building</span>
                <span className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="col-span-6 md:col-span-3 rounded-3xl bg-card border border-border p-5 min-h-[220px] flex items-end">
            <img src={heroHeadphones} alt="Attendee" width={400} height={400} loading="lazy" className="w-full rounded-2xl object-cover" />
          </div>

          <div className="col-span-6 md:col-span-2 rounded-3xl overflow-hidden bg-[oklch(0.9_0.05_290)] min-h-[220px] relative">
            <img src={checkin} alt="Check-in" width={400} height={400} loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute top-3 left-3 bg-paper rounded-full px-2 py-1 text-xs font-bold">CHECK-IN</span>
          </div>

          <div className="col-span-6 md:col-span-2 rounded-3xl overflow-hidden bg-green min-h-[220px] flex items-end">
            <img src={celebrate} alt="Celebrate" width={400} height={400} loading="lazy" className="w-full object-cover" />
          </div>

          <div className="col-span-6 md:col-span-2 rounded-3xl bg-ink text-paper p-5 min-h-[220px] flex flex-col justify-between">
            <p className="text-sm leading-snug"><span className="text-green font-bold">The all-in-one event OS that</span> makes ticketing seamless, check-ins instant, and your guests go, "Whoa, that was smooth."</p>
            <div className="flex justify-center">
              <svg viewBox="0 0 80 80" className="w-16 h-16"><circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="6"/><circle cx="40" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="6"/><circle cx="40" cy="40" r="8" fill="currentColor"/></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionBar() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <div className="flex items-center justify-between rounded-full bg-card border border-border px-3 py-3">
        <button className="pill px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">Why Us <ChevronDown className="w-4 h-4"/></button>
        <div className="flex items-center gap-3 text-lg font-semibold">
          <Sparkle className="w-5 h-5 text-green"/>
          Trusted On <a href="#shows" className="underline underline-offset-4">Shows</a> <ArrowRight className="w-5 h-5"/>
        </div>
        <button className="pill px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">Features <ChevronDown className="w-4 h-4"/></button>
      </div>
    </div>
  );
}

function Features() {
  const cards = [
    { title: "Tickets That Feel Like You", body: "Custom-designed passes that match your vibe — logo, color, style. Every ticket becomes a micro-brand.", icon: <Ticket className="w-6 h-6"/>, bg: "bg-green", darkText: false },
    { title: "Design Without the Drama", body: "Use our no-code editor to brand forms, event pages, and preview cards. Your aesthetic, from signup to check-in.", icon: <Palette className="w-6 h-6"/>, bg: "bg-green", darkText: false, big: true },
    { title: "Gamify Everything", body: "Add scratch cards, lucky draws, and leaderboards to boost participation. Fun meets function — and your crowd stays longer.", icon: <Gamepad2 className="w-6 h-6"/>, bg: "bg-card border border-border" },
    { title: "Hoogo: The Human Bingo", body: "Turn strangers into squads — with our networking bingo game. Attendees connect, compete, and click instantly.", icon: <Users className="w-6 h-6"/>, bg: "bg-card border border-border" },
  ];

  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-16">
      <div className="rounded-[2rem] bg-card border border-border p-8 md:p-14">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-12">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
            Get Started with <span className="inline-flex items-center gap-1"><span className="w-4 h-4 rounded-full bg-green"/><span className="w-4 h-4 rounded-full bg-green"/></span>
            <br/>
            <Sparkle className="inline w-8 h-8 text-green mr-2"/> Your Favourite Features
          </h2>
          <div className="text-right space-y-2">
            <Sparkle className="inline w-8 h-8 text-green"/>
            <div className="text-green font-semibold underline underline-offset-4 flex items-center justify-end gap-1">Event Branding & Gamification <ArrowUpRight className="w-4 h-4"/></div>
            <div className="text-ink font-semibold underline underline-offset-4 flex items-center justify-end gap-1">Management & Insights <ArrowUpRight className="w-4 h-4"/></div>
            <div className="text-ink font-semibold underline underline-offset-4 flex items-center justify-end gap-1">On-Site Tools <ArrowUpRight className="w-4 h-4"/></div>
            <div className="flex gap-1.5 justify-end mt-3">
              <span className="w-2 h-2 rounded-full bg-green"/>
              <span className="w-2 h-2 rounded-full bg-border"/>
              <span className="w-2 h-2 rounded-full bg-border"/>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1 */}
          <div className="rounded-3xl bg-muted p-5 flex flex-col">
            <div className="rounded-2xl bg-green p-6 flex items-center gap-3 min-h-[220px]">
              <div className="flex-1 flex justify-center">
                <svg viewBox="0 0 100 100" className="w-24 h-24"><path d="M50 5 L60 40 L95 50 L60 60 L50 95 L40 60 L5 50 L40 40 Z" fill="var(--ink)"/></svg>
              </div>
              <div className="bg-ink rounded-xl p-3 space-y-2 w-40">
                <div className="bg-paper/10 border border-paper/20 rounded-md px-2 py-1 text-xs text-paper">Salooms Jr</div>
                <div className="bg-paper/10 border border-paper/20 rounded-md px-2 py-1 text-xs text-paper">MMP123456</div>
                <div className="bg-paper rounded-md p-2 flex items-center justify-center">
                  <QrCode className="w-10 h-10 text-ink"/>
                </div>
                <div className="w-7 h-7 rounded-full bg-green flex items-center justify-center ml-auto"><ArrowRight className="w-3 h-3"/></div>
              </div>
            </div>
            <h3 className="mt-5 font-display text-2xl">Tickets That Feel Like You</h3>
            <p className="text-ink-soft text-sm mt-2">Custom-designed passes that match your vibe — logo, color, style. Every ticket becomes a micro-brand.</p>
          </div>

          {/* Card 2 big */}
          <div className="rounded-3xl bg-green p-8 text-ink flex flex-col justify-between min-h-[420px] relative overflow-hidden">
            <div>
              <h3 className="font-display text-3xl md:text-4xl">Design Without the Drama</h3>
              <p className="mt-4 text-ink/80 max-w-sm">Use our no-code editor to brand forms, event pages, and preview cards. Your aesthetic, from signup to check-in.</p>
            </div>
            <svg viewBox="0 0 400 100" className="w-full text-paper" preserveAspectRatio="none">
              <path d="M0 60 Q 25 0 50 60 T 100 60 T 150 60 T 200 60 T 250 60 T 300 60 T 350 60 T 400 60 V100 H0 Z" fill="currentColor"/>
            </svg>
            <DarkPill>Host With Us Now</DarkPill>
          </div>

          {/* Card 3 stack */}
          <div className="flex flex-col gap-4">
            <div className="rounded-3xl bg-card border border-border p-6">
              <h3 className="font-display text-2xl">Gamify Everything</h3>
              <p className="text-ink-soft text-sm mt-2">Add scratch cards, lucky draws, and leaderboards to boost participation. Fun meets function — and your crowd stays longer.</p>
              <div className="mt-4"><DarkPill>Host With Us Now</DarkPill></div>
            </div>
            <div className="rounded-3xl bg-card border border-border p-6 relative">
              <h3 className="font-display text-2xl">Hoogo: The Human Bingo</h3>
              <p className="text-sm mt-2"><span className="text-green font-semibold">Turn strangers into squads</span> — with our networking bingo game. Attendees connect, compete, and click instantly.</p>
              <img src={mascot} alt="" className="absolute -top-4 right-4 w-20 h-20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function JusVote() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-8">
      <div className="rounded-[2rem] bg-card border border-border p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-green p-6 min-h-[300px] flex flex-col justify-between relative overflow-hidden">
          <p className="text-ink font-medium leading-snug">Results update instantly on-screen, cutting the suspense and avoiding disputes. It's voting that's transparent, fair, and built for the pace of live events.</p>
          <DarkPill>Check out JusVote</DarkPill>
          <svg viewBox="0 0 200 200" className="absolute -right-10 -bottom-10 w-56 h-56 text-paper/60" fill="none" stroke="currentColor" strokeWidth="8">
            <circle cx="100" cy="100" r="20"/><circle cx="100" cy="100" r="45"/><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="95"/>
          </svg>
        </div>
        <div className="rounded-3xl bg-ink text-paper p-6 min-h-[300px] flex flex-col">
          <p className="text-lg">Crowd-driven votes keep the energy high and the process clean.</p>
          <div className="mt-auto flex items-center justify-center">
            <Vote className="w-24 h-24 text-green"/>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-3xl bg-muted p-6 flex-1">
            <h3 className="font-display text-2xl">Instant and digital.</h3>
          </div>
          <div className="rounded-3xl bg-card border border-border p-6 flex-1">
            <h3 className="font-display text-2xl">Works Anywhere</h3>
            <p className="text-ink-soft text-sm mt-2">From talent shows to startup pitch days, JusVote adapts to any judging format.</p>
            <div className="mt-4"><DarkPill>Host With Us Now</DarkPill></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const avatars = [1,2,3,4,5,6,7,8,9];
  return (
    <section id="customers" className="mx-auto max-w-7xl px-6 py-24 relative">
      <h2 className="font-display text-5xl md:text-7xl leading-[0.95] max-w-3xl">
        Listen to what <Sparkle className="inline w-8 h-8 text-green"/>
        <br/>
        <Sparkle className="inline w-8 h-8 text-green mr-2"/> our Latest Clients say
      </h2>
      <div className="flex items-center justify-center gap-2 mt-16">
        {avatars.map((i) => {
          const active = i === 5;
          const size = active ? 160 : (Math.abs(5-i) === 1 ? 110 : Math.abs(5-i) === 2 ? 95 : 80);
          return (
            <div key={i} style={{ width: size, height: size }} className={`rounded-full flex items-center justify-center ${active ? "bg-[oklch(0.45_0.06_150)]" : "bg-cream border border-border"}`}>
              {active ? (
                <div className="w-16 h-16 rounded-full bg-paper/90 flex items-center justify-center">
                  <Play className="w-8 h-8 text-ink ml-1" fill="currentColor"/>
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-ink-soft/20"/>
              )}
            </div>
          );
        })}
      </div>
      <div className="text-center mt-6">
        <p className="font-semibold">Event Organizer – Dine</p>
        <div className="mt-3 flex justify-center gap-0.5">
          {Array.from({length:20}).map((_,i)=>(
            <span key={i} className="w-0.5 bg-ink" style={{height: 6 + Math.abs(Math.sin(i))*20}}/>
          ))}
        </div>
      </div>
      <div className="absolute right-10 top-24 flex flex-wrap gap-1.5 max-w-[200px]">
        {Array.from({length:15}).map((_,i)=>(
          <span key={i} className={`w-2 h-2 rounded-full ${i===6?"bg-green":"bg-ink/20"}`}/>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const plans = ["Free","Starter","Pro","Community","NGO"];
  type Cell = boolean | "partial" | string;
  const rows: Array<{ label: string; cells: Cell[]; section?: string }> = [
    { label: "Core", cells: [], section: "Core" },
    { label: "Registration Limit", cells: ["100/event","500/event","Unlimited","1000/event","2000/event"] },
    { label: "Registration Flows (Single, Multiple, Team)", cells: [true,true,true,true,true] },
    { label: "Coupon Code Support", cells: [false,true,true,true,true] },
    { label: "Form Builder", cells: [true,true,true,true,true] },
    { label: "Check-in (Online & Offline)", cells: [true,true,true,true,true] },
    { label: "Event Insights", cells: [], section: "Event Insights" },
    { label: "Insights & Analytics", cells: [false,true,true,true,true] },
    { label: "Schedule / Agenda", cells: [false,true,true,"partial:Basic",true] },
    { label: "Post-Event Emails", cells: ["partial:Default only",true,true,true,true] },
    { label: "CSV Export", cells: [false,true,true,true,true] },
    { label: "Google Sheets Export", cells: [false,true,true,false,true] },
    { label: "Tracking & Certificates", cells: [], section: "Tracking & Certificates" },
    { label: "UTM Tracking", cells: [false,true,true,true,true] },
    { label: "Certificates", cells: [false,true,true,true,true] },
    { label: "AI Form Builder / Voice Filler", cells: [false,true,true,true,true] },
    { label: "Support", cells: [], section: "Support" },
    { label: "Support", cells: ["partial:48 hrs response","Email & WhatsApp, within 24hr support","Dedicated 24×7","partial:24–48hr support",true] },
    { label: "Advanced Features", cells: [], section: "Advanced Features" },
    { label: "Affiliate / Referral Module", cells: [false,false,true,false,true] },
    { label: "Bulk Import (Excel)", cells: [false,true,true,false,true] },
    { label: "Sub Events & Sub Venues", cells: [false,true,true,false,true] },
    { label: "Custom Mail Template", cells: [false,true,true,false,true] },
    { label: "WhatsApp Integration (Blast + Reminder)", cells: [false,true,true,false,true] },
    { label: "SMTP Integration", cells: [false,true,true,false,true] },
    { label: "Payment Collection", cells: [false,true,true,false,true] },
  ];

  const renderCell = (c: Cell) => {
    if (c === true) return <Check className="w-5 h-5"/>;
    if (c === false) return <div className="w-5 h-5 rounded-full bg-ink text-paper flex items-center justify-center"><X className="w-3 h-3"/></div>;
    if (typeof c === "string" && c.startsWith("partial:")) {
      return <div className="flex items-center gap-2"><Circle className="w-4 h-4" fill="currentColor"/> <span className="text-sm">({c.replace("partial:","")})</span></div>;
    }
    if (typeof c === "string") return <span className="text-sm">{c}</span>;
    return null;
  };

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-16">
      <div className="rounded-[2rem] bg-card border border-border p-8 md:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              Lets find the <Sparkle className="inline w-8 h-8 text-green"/>
              <br/>
              <Sparkle className="inline w-8 h-8 text-green mr-2"/> Right plan for you
            </h2>
            <p className="mt-6 font-display text-3xl">What's the difference?</p>
          </div>
          <div className="justify-self-end">
            <img src={heroHeadphones} alt="" width={400} height={400} loading="lazy" className="w-64 rounded-3xl"/>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-6 text-sm">
          <span className="inline-flex items-center gap-2"><Check className="w-4 h-4"/> Available</span>
          <span className="inline-flex items-center gap-2"><div className="w-5 h-5 rounded-full bg-ink text-paper flex items-center justify-center"><X className="w-3 h-3"/></div> Not Available</span>
          <span className="inline-flex items-center gap-2"><Circle className="w-4 h-4" fill="currentColor"/> Partial Access</span>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 pr-4 font-display text-2xl">Features</th>
                {plans.map(p=>(<th key={p} className="py-4 px-4 font-display text-2xl">{p}</th>))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r,i)=> r.section ? (
                <tr key={i}><td colSpan={6} className="pt-8 pb-3 font-display text-2xl">{r.section}</td></tr>
              ) : (
                <tr key={i} className="border-b border-border/70">
                  <td className="py-4 pr-4 text-ink-soft">{r.label}</td>
                  {r.cells.map((c,j)=>(<td key={j} className="py-4 px-4">{renderCell(c)}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const chips = [
    ["Event Design", Calendar],
    ["Invites and Reminders", Mail],
    ["Guest Management", Users],
    ["Ticketing", Ticket],
    ["Reporting", BarChart3],
    ["Attendance Insights", QrCode],
    ["Team Management", Users],
    ["On-site Tools", Sparkles],
    ["Security and Compliance", Shield],
    ["Integrations", MessageCircle],
  ] as const;
  return (
    <footer className="mx-auto max-w-7xl px-6 pb-10">
      <div className="rounded-[2rem] bg-card border border-border p-8 md:p-14 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-border pb-6">
          <p className="text-sm text-ink-soft">BYOT © 2025 – 2026 All rights reserved.</p>
          <div className="flex flex-wrap gap-6 text-sm font-medium">
            <a href="#">Customers</a><a href="#">Blogs</a><a href="#">Pricing</a>
            <a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a>
            <a href="#">Refund Policy</a><a href="#">Cancellation Policy</a><a href="#">llms.txt</a>
          </div>
          <LogoTicket />
        </div>

        <div className="text-center py-10">
          <p className="font-display text-3xl md:text-4xl leading-tight">
            We are BYOT, here to make your event<br/>Organising Experience easier and fun
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {chips.map(([label, Icon]) => (
            <span key={label} className="pill inline-flex items-center gap-2 px-4 py-2 text-sm font-medium">
              <Icon className="w-4 h-4"/> {label}
            </span>
          ))}
        </div>

        <p className="text-center text-sm text-ink-soft mt-10">Designed and Concept by Salooms Inc.</p>
        <div className="absolute left-0 right-0 bottom-0 h-1 bg-green"/>
      </div>
    </footer>
  );
}

function StickyCTA() {
  return (
    <a href="#host" className="fixed bottom-6 right-6 z-50 btn-dark shadow-2xl">
      <span className="btn-dark-arrow"><ArrowRight className="w-4 h-4"/></span>
      <span>Host with us Now</span>
    </a>
  );
}

/* ---------- Page ---------- */

function Landing() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="pt-4">
        <Nav />
      </div>
      <Hero />
      <SectionBar />
      <Features />
      <JusVote />
      <Testimonials />
      <Pricing />
      <Footer />
      <StickyCTA />
    </main>
  );
}
