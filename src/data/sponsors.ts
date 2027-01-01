/**
 * 赞助页面集中配置与数据加载入口
 *
 * 目录职责：
 * - `src/data/sponsors.ts`（本文件）：类型定义、赞助渠道配置、30 天活跃判定与名单合并逻辑（CI 不修改）
 * - `src/data/sponsors-synced.json`：纯 JSON，专供 GitHub Actions 自动拉取并全量覆盖写入
 * - `src/data/sponsors-manual.json`：纯 JSON，手动维护（如 Ko-fi、线下赞助、自定义寄语，CI 永不覆盖）
 *
 * 维护指南：
 * 1. 配置赞助渠道：在下方 `SPONSOR_CHANNELS` 中增改链接或收款码（收款码建议放 `static/images/sponsor/`）。
 * 2. 手动增补赞助者：编辑 `src/data/sponsors-manual.json` 的 `sponsors` 数组，字段见下方 `SponsorEntry`：
 *    ```json
 *    {
 *      "sponsors": [
 *        {
 *          "name": "Example Server",
 *          "tier": "gold",
 *          "url": "https://example.com",
 *          "avatar": "/images/sponsor/example.png",
 *          "message": { "en": "Thanks!", "zh": "感谢维护！" },
 *          "since": "2026-10",
 *          "lastSponsoredAt": "2027-01-01"
 *        }
 *      ]
 *    }
 *    ```
 * 3. 自动同步赞助者：GitHub Actions 直接覆写 `src/data/sponsors-synced.json`：
 *    `{ "updatedAt": "2027-01-01T00:00:00Z", "sponsors": [ ... ] }`
 *    合并时同 `id` / `github` / `name` 的记录会自动去重，且手动配置字段优先覆盖同步字段。
 */

import syncedSponsorsFile from './sponsors-synced.json';
import manualSponsorsFile from './sponsors-manual.json';

export type LocalizedText = {
  en: string;
  zh?: string;
  ru?: string;
};

export type SponsorChannelIcon =
  | 'afdian'
  | 'github'
  | 'opencollective'
  | 'kofi'
  | 'qr'
  | 'heart'
  | 'globe';

export type SponsorChannel = {
  /** 唯一标识，用于 React key */
  id: string;
  /** 渠道展示形式：外部平台链接 或 静态收款码图片 */
  type: 'link' | 'qrcode';
  /** 内置 SVG 图标类型 */
  icon: SponsorChannelIcon;
  /** 渠道名称 */
  name: LocalizedText | string;
  /** 可选角标（例如币种/区域说明） */
  badge?: LocalizedText | string;
  /** 渠道简介 */
  description: LocalizedText | string;
  /** 外部赞助链接（type 为 'link' 时生效；留空时展示为“即将开放”） */
  href?: string;
  /** 按钮文案（可选，不填则使用默认文案） */
  ctaLabel?: LocalizedText | string;
  /** 收款码图片路径（type 为 'qrcode' 时生效，如 '/images/sponsor/wechat.png'；留空时展示为“即将开放”） */
  qrImage?: string;
  /** 扫码提示文案（可选） */
  qrHint?: LocalizedText | string;
  /** 优先推荐的语言列表（匹配当前站点语言时标注推荐并高亮按钮） */
  recommendedLocales?: string[];
  /** 是否在页面展示该渠道（默认 true） */
  enabled?: boolean;
};

export type SponsorTier = 'gold' | 'silver' | 'supporter';

export type SponsorSource =
  | 'github'
  | 'opencollective'
  | 'afdian'
  | 'kofi'
  | 'manual';

export type SponsorEntry = {
  /** 可选稳定唯一标识（如 'opencollective:12345'），便于自动同步与手动配置精确合并去重 */
  id?: string;
  /** 赞助者显示名称（个人昵称或组织名） */
  name: string;
  /** 赞助等级：gold（金牌）| silver（银牌）| supporter（社区支持者） */
  tier: SponsorTier;
  /** 可选来源平台标识 */
  source?: SponsorSource;
  /** 可选主页/站点链接 */
  url?: string;
  /** 可选头像链接（支持外部图片或 static/ 下的本地路径） */
  avatar?: string;
  /** 可选 GitHub 用户名（自动推断 GitHub 头像与主页，显式 url/avatar 优先） */
  github?: string;
  /** 可选赞助寄语或简介 */
  message?: LocalizedText | string;
  /** 可选首次赞助时间（如 '2026-10' 或 '2026-10-15'） */
  since?: string;
  /**
   * 最近一次赞助日期（推荐 'YYYY-MM-DD'，也支持 'YYYY-MM'）。
   * 未设置 `active` 时，页面会依据此日期（缺省回退到 `since`）判断近 30 天内为活跃赞助者，超过 30 天归入历史赞助者。
   */
  lastSponsoredAt?: string;
  /**
   * 可选手动覆盖活跃状态：
   * - `true`：强制归为活跃赞助者（适合持续月付、不想每月更新日期的情况）
   * - `false`：强制归为历史赞助者
   * - 省略：按 `lastSponsoredAt`（或 `since`）是否在近 30 天内自动判定
   */
  active?: boolean;
};

export type SyncedSponsorsPayload = {
  updatedAt: string | null;
  sponsors: SponsorEntry[];
};

export type ManualSponsorsPayload = {
  sponsors: SponsorEntry[];
};

/** 活跃赞助者判定窗口：近 30 天 */
export const ACTIVE_SPONSOR_WINDOW_DAYS = 30;
export const ACTIVE_SPONSOR_WINDOW_MS =
  ACTIVE_SPONSOR_WINDOW_DAYS * 24 * 60 * 60 * 1000;

/**
 * 解析赞助日期字符串为 UTC 当日结束时间戳（避免时区偏差导致提前过期）。
 * 支持 'YYYY-MM-DD'、'YYYY-MM'、'YYYY' 以及标准 ISO 字符串。
 */
export function parseSponsorDateMs(dateStr?: string): number | null {
  const value = dateStr?.trim();
  if (!value) {
    return null;
  }
  const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (ymd) {
    const year = Number(ymd[1]);
    const month = Number(ymd[2]);
    const day = Number(ymd[3]);
    return Date.UTC(year, month - 1, day, 23, 59, 59, 999);
  }
  const ym = /^(\d{4})-(\d{2})$/.exec(value);
  if (ym) {
    const year = Number(ym[1]);
    const month = Number(ym[2]);
    // month 传给 day=0 得到该月最后一天
    return Date.UTC(year, month, 0, 23, 59, 59, 999);
  }
  const y = /^(\d{4})$/.exec(value);
  if (y) {
    const year = Number(y[1]);
    return Date.UTC(year, 11, 31, 23, 59, 59, 999);
  }
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getSponsorDateMs(sponsor: SponsorEntry): number | null {
  return (
    parseSponsorDateMs(sponsor.lastSponsoredAt) ??
    parseSponsorDateMs(sponsor.since)
  );
}

/**
 * 纯数据基准时间：取所有赞助者中的最新日期，供 SSR 与浏览器首帧使用，避免 hydration 不一致；
 * 客户端挂载后再切换为真实 Date.now() 实时判断近 30 天窗口。
 */
export function getInitialReferenceMs(
  sponsors: SponsorEntry[],
): number | null {
  let latest: number | null = null;
  for (const sponsor of sponsors) {
    const ms = getSponsorDateMs(sponsor);
    if (ms !== null && (latest === null || ms > latest)) {
      latest = ms;
    }
  }
  return latest;
}

export function isSponsorActive(
  sponsor: SponsorEntry,
  referenceMs: number | null,
): boolean {
  if (typeof sponsor.active === 'boolean') {
    return sponsor.active;
  }
  if (referenceMs === null) {
    return false;
  }
  const dateMs = getSponsorDateMs(sponsor);
  if (dateMs === null) {
    return false;
  }
  return referenceMs - dateMs <= ACTIVE_SPONSOR_WINDOW_MS;
}

export function splitSponsorsByActivity(
  sponsors: SponsorEntry[],
  referenceMs: number | null,
): {active: SponsorEntry[]; past: SponsorEntry[]} {
  const active: SponsorEntry[] = [];
  const past: SponsorEntry[] = [];

  for (const sponsor of sponsors) {
    if (isSponsorActive(sponsor, referenceMs)) {
      active.push(sponsor);
    } else {
      past.push(sponsor);
    }
  }

  const sortByLatest = (list: SponsorEntry[]) =>
    list.sort((a, b) => {
      const aMs = getSponsorDateMs(a) ?? -Infinity;
      const bMs = getSponsorDateMs(b) ?? -Infinity;
      return bMs - aMs;
    });

  sortByLatest(active);
  sortByLatest(past);
  return {active, past};
}

export function resolveLocalizedText(
  text: LocalizedText | string,
  locale: string,
): string {
  if (typeof text === 'string') {
    return text;
  }
  if (locale === 'zh' && text.zh) {
    return text.zh;
  }
  if (locale === 'ru' && text.ru) {
    return text.ru;
  }
  return text.en;
}

export function isChannelConfigured(channel: SponsorChannel): boolean {
  if (channel.type === 'link') {
    return Boolean(channel.href?.trim());
  }
  return Boolean(channel.qrImage?.trim());
}

/**
 * 赞助渠道配置列表
 *
 * 填入真实的 `href` 或 `qrImage` 后，卡片会自动变为可点击的赞助入口或二维码展示卡；
 * 留空时页面会优雅展示“即将开放”状态，不会产生失效链接。
 */
export const SPONSOR_CHANNELS: SponsorChannel[] = [
  {
    id: 'github-sponsors',
    type: 'link',
    icon: 'github',
    name: {
      en: 'GitHub Sponsors',
      zh: 'GitHub Sponsors',
      ru: 'GitHub Sponsors',
    },
    badge: {
      en: 'Global · Card / PayPal',
      zh: '国际渠道',
      ru: 'Международный',
    },
    description: {
      en: 'Sponsor directly on GitHub with recurring or one-time tiers for international supporters and organizations.',
      zh: '适合海外开发者与开源组织，通过 GitHub Sponsors 进行单次或定期赞助。',
      ru: 'Регулярная или разовая поддержка напрямую через GitHub Sponsors для международных участников и компаний.',
    },
    // 示例：href: 'https://github.com/sponsors/your-org',
    href: '',
    ctaLabel: {
      en: 'Sponsor on GitHub',
      zh: '前往 GitHub 赞助',
      ru: 'Поддержать на GitHub',
    },
    enabled: true,
  },
  {
    id: 'open-collective',
    type: 'link',
    icon: 'opencollective',
    name: {
      en: 'Open Collective',
      zh: 'Open Collective',
      ru: 'Open Collective',
    },
    badge: {
      en: 'Transparent · Global',
      zh: '公开透明 · 国际渠道',
      ru: 'Прозрачно · Глобально',
    },
    description: {
      en: 'Support MemoriesOfTime with transparent community funding — ideal for international individuals and corporate sponsors.',
      zh: '通过 Open Collective 以公开透明的方式资助 MemoriesOfTime，支持国际个人与企业赞助。',
      ru: 'Поддержите MemoriesOfTime через прозрачное финансирование сообщества — удобно для частных лиц и компаний по всему миру.',
    },
    href: 'https://opencollective.com/memories-of-time',
    ctaLabel: {
      en: 'Open Collective',
      zh: '前往 Open Collective',
      ru: 'Open Collective',
    },
    recommendedLocales: ['en', 'ru'],
    enabled: true,
  },
  {
    id: 'ko-fi',
    type: 'link',
    icon: 'kofi',
    name: {
      en: 'Ko-fi',
      zh: 'Ko-fi',
      ru: 'Ko-fi',
    },
    badge: {
      en: 'Global · PayPal / Card',
      zh: '国际 · 一次性 / 月付',
      ru: 'Глобально · Карта / PayPal',
    },
    description: {
      en: 'Buy MemoriesOfTime a coffee with quick one-time tips or monthly memberships via PayPal or card.',
      zh: '通过 Ko-fi 请我们喝杯咖啡，支持 PayPal 与国际银行卡进行单次打赏或按月支持。',
      ru: 'Угостите MemoriesOfTime кофе — быстрая разовая или ежемесячная поддержка через PayPal и карты.',
    },
    href: 'https://ko-fi.com/memoriesoftime',
    ctaLabel: {
      en: 'Support on Ko-fi',
      zh: '前往 Ko-fi 支持',
      ru: 'Поддержать на Ko-fi',
    },
    enabled: true,
  },
  {
    id: 'afdian',
    type: 'link',
    icon: 'afdian',
    name: {
      en: 'Afdian',
      zh: '爱发电',
      ru: 'Afdian',
    },
    badge: {
      en: 'CNY · Alipay / WeChat',
      zh: '支持微信 / 支付宝',
      ru: 'CNY · Alipay / WeChat',
    },
    description: {
      en: 'Support Nukkit-MOT with monthly or one-time sponsorships via Afdian — convenient for users in mainland China.',
      zh: '通过爱发电按月或单次赞助 Nukkit-MOT，支持微信与支付宝，适合国内服主与开发者。',
      ru: 'Поддержите Nukkit-MOT ежемесячно или разово через Afdian — удобно для пользователей с поддержкой Alipay и WeChat.',
    },
    href: 'https://ifdian.net/a/ltname',
    ctaLabel: {
      en: 'Sponsor on Afdian',
      zh: '前往爱发电赞助',
      ru: 'Поддержать на Afdian',
    },
    recommendedLocales: ['zh'],
    enabled: true,
  },
  // 如需新增静态收款码渠道，可取消注释并在 static/images/sponsor/ 放入图片：
  // {
  //   id: 'qrcode',
  //   type: 'qrcode',
  //   icon: 'qr',
  //   name: {en: 'Direct QR Donation', zh: '扫码赞赏', ru: 'Пожертвование по QR'},
  //   description: {en: 'Scan the QR code to donate.', zh: '扫描收款码直接赞赏。'},
  //   qrImage: '/images/sponsor/donate-qr.png',
  //   enabled: true,
  // },
];

function sponsorMergeKey(sponsor: SponsorEntry): string {
  if (sponsor.id?.trim()) {
    return `id:${sponsor.id.trim().toLowerCase()}`;
  }
  if (sponsor.github?.trim()) {
    return `gh:${sponsor.github.trim().toLowerCase()}`;
  }
  return `name:${sponsor.name.trim().toLowerCase()}`;
}

function pickLatestDate(a?: string, b?: string): string | undefined {
  const aMs = parseSponsorDateMs(a);
  const bMs = parseSponsorDateMs(b);
  if (aMs === null) {
    return b;
  }
  if (bMs === null) {
    return a;
  }
  return bMs >= aMs ? b : a;
}

/**
 * 合并自动同步名单（sponsors-synced.json）与手动名单（sponsors-manual.json）：
 * - 按 id -> github -> name 去重；
 * - 命中同一赞助者时，手动条目的非空字段覆盖同步条目，lastSponsoredAt 取较新日期。
 */
export function mergeSponsorLists(
  synced: SponsorEntry[],
  manual: SponsorEntry[],
): SponsorEntry[] {
  const byKey = new Map<string, SponsorEntry>();
  for (const item of synced) {
    byKey.set(sponsorMergeKey(item), item);
  }
  for (const item of manual) {
    const key = sponsorMergeKey(item);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, item);
    } else {
      byKey.set(key, {
        ...existing,
        ...item,
        since: existing.since ?? item.since,
        lastSponsoredAt: pickLatestDate(
          existing.lastSponsoredAt,
          item.lastSponsoredAt,
        ),
      });
    }
  }
  return Array.from(byKey.values());
}

const syncedPayload = syncedSponsorsFile as SyncedSponsorsPayload;
const manualPayload = manualSponsorsFile as ManualSponsorsPayload;

/** 最近一次 GitHub Actions 自动同步的时间（UTC ISO 字符串，未同步过时为 null） */
export const SPONSORS_SYNCED_UPDATED_AT: string | null =
  syncedPayload.updatedAt ?? null;

/** 合并后的完整赞助者名单（自动同步 + 手动维护） */
export const SPONSORS: SponsorEntry[] = mergeSponsorLists(
  syncedPayload.sponsors ?? [],
  manualPayload.sponsors ?? [],
);
