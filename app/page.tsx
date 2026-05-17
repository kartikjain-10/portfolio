"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Blocks,
  Brain,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  DatabaseZap,
  GitBranch,
  GraduationCap,
  Layers3,
  LineChart,
  Linkedin,
  Mail,
  Network,
  Route,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const navItems = [
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Problems", "#problems"],
  ["Case Studies", "#case-studies"],
  ["Contact", "#contact"]
];

const metrics = [
  { value: "6+", label: "Years in enterprise SaaS", detail: "Higher education systems and institutional product execution" },
  { value: "100+", label: "Institutional workflows", detail: "Mapped, simplified, automated, or operationalized" },
  { value: "10+", label: "Product domains", detail: "Exams, academics, timetable, operations, UX, automation" },
  { value: "Scale", label: "Institution-grade execution", detail: "Designed for reliability, governance, and edge cases" }
];

const expertise = [
  [Layers3, "Enterprise Product Strategy", "Converting operational ambiguity into roadmaps, systems, and adoption-ready product decisions."],
  [Workflow, "Workflow Automation", "Reducing manual dependency through configurable flows, escalation paths, and exception handling."],
  [GraduationCap, "Academic Systems", "Designing around curriculum structures, academic rules, student impact, and institutional variability."],
  [ClipboardCheck, "Examination Operations", "Building reliability into high-stakes processes where errors create operational disruption."],
  [Route, "Institutional Workflows", "Balancing standardization and flexibility across diverse institutional operating models."],
  [LineChart, "Product Operations", "Creating clarity across discovery, delivery, measurement, release readiness, and stakeholder alignment."],
  [ScanLine, "Enterprise UX", "Making complex tasks understandable without hiding the operational realities underneath."],
  [Brain, "AI Enablement", "Applying AI where it accelerates workflows, simplifies decisions, and keeps human oversight intact."],
  [Network, "Systems Thinking", "Understanding dependencies, constraints, edge cases, and second-order effects before screens."],
  [DatabaseZap, "Operational Scalability", "Designing products that keep working as users, rules, and institutional complexity grow."]
];

const problems = [
  {
    icon: CalendarClock,
    title: "Timetable Automation at Scale",
    challenge: "Academic scheduling looks simple until constraints collide: faculty availability, venues, batches, course structures, conflicts, preferences, and last-minute changes.",
    approach: "Frame the product as a constraint-management system first, then design interfaces that help operators resolve conflicts without losing institutional control.",
    outcome: "A workflow model that prioritizes conflict visibility, allocation logic, operational flexibility, and confidence before publishing schedules."
  },
  {
    icon: ShieldCheck,
    title: "Examination Workflow Reliability",
    challenge: "Examination operations carry high stakes: seating, evaluation, live coordination, auditability, scale, and institutional trust.",
    approach: "Design for stability, observability, exception handling, and clear ownership across every stage of the exam lifecycle.",
    outcome: "Product thinking centered on operational reliability rather than feature volume, with workflows that reduce coordination risk."
  },
  {
    icon: GitBranch,
    title: "Academic Structure Complexity",
    challenge: "Curriculum systems need to handle versions, equivalence rules, migrations, course relationships, and student-level consequences.",
    approach: "Model academic structures as evolving systems with rule history, migration logic, and explicit impact surfaces.",
    outcome: "A product approach that protects academic continuity while allowing institutions to change and scale programs."
  },
  {
    icon: Blocks,
    title: "Workflow Variability Across Institutions",
    challenge: "Every institution wants its workflow respected, but every product needs standardization to remain scalable.",
    approach: "Separate core product primitives from configurable policy layers, then expose flexibility without making the product fragile.",
    outcome: "Enterprise workflow design that supports adaptation while preserving maintainability and implementation speed."
  },
  {
    icon: Sparkles,
    title: "AI-Enabled Operational Systems",
    challenge: "AI is useful only when it removes operational drag without creating trust, governance, or accuracy problems.",
    approach: "Use AI for acceleration, summarization, recommendations, and decision support while keeping human review and institutional context central.",
    outcome: "Automation ideas grounded in workflow reality, not demos: faster operations, lower cognitive load, clearer decisions."
  }
];

const caseStudies = [
  {
    title: "Constraint-Led Scheduling System",
    label: "Timetable Automation",
    summary: "A product narrative for turning complex scheduling inputs into a controlled operational flow.",
    points: ["Constraint taxonomy", "Conflict surfacing", "Operator override paths", "Publish confidence"]
  },
  {
    title: "High-Stakes Examination Operations",
    label: "Reliability Design",
    summary: "A systems view of exam workflows where stability, auditability, and coordination matter more than visual novelty.",
    points: ["Operational states", "Exception management", "Role clarity", "Audit-friendly flows"]
  },
  {
    title: "Configurable Institutional Workflow Layer",
    label: "Enterprise Flexibility",
    summary: "A model for supporting institutional differences without turning product delivery into custom services.",
    points: ["Reusable primitives", "Policy configuration", "Governance", "Implementation speed"]
  }
];

const timeline = [
  ["Principal Product Management", "Owning enterprise workflows, operational systems, and product execution across academic infrastructure domains."],
  ["Systems And Automation Focus", "Deepening work across timetable, examination, academic structures, workflow automation, and AI-enabled operations."],
  ["Enterprise UX Leadership", "Designing products for operators, administrators, faculty, and institutional teams working under real process constraints."],
  ["Cross-Functional Execution", "Driving alignment across engineering, design, implementation, support, leadership, and institutional stakeholders."]
];

const principles = [
  "Systems before interfaces",
  "Clarity over complexity",
  "Reliability is product design",
  "UX is operational efficiency",
  "Scale requires discipline",
  "Good workflows reduce training dependency"
];

const insights = [
  "Designing Enterprise SaaS for Operational Reality",
  "Why Timetable Automation Is a Constraint Problem",
  "Enterprise UX Is Not Consumer UX With More Fields",
  "AI in Institutional Systems Needs Governance",
  "Workflow Complexity in Higher Education",
  "Product Operations at Institutional Scale"
];

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" }
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="mb-5 inline-flex items-center gap-3 rounded-full border border-signal-cyan/20 bg-signal-cyan/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-signal-cyan"
      variants={fadeUp}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal-green shadow-[0_0_18px_rgba(101,255,184,0.8)]" />
      {children}
    </motion.div>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  );
}

function MetricCard({ metric, index }: { metric: (typeof metrics)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="group h-full overflow-hidden p-6 transition duration-300 hover:border-signal-cyan/40 hover:bg-white/[0.065]">
        <div className="mb-10 h-px w-full bg-gradient-to-r from-signal-cyan/70 via-white/10 to-transparent" />
        <div className="font-display text-4xl font-extrabold tracking-[-0.06em] text-white md:text-5xl">{metric.value}</div>
        <div className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-white/80">{metric.label}</div>
        <p className="mt-3 text-sm leading-6 text-white/48">{metric.detail}</p>
      </Card>
    </motion.div>
  );
}

function FlowDiagram() {
  return (
    <div className="relative min-h-[460px] overflow-hidden rounded-[2rem] border border-white/10 bg-graphite-900 p-6 shadow-glow">
      <div className="absolute inset-0 bg-grid-signal bg-[length:48px_48px] opacity-30" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal-cyan/20"
        animate={{ scale: [0.96, 1.08, 0.96], opacity: [0.35, 0.75, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative grid h-full min-h-[408px] place-items-center">
        <Card className="z-10 w-full max-w-xs border-signal-cyan/30 bg-graphite-950/90 p-6 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-signal-cyan/15 text-signal-cyan">
            <Network className="h-6 w-6" />
          </div>
          <div className="font-display text-xl font-bold">Systems before screens</div>
          <p className="mt-3 text-sm leading-6 text-white/55">Map dependencies, constraints, users, risks, exceptions, and operating models before defining UI.</p>
        </Card>
        {["Operational inputs", "Rules and constraints", "Workflow states", "Edge cases", "Governance", "Adoption"].map((item, index) => {
          const positions = [
            "left-6 top-8",
            "right-6 top-10",
            "left-8 bottom-12",
            "right-8 bottom-14",
            "left-1/2 top-3 -translate-x-1/2",
            "left-1/2 bottom-4 -translate-x-1/2"
          ];
          return (
            <motion.div
              key={item}
              className={`absolute ${positions[index]} rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white/64 backdrop-blur-xl`}
              animate={{ y: [0, index % 2 ? 8 : -8, 0] }}
              transition={{ duration: 4 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
            >
              {item}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -80]);

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-signal-blue/10 blur-[120px]" />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/8 bg-graphite-950/70 backdrop-blur-2xl">
        <nav className="section-shell flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-3" aria-label="Kartik Jain home">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/12 bg-white text-sm font-black text-graphite-950">KJ</span>
            <span className="hidden font-display text-sm font-bold tracking-[0.2em] text-white sm:block">KARTIK JAIN</span>
          </a>
          <div className="hidden items-center gap-7 text-xs font-bold uppercase tracking-[0.16em] text-white/48 lg:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-white">
                {label}
              </a>
            ))}
          </div>
          <Button asChild size="sm" variant="secondary">
            <a href="mailto:Kartikjain996@gmail.com">Contact</a>
          </Button>
        </nav>
      </header>

      <section className="section-shell relative grid min-h-screen items-center gap-12 pb-24 pt-28 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div style={{ y: heroY }} initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }}>
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-white/62">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-green" />
            Principal Product Manager · Enterprise SaaS
          </motion.div>
          <motion.h1 variants={fadeUp} className="max-w-5xl text-balance font-display text-[clamp(3.4rem,8vw,7.8rem)] font-extrabold leading-[0.9] tracking-[-0.075em]">
            Building scalable institutional systems for modern education.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-8 max-w-2xl text-lg leading-8 text-white/62 md:text-xl">
            Kartik Jain is a Principal Product Manager focused on enterprise systems, operational workflows, academic infrastructure, examination platforms, and AI-enabled automation for higher education institutions.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#case-studies">View Case Studies <ArrowRight className="h-4 w-4" /></a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="#systems">Explore Systems Thinking</a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50, filter: "blur(12px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute inset-6 rounded-full bg-signal-cyan/20 blur-[90px]" />
          <Card className="relative overflow-hidden p-5">
            <div className="absolute inset-0 bg-grid-signal bg-[length:42px_42px] opacity-20" />
            <div className="relative rounded-[1.5rem] border border-white/10 bg-graphite-950/80 p-5">
              <div className="mb-7 flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-white/44">
                <span>Institution OS</span>
                <span className="text-signal-green">Stable</span>
              </div>
              <div className="grid gap-3">
                {["Academic rules", "Scheduling constraints", "Exam operations", "Workflow exceptions"].map((item, index) => (
                  <motion.div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                    animate={{ x: [0, index % 2 ? -4 : 4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: index * 0.2, ease: "easeInOut" }}
                  >
                    <span className="text-sm font-bold text-white/80">{item}</span>
                    <CheckCircle2 className="h-4 w-4 text-signal-green" />
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-signal-cyan/20 bg-signal-cyan/10 p-5">
                <div className="text-xs font-black uppercase tracking-[0.18em] text-signal-cyan">Product objective</div>
                <p className="mt-3 text-2xl font-extrabold tracking-[-0.05em]">Reduce operational complexity without reducing institutional flexibility.</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      <section className="section-shell grid gap-4 pb-24 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} index={index} />
        ))}
      </section>

      <section id="about" className="section-shell py-24">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal>
            <SectionLabel>About</SectionLabel>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">Translating operational chaos into scalable product systems.</h2>
          </Reveal>
          <Reveal className="space-y-7 text-lg leading-9 text-white/62">
            <p>
              Kartik works at the intersection of systems thinking, operational workflows, enterprise UX, product execution, AI workflow automation, and institutional digitization.
            </p>
            <p>
              His work is centered on making complex academic operations more reliable: simplifying processes, designing configurable product systems, reducing cognitive load for operators, and aligning teams around execution that can scale.
            </p>
            <p>
              The through-line is product leadership for institutions: understanding constraints, designing for edge cases, protecting trust, and turning high-friction workflows into dependable operating systems.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="expertise" className="section-shell py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionLabel>Core Expertise</SectionLabel>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">Built for enterprise complexity, not surface-level product work.</h2>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {expertise.map(([Icon, title, description], index) => (
            <motion.div
              key={title as string}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.035, duration: 0.55 }}
            >
              <Card className="group h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-signal-green/30 hover:bg-white/[0.065]">
                <Icon className="mb-6 h-6 w-6 text-signal-cyan transition group-hover:text-signal-green" />
                <h3 className="font-display text-base font-bold tracking-[-0.03em]">{title as string}</h3>
                <p className="mt-3 text-sm leading-6 text-white/48">{description as string}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="problems" className="section-shell py-24">
        <Reveal className="max-w-3xl">
          <SectionLabel>Complex Problems</SectionLabel>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">Not features. Operational systems with real constraints.</h2>
        </Reveal>
        <div className="mt-14 space-y-5">
          {problems.map((problem, index) => (
            <Reveal key={problem.title}>
              <Card className="group overflow-hidden p-0">
                <div className="grid gap-0 lg:grid-cols-[0.35fr_0.65fr]">
                  <div className="border-b border-white/10 bg-white/[0.025] p-7 lg:border-b-0 lg:border-r">
                    <problem.icon className="mb-8 h-8 w-8 text-signal-cyan" />
                    <div className="text-xs font-black uppercase tracking-[0.22em] text-white/35">Problem 0{index + 1}</div>
                    <h3 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.055em]">{problem.title}</h3>
                  </div>
                  <div className="grid gap-5 p-7 md:grid-cols-3">
                    <div>
                      <div className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-signal-cyan">Challenge</div>
                      <p className="text-sm leading-7 text-white/58">{problem.challenge}</p>
                    </div>
                    <div>
                      <div className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-signal-cyan">Approach</div>
                      <p className="text-sm leading-7 text-white/58">{problem.approach}</p>
                    </div>
                    <div>
                      <div className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-signal-cyan">Outcome</div>
                      <p className="text-sm leading-7 text-white/58">{problem.outcome}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="systems" className="section-shell py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionLabel>Systems Thinking</SectionLabel>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">Screens are the last mile. The system comes first.</h2>
            <p className="mt-7 text-lg leading-9 text-white/60">
              Enterprise product work starts with operating models: who owns the workflow, what can fail, which rules vary by institution, what needs auditability, and how much flexibility the product can safely expose.
            </p>
          </Reveal>
          <Reveal>
            <FlowDiagram />
          </Reveal>
        </div>
      </section>

      <section id="case-studies" className="section-shell py-24">
        <Reveal className="max-w-3xl">
          <SectionLabel>Case Studies</SectionLabel>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">Abstracted stories. Real product judgment.</h2>
          <p className="mt-6 text-lg leading-8 text-white/58">
            These case studies intentionally avoid proprietary details and focus on product thinking, constraints, tradeoffs, and operational scale.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.title}>
              <Card className="h-full overflow-hidden p-6">
                <div className="mb-8 flex items-center justify-between">
                  <span className="rounded-full border border-signal-cyan/20 bg-signal-cyan/10 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-signal-cyan">{study.label}</span>
                  <span className="text-xs font-black text-white/24">0{index + 1}</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.045em]">{study.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">{study.summary}</p>
                <div className="mt-7 grid gap-3">
                  {study.points.map((point) => (
                    <div key={point} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.035] px-4 py-3 text-sm font-bold text-white/62">
                      {point}
                      <ChevronRight className="h-4 w-4 text-signal-green" />
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionLabel>Experience Timeline</SectionLabel>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">A trajectory toward larger systems ownership.</h2>
        </Reveal>
        <div className="mx-auto mt-14 max-w-4xl">
          {timeline.map(([title, detail], index) => (
            <Reveal key={title}>
              <div className="relative grid gap-5 border-l border-white/10 pb-10 pl-8 last:pb-0 md:grid-cols-[0.28fr_0.72fr]">
                <div className="absolute -left-2 top-1 h-4 w-4 rounded-full border border-signal-cyan/50 bg-graphite-950 shadow-[0_0_24px_rgba(38,217,255,0.45)]" />
                <div className="text-xs font-black uppercase tracking-[0.22em] text-white/32">Stage 0{index + 1}</div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-[-0.04em]">{title}</h3>
                  <p className="mt-3 leading-7 text-white/56">{detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell py-24">
        <Reveal className="max-w-3xl">
          <SectionLabel>Product Philosophy</SectionLabel>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">Principles for products that run institutions.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle) => (
            <Reveal key={principle}>
              <Card className="flex min-h-36 items-end justify-between p-6 transition hover:border-signal-cyan/35">
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.05em]">{principle}</h3>
                <Zap className="h-5 w-5 text-signal-green" />
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell py-24">
        <Reveal className="max-w-3xl">
          <SectionLabel>Writing And Insights</SectionLabel>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">Operational product thinking, written plainly.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight) => (
            <Reveal key={insight}>
              <a href="mailto:Kartikjain996@gmail.com?subject=Writing%20request" className="group block">
                <Card className="h-full p-6 transition duration-300 group-hover:-translate-y-1 group-hover:border-signal-green/35">
                  <div className="mb-10 text-xs font-black uppercase tracking-[0.22em] text-white/32">Insight</div>
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.04em]">{insight}</h3>
                  <div className="mt-8 flex items-center gap-2 text-sm font-bold text-signal-cyan">
                    Request essay <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </Card>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="section-shell py-28">
        <Reveal>
          <Card className="overflow-hidden p-8 md:p-12">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.55fr]">
              <div>
                <SectionLabel>Contact</SectionLabel>
                <h2 className="max-w-4xl font-display text-4xl font-extrabold tracking-[-0.06em] md:text-7xl">
                  Let&apos;s talk about enterprise systems, workflow complexity, and operational product execution.
                </h2>
              </div>
              <div className="flex flex-col gap-3">
                <Button asChild size="lg">
                  <a href="mailto:Kartikjain996@gmail.com"><Mail className="h-4 w-4" /> Kartikjain996@gmail.com</a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn</a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href="mailto:Kartikjain996@gmail.com?subject=Resume%20request">Resume</a>
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </section>

      <footer className="section-shell flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/42 md:flex-row md:items-center md:justify-between">
        <span>Kartik Jain · Enterprise SaaS Product Leader</span>
        <span>Built for systems, workflows, and institutional scale.</span>
      </footer>
    </main>
  );
}
