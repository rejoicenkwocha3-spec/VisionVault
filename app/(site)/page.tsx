import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HeroScene, LidarViz, CurateViz, EvalViz, ScenePanel, DotsViz } from '@/components/visuals';
import { Btn, CtaBand } from '@/components/ui';

const physical = [
  { t: 'World Models & VLA', d: 'From VLA models to world simulators, VisionVault supplies the multimodal data infrastructure these systems depend on.', href: '/world-models', tone: '#ebe7e2' },
  { t: 'Robotics & Humanoids', d: 'Train robotic perception, manipulation and embodied AI across RGB, depth, LiDAR and force/torque signals.', href: '/robotics-and-humanoids', tone: '#e8eed9' },
  { t: 'Autonomous Vehicles & ADAS', d: 'Build perception stacks on synchronised LiDAR, camera and radar with full 3D scene visualisation.', href: '/autonomous-vehicles-and-adas', tone: '#c9cbcc' },
  { t: 'Drones & Aerial Autonomy', d: 'Manage multi-sensor datasets for autonomous navigation, inspection and monitoring.', href: '/drones-and-aerial-systems', tone: '#e0e5ea' },
  { t: 'Industrial & Manufacturing', d: 'Train AI that watches and reacts to complex physical sites across retail, construction and warehouses.', href: '/smart-spaces', tone: '#ddd3c9' },
];
const enterprise = [
  ['Healthcare & Surgical AI', 'Explore healthcare', '/healthcare-ai'], ['Frontier & Generative AI', 'Explore generative AI', '/frontier-and-generative-ai'],
  ['Video Intelligence', 'Explore video intelligence', '/video-intelligence-and-smart-cities'], ['Defense', 'Explore defense', '/defense-ai'],
  ['Sports AI', 'Explore sports AI', '/sports-ai'], ['Voice AI', 'Explore voice AI', '/audio-ai'],
];
const stories = [
  { q: 'We have far more confidence that our machines can complete their missions reliably.', h: 'Forterra sped up model iteration by 50% for autonomous ground systems', p: 'With VisionVault, Forterra gathers ten times more ground truth, at higher quality, with far less engineering effort — and its vehicles now finish missions with confidence.', s: [['50%', 'faster model iteration'], ['10x', 'more real-world data']], href: '/customers/forterra' },
  { q: 'We chose VisionVault for its flexibility and the infrastructure behind it.', h: 'UiPath reached near 99% model accuracy', p: 'UiPath annotates and manages image and text training data in one place. With real pipeline visibility the team grew its dataset tenfold and sharply improved table-extraction accuracy.', s: [['10x', 'dataset growth'], ['4x', 'lower error rate']], href: '/customers/uipath' },
  { q: 'VisionVault lets us focus on what actually matters.', h: 'MMI is building the future of digital surgery', p: 'MMI works where robotics, computer vision and AI meet. As their vision work scaled, manual handling became a bottleneck — VisionVault became the backbone of their data workflow.', s: [], href: '/customers/mmi' },
];

export default function Home() {
  return (
    <>
      {/* 1 Hero */}
      <section className="gutter pt-6">
        <div className="relative flex min-h-[640px] items-center justify-center overflow-hidden rounded-card text-center text-white sm:min-h-[820px]">
          <HeroScene />
          <div className="relative z-10 px-6 reveal">
            <h1 className="h-display mx-auto max-w-5xl">Train and run AI on the right data</h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg sm:text-2xl">The data infrastructure layer for visual and Physical AI teams — multimodal by design, from pre- and post-training to deployment.</p>
            <div className="mt-10"><Btn href="/book-demo" kind="lime">Book a demo</Btn></div>
          </div>
        </div>
      </section>

      {/* 2 Platform overview */}
      <section className="gutter py-20 text-center sm:py-32">
        <h2 className="h-section mx-auto max-w-4xl">Manage, curate, and annotate AI data</h2>
        <p className="mx-auto mt-5 max-w-2xl text-xl">With customisable multimodal workflows and native agent integrations.</p>
      </section>
      <section className="gutter space-y-6 pb-10">
        <div className="grid items-center gap-10 rounded-card bg-surface p-5 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:p-14">
          <LidarViz className="aspect-[4/3] w-full" />
          <div><h3 className="h-card">Label and annotate</h3>
            <p className="mt-6 max-w-md text-lg">Native video annotation, LiDAR, audio, text and sensor fusion inside one workflow. Label lineage and quality controls are built in for production scale.</p>
            <div className="mt-8"><Btn href="/annotate">Explore annotation &amp; labeling</Btn></div></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[{ v: <CurateViz className="aspect-[4/3]" />, t: 'Curate and collect', d: 'Collect from dedicated facilities or your own fleet, then use embedding-style search and model-in-the-loop curation to surface rare edge cases and close distribution gaps.', b: 'Explore data collection & curation', h: '/curation' },
            { v: <EvalViz className="aspect-[4/3]" />, t: 'Align and evaluate', d: 'Orchestrate RLHF, rubric-based scoring and pairwise comparison for models in production. Find where your AI fails and route it straight back into training.', b: 'Explore model alignment', h: '/post-training-alignment' }].map((c) => (
            <div key={c.t}>{c.v}<h3 className="h-card mt-8">{c.t}</h3><p className="mt-4 max-w-lg text-lg">{c.d}</p><div className="mt-6"><Btn href={c.h}>{c.b}</Btn></div></div>))}
        </div>
      </section>

      {/* 3 DaaS */}
      <section className="mt-16 bg-mist px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-10">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">One platform. Full data pipeline.</p>
        <h2 className="h-section mx-auto max-w-5xl">Data-as-a-Service for production-grade AI</h2>
        <p className="mx-auto mt-6 max-w-3xl text-xl">Access expert annotators, domain specialists and managed collection pipelines — fully integrated with the VisionVault platform.</p>
        <div className="mt-14 grid gap-8 text-left md:grid-cols-3">
          {[['arms', 'Annotation', 'Vetted domain experts matched to your task, across physical AI, multimodal systems and LLMs.', 'Explore data annotation', '/data-annotation'],
            ['teleop', 'Data collection', 'Training-ready data for physical AI, gathered by in-field operators and at our teleoperation facilities.', 'Explore data collection', '/data-collection'],
            ['warehouse', 'Physical AI data', 'The end-to-end data partner for physical AI, from collection through to deployment feedback.', 'Explore Physical AI data', '/physical-ai-data']].map(([k, t, d, b, h]) => (
            <div key={t}><ScenePanel kind={k as 'arms'} className="aspect-[2.3/1] w-full" /><h3 className="mt-7 text-[2.6rem] font-light tracking-tight">{t}</h3><p className="mt-4 min-h-[5.5rem] text-[17px]">{d}</p><div className="mt-5"><Btn href={h}>{b}</Btn></div></div>))}
        </div>
      </section>

      {/* 4 Customers */}
      <section className="gutter py-20 sm:py-28">
        <p className="mb-10 text-center font-mono text-xs uppercase tracking-[0.18em] text-muted">Our Customers</p>
        <div className="space-y-6">
          {stories.map((s, i) => (
            <div key={s.h} className={`grid gap-10 rounded-card p-6 sm:p-12 lg:grid-cols-2 ${i === 0 ? 'bg-night text-white' : i === 1 ? 'bg-surface' : 'bg-[#e6e1d9]'}`}>
              <div className="flex flex-col justify-between gap-10"><p className="text-xs uppercase tracking-widest opacity-60">{i === 0 ? 'Innovator Spotlight' : 'Customer story'}</p><p className="text-3xl font-light leading-tight tracking-tight sm:text-4xl">“ {s.q} ”</p></div>
              <div><h3 className="text-3xl font-light tracking-tight sm:text-4xl">{s.h}</h3><p className="mt-5 text-lg opacity-80">{s.p}</p>
                {s.s.length > 0 && <div className="mt-8 grid grid-cols-2 gap-6">{s.s.map(([n, l]) => <div key={l}><p className="text-5xl font-light">{n}</p><p className="opacity-70">{l}</p></div>)}</div>}
                <Link href={s.href} className="mt-8 inline-flex items-center gap-1 underline underline-offset-4">Read more <ArrowUpRight size={16} /></Link></div>
            </div>))}
        </div>
      </section>

      {/* 5 Physical AI */}
      <section className="gutter py-10 text-center">
        <h2 className="h-section">Built for Physical AI</h2>
        <p className="mt-5 text-xl">Data infrastructure for the multimodal sensor streams Physical AI runs on</p>
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-14 gap-y-4 text-xl font-medium text-ink/80"><span>◆ Northwind Robotics</span><span>Aeroline</span><span className="italic">Fieldmark</span><span>⚡ Zenith Lift</span></div>
        <div className="mt-8"><Btn href="/physical-ai">Explore Physical AI</Btn></div>
        <div className="mt-14 flex gap-3 overflow-x-auto pb-2 text-left [scrollbar-width:none]">
          {physical.map((p, i) => (
            <Link href={p.href} key={p.t} className={`group relative flex min-h-[460px] shrink-0 flex-col justify-end overflow-hidden rounded-card p-6 transition-all duration-500 ${i === 1 ? 'w-[88%] sm:w-[44%]' : 'w-[62%] sm:w-[22%]'}`} style={{ background: p.tone }}>
              {i === 1 && <DotsViz className="absolute inset-0" />}
              <div className="relative"><h3 className="text-2xl font-normal tracking-tight">{p.t}</h3><p className="mt-3 text-[15px]">{p.d}</p><span className="mt-4 inline-flex items-center gap-1 text-sm underline underline-offset-4">Read more <ArrowUpRight size={14} /></span></div>
            </Link>))}
        </div>
      </section>

      {/* 6 Enterprise */}
      <section className="mt-16 bg-mist px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div><h2 className="h-section">Trusted by Enterprise</h2><p className="mt-5 max-w-sm text-xl">Quality annotation, evaluation and RLHF for the AI you ship to customers.</p><div className="mt-8"><Btn href="/enterprise">Explore Enterprise</Btn></div></div>
          <div className="grid gap-4 sm:grid-cols-2">{enterprise.map(([t, b, h]) => <Link key={t} href={h} className="group flex min-h-[150px] flex-col justify-between rounded-2xl bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg"><h3 className="text-2xl font-normal tracking-tight">{t}</h3><span className="flex items-center gap-1 text-sm underline underline-offset-4">{b} <ArrowUpRight size={14} /></span></Link>)}</div>
        </div>
      </section>

      {/* 7 Security */}
      <section className="gutter py-6">
        <div className="rounded-card bg-plum px-6 py-24 text-center text-white sm:py-32">
          <h2 className="h-section mx-auto max-w-4xl">Proven at scale. Designed for reliable AI.</h2>
          <p className="mt-6 text-xl text-white/85">API/SDK-first. Zero data migration. Your data stays in your cloud.</p>
          <div className="mt-8"><Link href="/security" className="btn border border-white/30 text-white hover:bg-white/10">Visit trust center</Link></div>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-10">
            {['HIPAA', 'AICPA SOC 2', 'GDPR'].map((b) => <div key={b} className="flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10 text-center font-medium shadow-inner">{b}</div>)}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
