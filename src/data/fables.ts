/**
 * fables.ts — Division VI「陆 · 认知寓言」数据层
 * ---------------------------------------------------------------------------
 * 原创认知寓言：每期以一个本站关注的认知主题为主线，用一个原创故事承载一个
 * 认知概念；故事与批注均为 Rayman 原创，和 Division V 的「原文逐字摘录 +
 * 本站结构化整理」严格区分。
 *
 * 新增一期时：追加 Fable 对象即可，slug 同时用于 /fables/<slug>/ 路由。
 */
export interface FableNote {
  zh: string;
  en: string;
}

export interface FableMapping {
  imageZh: string;
  imageEn: string;
  conceptZh: string;
  conceptEn: string;
}

export interface Fable {
  slug: string;
  num: number;
  date: string;
  title: string;
  titleEn: string;
  kicker: string;
  kickerEn: string;
  subtitle: string;
  subtitleEn: string;
  seal: string;
  sealEn: string;
  verticalTitle: string;
  verticalTitleEn: string;
  obiZh: string;
  obiEn: string;
  /** 选题主线：本项目长期关注的认知领域，用于归档与后续筛选。 */
  theme: string;
  themeEn: string;
  /** 六大关注领域之一或多个，用于选题地图与后续筛选。 */
  field: string;
  fieldEn: string;
  /** 站在「我」的位置，这一期处理的核心追问。 */
  questionZh: string;
  questionEn: string;
  paragraphs: FableNote[];
  epiphany: FableNote;
  notes: { zh: string; en: string }[];
  mappings: FableMapping[];
  deepDive: { zh: string; en: string }[];
  axiomKeys: string[];
  readingLinks: { href: string; zh: string; en: string }[];
}

// 本文件不再手工维护寓言数据：由 scripts/parse-fables.mjs 从
// Obsidian vault 的 寓言/*.md（仅 status: approved）生成到
// src/data/generated/fables.ts。新增一期 = 在 vault 新建一篇 approved 的 md。
import { fables } from './generated/fables';
export { fables };

/** 六大长期关注领域：每期至少落其一，避免为日更而散焦。 */
export const fableFields = [
  { key: 'ai-deployment', zh: 'AI 部署', en: 'AI deployment' },
  { key: 'ai-agent', zh: 'AI Agent', en: 'AI agents' },
  { key: 'semiconductor-materials', zh: '半导体材料创新应用', en: 'Semiconductor materials & applications' },
  { key: 'value-investing', zh: '价值投资', en: 'Value investing' },
  { key: 'philosophy', zh: '哲学思考', en: 'Philosophical thinking' },
  { key: 'world-history', zh: '世界历史', en: 'World history' },
] as const;

export const fableBySlug = new Map(fables.map((f) => [f.slug, f]));
export const latestFable = fables[0];
