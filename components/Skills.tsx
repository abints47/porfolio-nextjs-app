"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiSupabase,
  SiMongodb,
  SiGit,
  SiGithub,
  SiGoogleanalytics,
} from "react-icons/si";
import {
  FiCode,
  FiServer,
  FiTerminal,
  FiSearch,
  FiSmartphone,
  FiZap,
} from "react-icons/fi";
import Reveal from "@/components/Reveal";
import { skillGroups, type Skill, type SkillGroup } from "@/lib/data";

/** Maps the `icon` key in the data file to an actual icon component. */
const skillIcons: Record<string, IconType> = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  node: SiNodedotjs,
  express: SiExpress,
  prisma: SiPrisma,
  postgresql: SiPostgresql,
  supabase: SiSupabase,
  mongodb: SiMongodb,
  git: SiGit,
  github: SiGithub,
  analytics: SiGoogleanalytics,
  seo: FiSearch,
  responsive: FiSmartphone,
  performance: FiZap,
};

const groupIcons: Record<SkillGroup["key"], IconType> = {
  frontend: FiCode,
  backend: FiServer,
  tooling: FiTerminal,
};

/** A single skill with an icon and a meter that fills when scrolled into view. */
function SkillRow({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const Icon = skillIcons[skill.icon] ?? FiCode;
  const width = `${skill.level}%`;

  return (
    <li ref={ref} className="group/skill">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted transition-colors duration-300 group-hover/skill:border-accent/40 group-hover/skill:text-accent">
          <Icon className="text-[15px]" aria-hidden />
        </span>
        <span className="flex-1 text-sm font-medium">{skill.name}</span>
        <span className="font-mono text-[10px] tabular-nums text-muted">
          {skill.level}%
        </span>
      </div>
      <div className="ml-11 mt-2 h-1 overflow-hidden rounded-full bg-border">
        {reduce ? (
          <div className="h-full rounded-full bg-accent" style={{ width }} />
        ) : (
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width } : { width: 0 }}
            transition={{
              duration: 0.9,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="h-full rounded-full bg-accent"
          />
        )}
      </div>
    </li>
  );
}

function SkillCard({ group }: { group: SkillGroup }) {
  const GroupIcon = groupIcons[group.key];

  return (
    <div
      className={`flex h-full flex-col rounded-xl border bg-surface p-6 transition-colors duration-300 ${
        group.featured
          ? "border-accent/30 hover:border-accent/60"
          : "border-border hover:border-accent/40"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-accent">
            <GroupIcon size={16} aria-hidden />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
              {group.label}
            </p>
            <h3 className="font-semibold leading-tight">{group.title}</h3>
          </div>
        </div>
        {group.featured && (
          <span className="rounded-full border border-accent/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-accent">
            focus
          </span>
        )}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {group.description}
      </p>

      <ul className="mt-6 space-y-4">
        {group.skills.map((skill, i) => (
          <SkillRow key={skill.name} skill={skill} index={i} />
        ))}
      </ul>
    </div>
  );
}

/** Grouped skill cards — frontend first, then backend and tooling. */
export default function Skills() {
  return (
    <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group, i) => (
        <Reveal key={group.key} delay={i * 0.08} className="h-full">
          <SkillCard group={group} />
        </Reveal>
      ))}
    </div>
  );
}
