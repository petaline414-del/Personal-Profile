# Personal Portfolio Website — Design Spec

- **Date:** 2026-08-15
- **Author:** 莫晶晶 (with AI collaboration)
- **Status:** Draft — pending user review

---

## 1. Overview

一个个人作品集网站，用于展示简历、品牌营销能力与 AI 使用能力，服务求职。

- **目标岗位：** 出海行业 mkt 岗位（整合营销 / KOL 营销 / 市场管培），行业覆盖互联网与品牌方
- **目标受众：** 外企 / 海外品牌的招聘方
- **语言：** 仅英文
- **一句话定位 (tagline)：** *"Overseas brand marketer — turning consumer insights into global campaigns"*

## 2. Site Structure（单页滚动 + 顶部锚点导航）

| # | Section | 内容 |
|---|---|---|
| 1 | Hero | 超大 tagline + 黑白人像（杂志封面感），荧光绿高亮关键词 |
| 2 | About Me | 照片 + 个人介绍 + 核心定位 |
| 3 | Education | 南洋理工（硕士）+ 上海大学（本科），预留多图展示位 |
| 4 | Experience | 4 段实习，卡片错落，突出数据成果 |
| 5 | Portfolio | 3 个商赛作品（欧莱雅 / 元气森林 / 蒙牛） |
| 6 | AI & Skills | AI 工具栈（Claude Code / Gemini / GPT）+ 本站诞生记 |
| 7 | Contact | 邮箱 + 电话 + footer |

## 3. Visual Design System

**配色**
- 底色：米白 `#F5F3EE` / 纯白 `#FFFFFF`
- 主文本：近黑 `#111111` + 深灰 `#333333`
- 高亮点缀：荧光黄绿（Acid Lime）`#D4FF00` —— 关键词高亮、人像发光轮廓、激活卡片底色、手写词提亮
- 人像：黑白（grayscale）+ 荧光绿发光轮廓（需抠图处理）

**字体**
- 大标题：粗无衬线 `Space Grotesk`（或 `Archivo Black`）
- 正文：无衬线 `Inter`
- 手写点缀：`Caveat`（用于关键词，倾斜手绘感）

**布局与氛围**
- Hero：左右分栏，左大字宣言 + 右黑白肖像，个人宣言海报感
- 经历/能力：模块化网格卡片错落，人物抠图穿插，微小纵深
- 整体：Neo-Modern & Energetic —— 专业极简 + 运动感 + 前卫荧光

## 4. Content & Assets

**About Me**
- 照片：`/Users/mojingjing/Desktop/求职秋招/简历照片/微信图片_20260801204911_601_15.jpg`（黑白 + 抠图 + 荧光绿轮廓）
- 定位 tagline（英文，已定）
- 求职意向：Overseas brand marketing（integrated marketing / KOL marketing / marketing trainee）

**Education**
- 南洋理工大学 — 硕士，项目管理，2026.08–2027.06
- 上海大学 — 本科，工商管理，GPA 3.4/4.0，2022.09–2026.06
- 主修：Marketing, Financial Management, Accounting, Management Consulting, Business Statistics
- 预留多图展示位（校园/毕业照，用户后续提供）

**Experience（4 段实习，英文文案待翻译）**
1. Insta360 — 市场营销实习生（2026.04–2026.07）：海外达人营销、Snap 产品线曝光 600W+、AI 工作流优化（效率 +20%）
2. 传音控股 Oraimo — 海外达人营销实习生（2025.12–2026.04）：5+ 新兴市场 campaign、曝光 800W+、销售转化 200K USD
3. 钛动科技 Sparkfly — 客户运营策划实习生（2025.07–2025.12）：华为/荣耀/卡夫亨氏整合营销、方案采纳率 70%+
4. Deckers Brands HOKA — 经销商运营实习生（2024.05–2024.09）：30+ 经销商数据分析、竞品分析

**Portfolio（3 个商赛，队长）**
1. 欧莱雅 Brandstorm 2025 — 男性运动防晒，胶囊防晒 + 整合营销，全国 Top100（前 0.75%）
2. 元气森林宇宙大赛 — 「秋日自在计划」，捡秋 + 自在悦己，营销赛道 Top30（前 2.7%）
3. 蒙牛优益C — 「重塑你的轻微醺体验」，圣诞季抖音调酒挑战，全国 Top30（前 0.7%）
- 素材：`Desktop/商赛/` 下的 3 份 PDF（可截图作封面）

**AI & Skills**
- AI 工具栈：Claude Code、Gemini、GPT
- AI 协作过程：本站诞生记（需求 → 设计 → 开发 → 部署，附 prompt 摘录 + 人机分工）
- 其他技能：Office、SPSS、SQL、剪映、秀米、Canva

**Contact**
- 邮箱：mjj8989414@163.com
- 电话：+86 18378073061

## 5. Tech Stack

- **Next.js（App Router）+ Tailwind CSS v4**
- 字体：`next/font`，图片：`next/image`
- 单页多 section 组件化，顶部锚点导航
- 部署：**Vercel**（免费、海外快、自定义域名）

## 6. Open Items / 待办

- [ ] Education 部分多图（用户后续提供）
- [ ] AI 作品案例（达人工作台文件缺失，暂不放，后续补）
- [ ] LinkedIn 链接（未提供，可选）
- [ ] git 提交身份（user.name / user.email 未配置）
- [ ] Vercel 部署（需 GitHub 账号）
