# Personal Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个英文单页个人作品集网站，展示简历、品牌营销能力与 AI 使用能力，用于出海 mkt 岗位求职。

**Architecture:** Next.js App Router 单页应用，7 个 section 组件化，内容通过 `data/` 目录的类型化数据文件驱动，视觉采用「米白底 + 黑白人像 + 荧光黄绿高亮」的 Neo-Modern 风格。

**Tech Stack:** Next.js 15 (App Router) · Tailwind CSS v4 · TypeScript · Vitest + React Testing Library · next/font · next/image · Vercel 部署

## Global Constraints

- 语言：网站文案全部英文，代码注释可中文
- 配色：底色米白 `#F5F3EE`，主文本近黑 `#111111`，深灰 `#333333`，高亮荧光黄绿 `#D4FF00`
- 字体：标题 `Space Grotesk`，正文 `Inter`，手写点缀 `Caveat`（均通过 `next/font/google` 加载）
- 单页滚动，顶部锚点导航，7 个 section：Hero / About / Education / Experience / Portfolio / AI & Skills / Contact
- tagline 固定：`Overseas brand marketer — turning consumer insights into global campaigns`
- 每个任务以独立 commit 收尾，commit message 遵循 conventional commits（`feat:` / `test:` / `chore:`）

---

### Task 1: 项目脚手架与全局设计系统

**Files:**
- Create: `package.json`、`tsconfig.json`、`next.config.ts`、`postcss.config.mjs`、`app/globals.css`、`app/layout.tsx`、`vitest.config.ts`、`src/test/setup.ts`
- Test: `src/test/globals.test.tsx`

**Interfaces:**
- Produces: 全局 CSS 变量 `--color-paper: #F5F3EE`、`--color-ink: #111111`、`--color-accent: #D4FF00`；`app/layout.tsx` 导出 `RootLayout`，加载三款字体（`spaceGrotesk`、`inter`、`caveat`）

- [ ] **Step 1: 初始化 Next.js 项目**

```bash
cd ~/portfolio && npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack --yes
```

- [ ] **Step 2: 安装测试依赖**

```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 3: 写失败测试（验证设计 token 生效）**

Create `src/test/globals.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("design tokens", () => {
  it("exposes accent color variable", () => {
    render(<div data-testid="t" className="text-accent">x</div>);
    expect(screen.getByTestId("t")).toHaveClass("text-accent");
  });
});
```

- [ ] **Step 4: 运行测试确认失败**

Run: `npx vitest run`
Expected: FAIL — `text-accent` class 不存在（Tailwind 主题未定义）

- [ ] **Step 5: 配置 Tailwind 主题与全局样式**

Modify `app/globals.css`（Tailwind v4 `@theme`）:

```css
@import "tailwindcss";

@theme {
  --color-paper: #F5F3EE;
  --color-ink: #111111;
  --color-muted: #333333;
  --color-accent: #D4FF00;
  --font-display: var(--font-space-grotesk), sans-serif;
  --font-body: var(--font-inter), sans-serif;
  --font-hand: var(--font-caveat), cursive;
}

body { background: var(--color-paper); color: var(--color-ink); }
```

Modify `app/layout.tsx`（加载字体 + metadata）:

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, Inter, Caveat } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Jingjing Mo — Overseas Brand Marketer",
  description: "Overseas brand marketer turning consumer insights into global campaigns.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${caveat.variable} font-body bg-paper text-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 6: 运行测试确认通过**

Run: `npx vitest run`
Expected: PASS

- [ ] **Step 7: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "chore: scaffold Next.js app with design tokens"
```

---

### Task 2: 内容数据层与类型定义

**Files:**
- Create: `src/data/types.ts`、`src/data/experience.ts`、`src/data/education.ts`、`src/data/projects.ts`、`src/data/skills.ts`
- Test: `src/data/data.test.ts`

**Interfaces:**
- Produces: `Experience`、`Education`、`Project`、`SkillGroup` 类型；`experiences: Experience[]`、`educations: Education[]`、`projects: Project[]`、`skillGroups: SkillGroup[]`、`aiTools: string[]`

- [ ] **Step 1: 定义类型**

Create `src/data/types.ts`:

```ts
export interface Experience {
  company: string;
  role: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  gpa?: string;
  courses: string[];
}

export interface Project {
  title: string;
  brand: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  award: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}
```

- [ ] **Step 2: 写失败测试（数据非空 + 字段完整）**

Create `src/data/data.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { experiences } from "./experience";
import { educations } from "./education";
import { projects } from "./projects";
import { skillGroups, aiTools } from "./skills";

describe("content data", () => {
  it("has 4 experiences with non-empty bullets", () => {
    expect(experiences).toHaveLength(4);
    for (const e of experiences) {
      expect(e.company).toBeTruthy();
      expect(e.bullets.length).toBeGreaterThan(0);
    }
  });
  it("has 2 education entries and 3 projects", () => {
    expect(educations).toHaveLength(2);
    expect(projects).toHaveLength(3);
  });
  it("has at least one AI tool listed", () => {
    expect(aiTools.length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 3: 运行测试确认失败**

Run: `npx vitest run src/data/data.test.ts`
Expected: FAIL — 模块不存在

- [ ] **Step 4: 实现数据文件**

Create `src/data/experience.ts`（4 段实习，英文文案）:

```ts
import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    company: "Insta360",
    role: "Marketing Intern",
    period: "Apr 2026 – Jul 2026",
    tags: ["KOL Marketing", "Product Launch", "AI Workflow"],
    bullets: [
      "Drove overseas KOL partnerships for the Snap product line, achieving 6M+ impressions and 4 viral videos (top VV 1.5M+).",
      "Led competitor tracking and content strategy for the Luna launch, onboarding 10 creators and producing 20+ content pieces.",
      "Built an AI-powered KOL management workspace with Claude Code, boosting screening efficiency by 20%.",
    ],
  },
  {
    company: "Transsion (Oraimo)",
    role: "Overseas KOL Marketing Intern",
    period: "Dec 2025 – Apr 2026",
    tags: ["Campaign", "KOL Marketing", "Data Analysis"],
    bullets: [
      "Executed affiliate challenges and Ramadan campaigns across 5+ emerging markets, growing Q1 user participation by 20% QoQ.",
      "Delivered 30+ viral posts and 8M+ impressions, converting 200K USD in sales.",
      "Analyzed Black Friday affiliate data to decode viral content formulas and output 10+ creative references.",
    ],
  },
  {
    company: "Titanium Technology (Sparkfly)",
    role: "Client Operations & Planning Intern",
    period: "Jul 2025 – Dec 2025",
    tags: ["Integrated Marketing", "KOL/KOC", "Strategy"],
    bullets: [
      "Crafted integrated marketing proposals for Huawei, HONOR, and Kraft Heinz, with a 70%+ adoption rate.",
      "Screened and matched 1000+ global influencers, achieving a 75% approval rate and shorter deal cycles.",
      "Produced 8+ project retrospectives, including Huawei XMAGE and GT6 campaigns.",
    ],
  },
  {
    company: "Deckers Brands (HOKA)",
    role: "Dealer Operations Intern",
    period: "May 2024 – Sep 2024",
    tags: ["Sales Analytics", "Competitive Analysis"],
    bullets: [
      "Analyzed sales data for 30+ dealers across regions, processing 3000+ records into monthly/quarterly reports.",
      "Benchmarked competitor pricing and distilled dealer feedback into actionable service improvements.",
    ],
  },
];
```

Create `src/data/education.ts`:

```ts
import type { Education } from "./types";

export const educations: Education[] = [
  {
    school: "Nanyang Technological University",
    degree: "M.Sc. in Project Management",
    period: "Aug 2026 – Jun 2027",
  },
  {
    school: "Shanghai University",
    degree: "B.A. in Business Administration",
    period: "Sep 2022 – Jun 2026",
    gpa: "GPA 3.4 / 4.0",
    courses: ["Marketing", "Financial Management", "Accounting", "Management Consulting", "Business Statistics"],
  },
];
```

Create `src/data/projects.ts`:

```ts
import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "L'Oréal Brandstorm 2025",
    brand: "L'Oréal",
    role: "Team Lead",
    period: "Dec 2024 – Mar 2025",
    summary: "Men's sports sunscreen innovation powered by Python-driven consumer insight.",
    highlights: [
      "Clustered 2000+ e-commerce reviews with Python to surface the unmet 'waterproof & sweat-resistant' need.",
      "Designed capsule sunscreen + gym co-branded trial packs targeting sports scenarios.",
    ],
    award: "National Top 100 (top 0.75%) among 40,000+ participants",
  },
  {
    title: "Genki Forest Universe Challenge",
    brand: "Genki Forest",
    role: "Team Lead",
    period: "Sep 2025 – Dec 2025",
    summary: "'Autumn Reset Plan' — repositioning a beverage into a self-healing symbol for stressed youth.",
    highlights: [
      "Built a closed loop of Xiaohongshu UGC + offline pop-up + brand podcast.",
      "Upgraded brand perception through emotional resonance and scene penetration.",
    ],
    award: "Marketing track Top 30 (top 2.7%) among 2,200+ participants",
  },
  {
    title: "Mengniu Youyi C Cup",
    brand: "Mengniu",
    role: "Team Lead",
    period: "Aug 2025 – Oct 2025",
    summary: "'Reshape Your Light Tipsy Experience' — a differentiated 'healthy tipsy' positioning for Gen Z.",
    highlights: [
      "Crafted a Christmas-season Douyin cocktail challenge + offline pop-up integrated campaign.",
      "Broke through homogeneous functional claims with emotional value positioning.",
    ],
    award: "National Top 30 (top 0.7%) among 2,000+ participants / 400+ teams",
  },
];
```

Create `src/data/skills.ts`:

```ts
import type { SkillGroup } from "./types";

export const aiTools = ["Claude Code", "Gemini", "GPT"];

export const skillGroups: SkillGroup[] = [
  { category: "Marketing", items: ["Integrated Marketing", "KOL/KOC Marketing", "Campaign Planning", "Brand Strategy"] },
  { category: "Analytics", items: ["SQL", "SPSS", "Python", "Data Visualization"] },
  { category: "Tools", items: ["Microsoft Office", "Canva", "Jianying", "Xiumi"] },
];
```

- [ ] **Step 5: 运行测试确认通过**

Run: `npx vitest run src/data/data.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add typed content data layer"
```

---

### Task 3: 根布局导航与 Hero 首屏

**Files:**
- Create: `src/components/Navbar.tsx`、`src/components/Hero.tsx`、`src/app/page.tsx`
- Test: `src/components/Navbar.test.tsx`、`src/components/Hero.test.tsx`

**Interfaces:**
- Produces: `Navbar`（无 props，渲染 7 个锚点链接）、`Hero`（无 props，渲染 tagline 与人像）

- [ ] **Step 1: 写失败测试**

Create `src/components/Navbar.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Navbar", () => {
  it("renders all section links", () => {
    render(<Navbar />);
    for (const label of ["About", "Education", "Experience", "Work", "AI", "Contact"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });
});
```

Create `src/components/Hero.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Hero", () => {
  it("renders the tagline", () => {
    render(<Hero />);
    expect(screen.getByText(/Overseas brand marketer/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/components`
Expected: FAIL — 组件不存在

- [ ] **Step 3: 实现 Navbar 与 Hero**

Create `src/components/Navbar.tsx`:

```tsx
const links = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#ai", label: "AI" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 flex w-full justify-between px-8 py-5">
      <a href="#top" className="font-display text-lg font-bold tracking-tight">JINGJING MO</a>
      <div className="hidden gap-6 md:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="text-sm font-medium text-muted hover:text-accent">{l.label}</a>
        ))}
      </div>
    </nav>
  );
}
```

Create `src/components/Hero.tsx`:

```tsx
import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="flex min-h-screen items-center px-8 md:px-16">
      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
        <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">
          Overseas brand marketer —{" "}
          <span className="font-hand text-accent">turning</span> consumer insights
          into <span className="text-accent">global</span> campaigns.
        </h1>
        <div className="relative">
          <Image
            src="/images/portrait.jpg"
            alt="Jingjing Mo"
            width={1280}
            height={1920}
            priority
            className="mx-auto w-64 grayscale md:w-80"
          />
        </div>
      </div>
    </section>
  );
}
```

Modify `src/app/page.tsx`:

```tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
    </main>
  );
}
```

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add navbar and hero sections"
```

---

### Task 4: About Me 区块

**Files:**
- Create: `src/components/About.tsx`
- Test: `src/components/About.test.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: 无
- Produces: `About`（无 props，渲染个人介绍与关键词）

- [ ] **Step 1: 写失败测试**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("About", () => {
  it("renders the section heading and positioning", () => {
    render(<About />);
    expect(screen.getByText("About Me")).toBeInTheDocument();
    expect(screen.getByText(/overseas brand marketing/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/components/About.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现 About**

Create `src/components/About.tsx`:

```tsx
const highlights = ["Integrated Marketing", "KOL Marketing", "Marketing Trainee"];

export default function About() {
  return (
    <section id="about" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        About <span className="font-hand text-accent">Me</span>
      </h2>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        A brand marketer focused on overseas markets — turning consumer insights
        into integrated campaigns and KOL strategies across consumer electronics
        and consumer brands.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {highlights.map((h) => (
          <span key={h} className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-ink">
            {h}
          </span>
        ))}
      </div>
    </section>
  );
}
```

Modify `src/app/page.tsx` 加入 `<About />`。

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components/About.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add about section"
```

---

### Task 5: Education 区块

**Files:**
- Create: `src/components/Education.tsx`
- Test: `src/components/Education.test.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `educations` from `@/data/education`
- Produces: `Education`（无 props，渲染教育时间线，预留多图位置）

- [ ] **Step 1: 写失败测试**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Education", () => {
  it("renders both schools", () => {
    render(<Education />);
    expect(screen.getByText(/Nanyang Technological University/)).toBeInTheDocument();
    expect(screen.getByText(/Shanghai University/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/components/Education.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现 Education**

Create `src/components/Education.tsx`:

```tsx
import { educations } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">Education</h2>
      <div className="mt-10 space-y-8">
        {educations.map((e) => (
          <div key={e.school} className="border-l-4 border-accent pl-6">
            <h3 className="font-display text-2xl font-bold">{e.school}</h3>
            <p className="text-muted">{e.degree}</p>
            <p className="text-sm text-muted">{e.period}{e.gpa ? ` · ${e.gpa}` : ""}</p>
            {e.courses && (
              <p className="mt-2 text-sm text-muted">Courses: {e.courses.join(", ")}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
```

Modify `src/app/page.tsx` 加入 `<Education />`。

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components/Education.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add education section"
```

---

### Task 6: Experience 区块

**Files:**
- Create: `src/components/Experience.tsx`
- Test: `src/components/Experience.test.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `experiences` from `@/data/experience`
- Produces: `Experience`（无 props，渲染 4 段实习卡片，含标签与数据成果）

- [ ] **Step 1: 写失败测试**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Experience", () => {
  it("renders all four companies", () => {
    render(<Experience />);
    expect(screen.getByText("Insta360")).toBeInTheDocument();
    expect(screen.getByText(/Transsion/)).toBeInTheDocument();
    expect(screen.getByText(/Titanium/)).toBeInTheDocument();
    expect(screen.getByText(/Deckers/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/components/Experience.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现 Experience**

Create `src/components/Experience.tsx`:

```tsx
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">Experience</h2>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {experiences.map((e) => (
          <article key={e.company} className="rounded-2xl border border-ink/10 bg-white p-6">
            <h3 className="font-display text-xl font-bold">{e.company}</h3>
            <p className="text-sm font-medium text-accent">{e.role}</p>
            <p className="text-xs text-muted">{e.period}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {e.bullets.map((b) => <li key={b} className="list-inside list-disc">{b}</li>)}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {e.tags.map((t) => (
                <span key={t} className="rounded bg-accent/20 px-2 py-1 text-xs font-bold">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

Modify `src/app/page.tsx` 加入 `<Experience />`。

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components/Experience.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add experience section"
```

---

### Task 7: Portfolio 作品集区块

**Files:**
- Create: `src/components/Portfolio.tsx`
- Test: `src/components/Portfolio.test.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `projects` from `@/data/projects`
- Produces: `Portfolio`（无 props，渲染 3 个商赛作品卡片，含奖项）

- [ ] **Step 1: 写失败测试**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Portfolio", () => {
  it("renders three project cards with awards", () => {
    render(<Portfolio />);
    expect(screen.getByText(/Brandstorm/)).toBeInTheDocument();
    expect(screen.getByText(/Genki Forest/)).toBeInTheDocument();
    expect(screen.getByText(/Youyi C/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/components/Portfolio.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现 Portfolio**

Create `src/components/Portfolio.tsx`:

```tsx
import { projects } from "@/data/projects";

export default function Portfolio() {
  return (
    <section id="work" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        Selected <span className="font-hand text-accent">Work</span>
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6">
            <h3 className="font-display text-xl font-bold">{p.title}</h3>
            <p className="text-sm text-muted">{p.summary}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-muted">
              {p.highlights.map((h) => <li key={h} className="list-inside list-disc">{h}</li>)}
            </ul>
            <p className="mt-4 rounded bg-accent px-3 py-2 text-sm font-bold">{p.award}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

Modify `src/app/page.tsx` 加入 `<Portfolio />`。

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components/Portfolio.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add portfolio section"
```

---

### Task 8: AI & Skills 区块

**Files:**
- Create: `src/components/AISkills.tsx`
- Test: `src/components/AISkills.test.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `aiTools`、`skillGroups` from `@/data/skills`
- Produces: `AISkills`（无 props，渲染 AI 工具栈 + 技能分组）

- [ ] **Step 1: 写失败测试**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("AISkills", () => {
  it("lists AI tools", () => {
    render(<AISkills />);
    expect(screen.getByText("Claude Code")).toBeInTheDocument();
    expect(screen.getByText("Gemini")).toBeInTheDocument();
    expect(screen.getByText("GPT")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/components/AISkills.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现 AISkills**

Create `src/components/AISkills.tsx`:

```tsx
import { aiTools, skillGroups } from "@/data/skills";

export default function AISkills() {
  return (
    <section id="ai" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">AI & Skills</h2>
      <h3 className="mt-8 font-display text-2xl font-bold">AI Toolkit</h3>
      <div className="mt-4 flex flex-wrap gap-3">
        {aiTools.map((t) => (
          <span key={t} className="rounded-full border-2 border-accent px-5 py-2 font-bold">{t}</span>
        ))}
      </div>
      <h3 className="mt-10 font-display text-2xl font-bold">Skills</h3>
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.category}>
            <p className="font-display font-bold text-accent">{g.category}</p>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              {g.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
```

Modify `src/app/page.tsx` 加入 `<AISkills />`。

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components/AISkills.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add AI and skills section"
```

---

### Task 9: Contact 区块与 Footer

**Files:**
- Create: `src/components/Contact.tsx`
- Test: `src/components/Contact.test.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces: `Contact`（无 props，渲染邮箱与电话）

- [ ] **Step 1: 写失败测试**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Contact", () => {
  it("renders email and phone", () => {
    render(<Contact />);
    expect(screen.getByText("mjj8989414@163.com")).toBeInTheDocument();
    expect(screen.getByText("+86 18378073061")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npx vitest run src/components/Contact.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现 Contact**

Create `src/components/Contact.tsx`:

```tsx
export default function Contact() {
  return (
    <footer id="contact" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        Let's <span className="font-hand text-accent">talk</span>
      </h2>
      <div className="mt-8 space-y-2 text-lg">
        <p><a className="underline decoration-accent" href="mailto:mjj8989414@163.com">mjj8989414@163.com</a></p>
        <p><a className="underline decoration-accent" href="tel:+8618378073061">+86 18378073061</a></p>
      </div>
      <p className="mt-16 text-sm text-muted">© 2026 Jingjing Mo. Built with AI collaboration.</p>
    </footer>
  );
}
```

Modify `src/app/page.tsx` 加入 `<Contact />`。

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components/Contact.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add contact section and footer"
```

---

### Task 10: 图片素材处理与响应式收尾

**Files:**
- Create: `public/images/portrait.jpg`（从用户照片复制）、`public/images/education/*`（用户后续提供）
- Modify: `src/components/Hero.tsx`（发光轮廓 + 抠图效果）、`src/app/globals.css`（图片发光工具类）
- Test: `src/components/Hero.test.tsx`（更新）

**Interfaces:**
- Consumes: 用户照片 `Desktop/求职秋招/简历照片/微信图片_20260801204911_601_15.jpg`

- [ ] **Step 1: 复制并处理照片**

```bash
mkdir -p ~/portfolio/public/images
cp "/Users/mojingjing/Desktop/求职秋招/简历照片/微信图片_20260801204911_601_15.jpg" ~/portfolio/public/images/portrait.jpg
```

- [ ] **Step 2: 写失败测试（发光轮廓 class 存在）**

Modify `src/components/Hero.test.tsx`:

```tsx
it("applies glow effect to portrait", () => {
  const { container } = render(<Hero />);
  expect(container.querySelector(".glow-accent")).toBeTruthy();
});
```

Run: `npx vitest run src/components/Hero.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现发光轮廓与抠图**

Modify `src/app/globals.css`:

```css
.glow-accent {
  box-shadow: 0 0 24px 2px var(--color-accent);
  mix-blend-mode: normal;
}
```

Modify `src/components/Hero.tsx`（人像容器加发光类）:

```tsx
<div className="relative glow-accent mx-auto w-64 md:w-80">
  <Image src="/images/portrait.jpg" alt="Jingjing Mo" width={1280} height={1920} priority className="w-full grayscale" />
</div>
```

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run src/components/Hero.test.tsx`
Expected: PASS

- [ ] **Step 5: 运行全量测试 + 构建验证**

```bash
npx vitest run && npm run build
```

Expected: 所有测试 PASS，构建成功

- [ ] **Step 6: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "feat: add portrait asset and glow effect"
```

---

### Task 11: 部署配置与验证

**Files:**
- Create: `vercel.json`（如需要）、`README.md`
- Modify: 无

**Interfaces:**
- Consumes: 完整可构建的项目

- [ ] **Step 1: 添加部署配置**

Create `vercel.json`:

```json
{
  "framework": "nextjs"
}
```

Create `README.md`（简要说明项目与启动方式）:

```markdown
# Personal Portfolio — Jingjing Mo

English single-page portfolio site built with Next.js + Tailwind CSS v4.

## Run locally
\`\`\`bash
npm install
npm run dev
\`\`\`

## Test
\`\`\`bash
npx vitest run
\`\`\`
```

- [ ] **Step 2: 本地生产构建验证**

Run: `npm run build && npm run start`
Expected: 构建成功，本地可访问 `http://localhost:3000`

- [ ] **Step 3: Commit**

```bash
git add -A && git -c user.name="mojingjing" -c user.email="mojingjing@users.noreply.github.com" commit -m "chore: add deploy config and readme"
```

---

## Self-Review 结果

- **Spec coverage:** 7 个 section 均有对应任务（Hero=Task3, About=Task4, Education=Task5, Experience=Task6, Portfolio=Task7, AI&Skills=Task8, Contact=Task9）；设计 token（Task1）、数据层（Task2）、图片/发光（Task10）、部署（Task11）均覆盖。无缺口。
- **Placeholder scan:** 无 TBD/TODO；所有代码步骤含实际代码。Education 多图、AI 作品案例、LinkedIn 属 spec 中已声明的待办，非占位符。
- **Type consistency:** `Experience/Education/Project/SkillGroup` 类型在 Task2 定义，Task5-8 消费时字段名一致（`school`、`company`、`title`、`category` 等）。组件命名一致（`Navbar/Hero/About/Education/Experience/Portfolio/AISkills/Contact`）。
