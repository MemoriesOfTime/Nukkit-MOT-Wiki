import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useEffect, useRef, useState} from 'react';
import {
  SPONSOR_CHANNELS,
  SPONSORS,
  getInitialReferenceMs,
  isChannelConfigured,
  resolveLocalizedText,
  splitSponsorsByActivity,
  type SponsorChannel,
  type SponsorChannelIcon,
  type SponsorEntry,
  type SponsorTier,
} from '@site/src/data/sponsors';
import styles from './sponsor.module.css';

const REPO_URL = 'https://github.com/MemoriesOfTime/Nukkit-MOT';
const ISSUES_URL = 'https://github.com/MemoriesOfTime/Nukkit-MOT/issues';
const SHARE_URL = 'https://www.nukkit-mot.com';

function HeartIcon({size = 16}: {size?: number}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function IssueIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

function ChannelIcon({kind}: {kind: SponsorChannelIcon}) {
  switch (kind) {
    case 'afdian':
      return (
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="currentColor"
          aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'opencollective':
      return (
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true">
          <path d="M16.95 7.05a7 7 0 1 0 0 9.9" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" opacity="0.55" />
        </svg>
      );
    case 'kofi':
      return (
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );
    case 'qr':
      return (
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <path d="M14 14h3v3h-3z" />
          <path d="M20 14v3h-3" />
          <path d="M14 20h6" />
        </svg>
      );
    case 'globe':
      return (
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case 'heart':
    default:
      return <HeartIcon size={22} />;
  }
}

type FundingUseItem = {
  id: string;
  icon: React.ReactElement;
  titleId: string;
  titleDefault: string;
  descId: string;
  descDefault: string;
};

const FUNDING_USES: FundingUseItem[] = [
  {
    id: 'infrastructure',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <rect x="2" y="3" width="20" height="7" rx="2" />
        <rect x="2" y="14" width="20" height="7" rx="2" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
      </svg>
    ),
    titleId: 'sponsor.uses.infra.title',
    titleDefault: 'Servers & Infrastructure',
    descId: 'sponsor.uses.infra.desc',
    descDefault:
      'Covers hosting, domain names, CDN bandwidth and build mirrors for the wiki, plugin platform and community forums.',
  },
  {
    id: 'protocol',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    titleId: 'sponsor.uses.protocol.title',
    titleDefault: 'Multi-Version Maintenance',
    descId: 'sponsor.uses.protocol.desc',
    descDefault:
      'Sustains ongoing compatibility with new Minecraft Bedrock protocols, NetEase clients, blocks, entities and vanilla mechanics.',
  },
  {
    id: 'testing',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    titleId: 'sponsor.uses.testing.title',
    titleDefault: 'Development & CI Testing',
    descId: 'sponsor.uses.testing.desc',
    descDefault:
      'Supports automated builds, performance profiling, stress testing environments and multi-device compatibility checks.',
  },
  {
    id: 'ecosystem',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    titleId: 'sponsor.uses.ecosystem.title',
    titleDefault: 'Docs & Plugin Ecosystem',
    descId: 'sponsor.uses.ecosystem.desc',
    descDefault:
      'Helps improve plugin APIs, keep multilingual documentation accurate and support community contributors.',
  },
];

function ChannelCard({
  channel,
  locale,
  isRecommended,
  onOpenQr,
}: {
  channel: SponsorChannel;
  locale: string;
  isRecommended: boolean;
  onOpenQr: (info: {title: string; imageUrl: string}) => void;
}) {
  const name = resolveLocalizedText(channel.name, locale);
  const description = resolveLocalizedText(channel.description, locale);
  const badge = channel.badge ? resolveLocalizedText(channel.badge, locale) : null;
  const configured = isChannelConfigured(channel);
  const qrSrc = useBaseUrl(channel.qrImage?.trim() || '/');

  return (
    <article
      className={clsx(
        styles.channelCard,
        isRecommended && styles.channelCardRecommended,
      )}>
      <div className={styles.channelTop}>
        <span className={styles.channelIcon}>
          <ChannelIcon kind={channel.icon} />
        </span>
        <div className={styles.channelBadges}>
          {isRecommended && (
            <span className={clsx(styles.badge, styles.badgeRecommended)}>
              <Translate id="sponsor.channel.recommended">Recommended</Translate>
            </span>
          )}
          {badge && <span className={styles.badge}>{badge}</span>}
        </div>
      </div>

      <Heading as="h3" className={styles.channelName}>
        {name}
      </Heading>
      <p className={styles.channelDesc}>{description}</p>

      <div className={styles.channelFooter}>
        {!configured ? (
          <div className={styles.comingSoon} aria-disabled="true">
            <span className={styles.comingSoonDot} aria-hidden="true" />
            <Translate id="sponsor.channel.comingSoon">Coming soon</Translate>
          </div>
        ) : channel.type === 'link' ? (
          <Link
            className={clsx(
              'button',
              isRecommended ? 'button--primary' : 'button--secondary',
              styles.channelButton,
            )}
            href={channel.href!.trim()}
            target="_blank"
            rel="noopener noreferrer">
            {channel.ctaLabel
              ? resolveLocalizedText(channel.ctaLabel, locale)
              : translate({
                  id: 'sponsor.channel.openLink',
                  message: 'Sponsor now',
                })}
          </Link>
        ) : (
          <button
            type="button"
            className={styles.qrTrigger}
            onClick={() => onOpenQr({title: name, imageUrl: qrSrc})}
            aria-label={translate(
              {
                id: 'sponsor.channel.enlargeQrAria',
                message: 'Enlarge QR code for {name}',
              },
              {name},
            )}>
            <span className={styles.qrFrame}>
              <img
                className={styles.qrImage}
                src={qrSrc}
                alt={name}
                loading="lazy"
              />
            </span>
            <span className={styles.qrHint}>
              {channel.qrHint
                ? resolveLocalizedText(channel.qrHint, locale)
                : translate({
                    id: 'sponsor.channel.qrHintDefault',
                    message: 'Click to enlarge',
                  })}
            </span>
          </button>
        )}
      </div>
    </article>
  );
}

function SponsorAvatar({
  sponsor,
  size,
}: {
  sponsor: SponsorEntry;
  size: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const rawAvatar =
    sponsor.avatar?.trim() ||
    (sponsor.github
      ? `https://github.com/${sponsor.github}.png?size=${size * 2}`
      : '');
  const resolvedAvatar = useBaseUrl(rawAvatar || '/');

  if (rawAvatar && !imgFailed) {
    return (
      <img
        className={styles.sponsorAvatar}
        src={resolvedAvatar}
        width={size}
        height={size}
        loading="lazy"
        alt=""
        onError={() => setImgFailed(true)}
      />
    );
  }

  const initial = sponsor.name.trim().charAt(0).toUpperCase() || '?';
  return (
    <span
      className={styles.sponsorAvatarFallback}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(12, Math.round(size * 0.42)),
      }}
      aria-hidden="true">
      {initial}
    </span>
  );
}

function resolveSponsorUrl(sponsor: SponsorEntry): string | undefined {
  if (sponsor.url?.trim()) {
    return sponsor.url.trim();
  }
  if (sponsor.github?.trim()) {
    return `https://github.com/${sponsor.github.trim()}`;
  }
  return undefined;
}

function SponsorTierCard({
  sponsor,
  locale,
  tier,
  muted = false,
}: {
  sponsor: SponsorEntry;
  locale: string;
  tier: 'gold' | 'silver';
  muted?: boolean;
}) {
  const href = resolveSponsorUrl(sponsor);
  const message = sponsor.message
    ? resolveLocalizedText(sponsor.message, locale)
    : null;
  const dateLabel = sponsor.lastSponsoredAt?.trim() || sponsor.since?.trim();
  const avatarSize = tier === 'gold' && !muted ? 52 : 42;
  const content = (
    <>
      <SponsorAvatar sponsor={sponsor} size={avatarSize} />
      <div className={styles.sponsorBody}>
        <div className={styles.sponsorNameRow}>
          <span className={styles.sponsorName}>{sponsor.name}</span>
          {dateLabel && (
            <span className={styles.sponsorSince}>{dateLabel}</span>
          )}
        </div>
        {message && <p className={styles.sponsorMessage}>{message}</p>}
      </div>
    </>
  );

  const cardClass = clsx(
    styles.sponsorCard,
    tier === 'gold' && !muted && styles.sponsorCardGold,
    muted && styles.sponsorCardPast,
  );

  if (href) {
    return (
      <Link
        className={cardClass}
        href={href}
        target="_blank"
        rel="noopener noreferrer">
        {content}
      </Link>
    );
  }
  return <div className={cardClass}>{content}</div>;
}

function SupporterChip({
  sponsor,
  muted = false,
}: {
  sponsor: SponsorEntry;
  muted?: boolean;
}) {
  const href = resolveSponsorUrl(sponsor);
  const dateLabel = sponsor.lastSponsoredAt?.trim() || sponsor.since?.trim();
  const content = (
    <>
      <SponsorAvatar sponsor={sponsor} size={26} />
      <span>{sponsor.name}</span>
      {muted && dateLabel && (
        <span className={styles.supporterChipDate}>{dateLabel}</span>
      )}
    </>
  );
  const chipClass = clsx(
    styles.supporterChip,
    muted && styles.supporterChipPast,
  );

  if (href) {
    return (
      <Link
        className={chipClass}
        href={href}
        target="_blank"
        rel="noopener noreferrer">
        {content}
      </Link>
    );
  }
  return <span className={chipClass}>{content}</span>;
}

function SponsorTierList({
  sponsors,
  locale,
  muted = false,
}: {
  sponsors: SponsorEntry[];
  locale: string;
  muted?: boolean;
}) {
  const byTier: Record<SponsorTier, SponsorEntry[]> = {
    gold: sponsors.filter((s) => s.tier === 'gold'),
    silver: sponsors.filter((s) => s.tier === 'silver'),
    supporter: sponsors.filter((s) => s.tier === 'supporter'),
  };

  return (
    <div>
      {(['gold', 'silver', 'supporter'] as SponsorTier[]).map((tier) => {
        const list = byTier[tier];
        if (list.length === 0) {
          return null;
        }
        const meta = TIER_META[tier];
        return (
          <div key={tier} className={styles.tierGroup}>
            <Heading as="h4" className={styles.tierHeading}>
              <span
                className={clsx(styles.tierDot, meta.dotClass)}
                aria-hidden="true"
              />
              <Translate id={meta.titleId}>{meta.titleDefault}</Translate>
            </Heading>
            {tier === 'supporter' ? (
              <div className={styles.supporterWall}>
                {list.map((sponsor) => (
                  <SupporterChip
                    key={`${tier}-${sponsor.name}-${sponsor.lastSponsoredAt ?? sponsor.since ?? ''}`}
                    sponsor={sponsor}
                    muted={muted}
                  />
                ))}
              </div>
            ) : (
              <div
                className={
                  tier === 'gold' && !muted
                    ? styles.goldGrid
                    : styles.silverGrid
                }>
                {list.map((sponsor) => (
                  <SponsorTierCard
                    key={`${tier}-${sponsor.name}-${sponsor.lastSponsoredAt ?? sponsor.since ?? ''}`}
                    sponsor={sponsor}
                    locale={locale}
                    tier={tier}
                    muted={muted}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

type SponsorFilter = 'all' | 'active' | 'past';

const INITIAL_REFERENCE_MS = getInitialReferenceMs(SPONSORS);

const TIER_META: Record<
  SponsorTier,
  {titleId: string; titleDefault: string; dotClass: string}
> = {
  gold: {
    titleId: 'sponsor.tiers.gold',
    titleDefault: 'Gold Sponsors',
    dotClass: styles.tierDotGold,
  },
  silver: {
    titleId: 'sponsor.tiers.silver',
    titleDefault: 'Silver Sponsors',
    dotClass: styles.tierDotSilver,
  },
  supporter: {
    titleId: 'sponsor.tiers.supporter',
    titleDefault: 'Community Supporters',
    dotClass: styles.tierDotSupporter,
  },
};

export default function SponsorPage(): React.ReactElement {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const [activeQr, setActiveQr] = useState<{
    title: string;
    imageUrl: string;
  } | null>(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [sponsorFilter, setSponsorFilter] = useState<SponsorFilter>('all');
  // 初始使用纯数据基准时间确保 SSR 与水合一致，挂载后再切到浏览器当前时间动态判断近 30 天活跃窗口
  const [referenceMs, setReferenceMs] = useState<number | null>(
    INITIAL_REFERENCE_MS,
  );
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setReferenceMs(Date.now());
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!activeQr) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveQr(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeQr]);

  const handleCopyShareLink = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SHARE_URL);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const input = document.createElement('textarea');
        input.value = SHARE_URL;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        copied = document.execCommand('copy');
        document.body.removeChild(input);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedShareLink(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedShareLink(false);
      }, 2200);
    }
  };

  const enabledChannels = SPONSOR_CHANNELS.filter((c) => c.enabled !== false);
  const hasAnyConfiguredChannel = enabledChannels.some(isChannelConfigured);

  const {active: activeSponsors, past: pastSponsors} = splitSponsorsByActivity(
    SPONSORS,
    referenceMs,
  );
  const showActiveGroup =
    sponsorFilter === 'all' || sponsorFilter === 'active';
  const showPastGroup = sponsorFilter === 'all' || sponsorFilter === 'past';

  return (
    <Layout
      title={translate({
        id: 'sponsor.layout.title',
        message: 'Sponsor Nukkit-MOT',
      })}
      description={translate({
        id: 'sponsor.layout.description',
        message:
          'Support the development, multi-version maintenance and community infrastructure of Nukkit-MOT.',
      })}>
      <main className={styles.page}>
        <div className="container">
          <header className={styles.pageHeader}>
            <div className={styles.pageHeaderBody}>
              <div className={styles.heroEyebrow}>
                <HeartIcon size={14} />
                <Translate
                  id="sponsor.hero.eyebrow"
                  description="Small badge above the sponsor page title">
                  Open Source · Community Powered
                </Translate>
              </div>
              <Heading as="h1" className={styles.title}>
                <Translate id="sponsor.title" description="Sponsor page title">
                  Support Nukkit-MOT
                </Translate>
              </Heading>
            </div>
            <div className={styles.heroActions}>
              <Link
                className="button button--primary"
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer">
                <Translate
                  id="sponsor.hero.ctaGithub"
                  description="Primary button linking to GitHub repository to star">
                  Star on GitHub
                </Translate>
              </Link>
              <a
                className="button button--secondary"
                href="#financial-sponsorship">
                <Translate
                  id="sponsor.hero.ctaPrimary"
                  description="Secondary button scrolling to financial sponsorship options">
                  Financial Sponsorship
                </Translate>
              </a>
            </div>
          </header>

          {/* 开篇致谢信：先以文章引导点 Star、发 Issue、分享给伙伴，再自然承接下方付费赞助 */}
          <section
            id="ways-to-sponsor"
            className={styles.letterCard}
            aria-labelledby="sponsor-letter-title">
            <Heading
              as="h2"
              id="sponsor-letter-title"
              className={styles.letterTitle}>
              <Translate
                id="sponsor.letter.title"
                description="Opening letter heading on the sponsor page">
                To Everyone Who Has Walked Through Time with Nukkit-MOT
              </Translate>
            </Heading>

            <p className={styles.letterParagraph}>
              <Translate
                id="sponsor.letter.p1"
                description="Opening letter first paragraph">
                Thank you to everyone who follows, uses, and supports
                Nukkit-MOT. Just like our name, MemoriesOfTime, every blocky
                world it carries holds countless days, nights, and memories
                shared side by side. The road of open source is rarely easy—yet
                after late nights chasing bugs, refining compatibility, and
                pushing commit after commit, knowing that people on the other
                side of the screen are brought together by this project makes
                every bit of perseverance worthwhile.
              </Translate>
            </p>

            <p className={styles.letterParagraph}>
              <Translate
                id="sponsor.letter.p2"
                description="Opening letter lead-in before the three free ways to support">
                Before deciding to sponsor us financially, we would love for you
                to try these small gestures first—they cost nothing, yet give us
                boundless strength:
              </Translate>
            </p>

            <div className={styles.freeActionGrid}>
              <Link
                className={clsx(
                  styles.freeActionCard,
                  styles.freeActionCardStar,
                )}
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer">
                <div className={styles.freeActionTop}>
                  <span className={styles.freeActionIcon}>
                    <StarIcon />
                  </span>
                  <span className={styles.freeActionTitle}>
                    <Translate id="sponsor.freeSupport.starTitle">
                      Light Up a Star
                    </Translate>
                  </span>
                </div>
                <p className={styles.freeActionDesc}>
                  <Translate id="sponsor.freeSupport.starDesc">
                    This little star is the most direct encouragement we see
                    every time we open the repository. It tells us our
                    dedication has been noticed.
                  </Translate>
                </p>
                <span className={styles.freeActionLinkLabel}>
                  <Translate id="sponsor.freeSupport.starAction">
                    Star on GitHub →
                  </Translate>
                </span>
              </Link>

              <Link
                className={styles.freeActionCard}
                href={ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer">
                <div className={styles.freeActionTop}>
                  <span className={styles.freeActionIcon}>
                    <IssueIcon />
                  </span>
                  <span className={styles.freeActionTitle}>
                    <Translate id="sponsor.freeSupport.issuesTitle">
                      Open an Issue
                    </Translate>
                  </span>
                </div>
                <p className={styles.freeActionDesc}>
                  <Translate id="sponsor.freeSupport.issuesDesc">
                    Every thoughtful bug report, suggestion, or feedback helps
                    make Nukkit-MOT more reliable and saves future users from
                    hitting the same roadblocks.
                  </Translate>
                </p>
                <span className={styles.freeActionLinkLabel}>
                  <Translate id="sponsor.freeSupport.issuesAction">
                    Open GitHub Issues →
                  </Translate>
                </span>
              </Link>

              <button
                type="button"
                className={styles.freeActionCard}
                onClick={handleCopyShareLink}>
                <div className={styles.freeActionTop}>
                  <span className={styles.freeActionIcon}>
                    <ShareIcon />
                  </span>
                  <span className={styles.freeActionTitle}>
                    <Translate id="sponsor.freeSupport.shareTitle">
                      Share with More Friends
                    </Translate>
                  </span>
                </div>
                <p className={styles.freeActionDesc}>
                  <Translate id="sponsor.freeSupport.shareDesc">
                    If Nukkit-MOT has ever helped you, consider recommending it
                    to friends who also love multiplayer servers and
                    development, passing this open-source warmth along.
                  </Translate>
                </p>
                <span className={styles.freeActionLinkLabel}>
                  {copiedShareLink ? (
                    <Translate id="sponsor.freeSupport.copied">
                      Project link copied!
                    </Translate>
                  ) : (
                    <Translate id="sponsor.freeSupport.copyLink">
                      Copy project link
                    </Translate>
                  )}
                </span>
              </button>
            </div>

            <p className={styles.letterParagraph}>
              <Translate
                id="sponsor.letter.p3"
                description="Opening letter transition to optional financial sponsorship">
                If, after all this, you still wish to support us financially
                within your means and help carry Nukkit-MOT even further, we
                will be deeply grateful—every contribution gives us the
                confidence to keep maintaining and iterating. And whether or not
                you choose to sponsor, as long as you still use, follow, or
                occasionally mention Nukkit-MOT, you are already a fellow
                traveler walking beside us.
              </Translate>
            </p>

            <p className={styles.letterClosing}>
              <Translate
                id="sponsor.letter.closing"
                description="Opening letter closing message">
                Thank you—may every server lit up for you hold onto the finest
                of times.
              </Translate>
            </p>
          </section>

          <section id="financial-sponsorship" className={styles.section}>
            <div className={styles.sectionHeader}>
              <Heading as="h2" className={styles.sectionTitle}>
                <Translate
                  id="sponsor.paid.title"
                  description="Section heading for paid sponsorship channel cards">
                  Financial Sponsorship
                </Translate>
              </Heading>
            </div>
            <p className={styles.sectionLead}>
              {hasAnyConfiguredChannel ? (
                <Translate
                  id="sponsor.paid.lead"
                  description="Subtitle for paid channels when configured">
                  If you would like to go further and support Nukkit-MOT
                  financially, choose whichever channel works best for you.
                </Translate>
              ) : (
                <Translate
                  id="sponsor.paid.leadPending"
                  description="Subtitle for paid channels while being configured">
                  Financial sponsorship channels are currently being prepared
                  and will be available here soon.
                </Translate>
              )}
            </p>

            {enabledChannels.length > 0 && (
              <div
                className={clsx(
                  styles.channelGrid,
                  enabledChannels.length === 4 && styles.channelGridFour,
                )}>
                {enabledChannels.map((channel) => (
                  <ChannelCard
                    key={channel.id}
                    channel={channel}
                    locale={locale}
                    isRecommended={Boolean(
                      channel.recommendedLocales?.includes(locale),
                    )}
                    onOpenQr={setActiveQr}
                  />
                ))}
              </div>
            )}
          </section>

          <section id="funding-uses" className={styles.section}>
            <div className={styles.sectionHeader}>
              <Heading as="h2" className={styles.sectionTitle}>
                <Translate
                  id="sponsor.uses.title"
                  description="Funding usage section title">
                  Where Your Support Goes
                </Translate>
              </Heading>
            </div>
            <p className={styles.sectionLead}>
              <Translate
                id="sponsor.uses.lead"
                description="Funding usage section subtitle">
                Every sponsorship goes directly toward sustaining the project
                and serving the Nukkit-MOT community.
              </Translate>
            </p>
            <div className={styles.usesGrid}>
              {FUNDING_USES.map((item) => (
                <div key={item.id} className={styles.useCard}>
                  <span className={styles.useIcon}>{item.icon}</span>
                  <div className={styles.useBody}>
                    <Heading as="h3" className={styles.useTitle}>
                      <Translate id={item.titleId}>{item.titleDefault}</Translate>
                    </Heading>
                    <p className={styles.useDesc}>
                      <Translate id={item.descId}>{item.descDefault}</Translate>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="sponsors" className={styles.section}>
            <div className={styles.sectionHeader}>
              <Heading as="h2" className={styles.sectionTitle}>
                <Translate
                  id="sponsor.wall.title"
                  description="Sponsors acknowledgment section title">
                  Our Sponsors
                </Translate>
                {SPONSORS.length > 0 && (
                  <span className={styles.sectionCount}>{SPONSORS.length}</span>
                )}
              </Heading>
              <div
                className={styles.filterGroup}
                role="tablist"
                aria-label={translate({
                  id: 'sponsor.wall.filterAria',
                  message: 'Filter sponsors by status',
                })}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={sponsorFilter === 'all'}
                  className={clsx(
                    styles.filterTab,
                    sponsorFilter === 'all' && styles.filterTabActive,
                  )}
                  onClick={() => setSponsorFilter('all')}>
                  <Translate id="sponsor.wall.filter.all">All</Translate>
                  <span className={styles.filterCount}>{SPONSORS.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={sponsorFilter === 'active'}
                  className={clsx(
                    styles.filterTab,
                    sponsorFilter === 'active' && styles.filterTabActive,
                  )}
                  onClick={() => setSponsorFilter('active')}>
                  <span className={styles.statusDotActive} aria-hidden="true" />
                  <Translate id="sponsor.wall.filter.active">
                    Active (30d)
                  </Translate>
                  <span className={styles.filterCount}>
                    {activeSponsors.length}
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={sponsorFilter === 'past'}
                  className={clsx(
                    styles.filterTab,
                    sponsorFilter === 'past' && styles.filterTabActive,
                  )}
                  onClick={() => setSponsorFilter('past')}>
                  <Translate id="sponsor.wall.filter.past">Past</Translate>
                  <span className={styles.filterCount}>
                    {pastSponsors.length}
                  </span>
                </button>
              </div>
            </div>
            <p className={styles.sectionLead}>
              <Translate
                id="sponsor.wall.lead"
                description="Sponsors acknowledgment section subtitle">
                Thank you to everyone who helps keep Nukkit-MOT thriving.
                Sponsorships from the past 30 days appear as active sponsors,
                and earlier supporters remain listed here in appreciation.
              </Translate>
            </p>

            {SPONSORS.length === 0 ? (
              <div className={styles.emptyWall}>
                <span className={styles.emptyIcon}>
                  <HeartIcon size={24} />
                </span>
                <Heading as="h3" className={styles.emptyTitle}>
                  {sponsorFilter === 'past' ? (
                    <Translate
                      id="sponsor.wall.emptyPastTitle"
                      description="Empty past sponsor list title">
                      No Past Sponsors Yet
                    </Translate>
                  ) : (
                    <Translate
                      id="sponsor.wall.emptyTitle"
                      description="Empty sponsor list title">
                      Be Among Our First Listed Sponsors
                    </Translate>
                  )}
                </Heading>
                <p className={styles.emptyDesc}>
                  {sponsorFilter === 'past' ? (
                    <Translate
                      id="sponsor.wall.emptyPastDesc"
                      description="Empty past sponsor list description">
                      Sponsorships older than 30 days are preserved here as a
                      lasting thank-you to everyone who helped Nukkit-MOT grow.
                    </Translate>
                  ) : (
                    <Translate
                      id="sponsor.wall.emptyDesc"
                      description="Empty sponsor list description">
                      This acknowledgment wall will be updated as sponsorships
                      are confirmed. Thank you to every developer, server owner
                      and community member who supports Nukkit-MOT along the
                      way.
                    </Translate>
                  )}
                </p>
              </div>
            ) : (
              <div className={styles.sponsorGroups}>
                {showActiveGroup && (
                  <div className={styles.statusGroup}>
                    <div className={styles.statusGroupHeader}>
                      <Heading as="h3" className={styles.statusGroupTitle}>
                        <span
                          className={styles.statusDotActive}
                          aria-hidden="true"
                        />
                        <Translate id="sponsor.wall.activeGroupTitle">
                          Active Sponsors
                        </Translate>
                        <span className={styles.sectionCount}>
                          {activeSponsors.length}
                        </span>
                      </Heading>
                      <span className={styles.statusGroupHint}>
                        <Translate id="sponsor.wall.activeGroupHint">
                          Last 30 days
                        </Translate>
                      </span>
                    </div>
                    {activeSponsors.length > 0 ? (
                      <SponsorTierList
                        sponsors={activeSponsors}
                        locale={locale}
                      />
                    ) : (
                      <div className={styles.emptyGroup}>
                        <p className={styles.emptyGroupTitle}>
                          <Translate id="sponsor.wall.emptyActiveTitle">
                            No Active Sponsors in the Last 30 Days
                          </Translate>
                        </p>
                        <p className={styles.emptyGroupDesc}>
                          <Translate id="sponsor.wall.emptyActiveDesc">
                            Sponsorships received within the past 30 days are
                            featured here. Thank you to everyone who has
                            supported Nukkit-MOT.
                          </Translate>
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {showPastGroup && (
                  <div className={styles.statusGroup}>
                    <div className={styles.statusGroupHeader}>
                      <Heading as="h3" className={styles.statusGroupTitle}>
                        <span
                          className={styles.statusDotPast}
                          aria-hidden="true"
                        />
                        <Translate id="sponsor.wall.pastGroupTitle">
                          Past Sponsors
                        </Translate>
                        <span className={styles.sectionCount}>
                          {pastSponsors.length}
                        </span>
                      </Heading>
                      <span className={styles.statusGroupHint}>
                        <Translate id="sponsor.wall.pastGroupHint">
                          Earlier support
                        </Translate>
                      </span>
                    </div>
                    {pastSponsors.length > 0 ? (
                      <SponsorTierList
                        sponsors={pastSponsors}
                        locale={locale}
                        muted
                      />
                    ) : (
                      <div className={styles.emptyGroup}>
                        <p className={styles.emptyGroupTitle}>
                          <Translate id="sponsor.wall.emptyPastTitle">
                            No Past Sponsors Yet
                          </Translate>
                        </p>
                        <p className={styles.emptyGroupDesc}>
                          <Translate id="sponsor.wall.emptyPastDesc">
                            Sponsorships older than 30 days are preserved here
                            as a lasting thank-you to everyone who helped
                            Nukkit-MOT grow.
                          </Translate>
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      {activeQr && (
        <div
          className={styles.qrModalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={activeQr.title}
          onClick={() => setActiveQr(null)}>
          <div className={styles.qrModal} onClick={(e) => e.stopPropagation()}>
            <Heading as="h3" className={styles.qrModalTitle}>
              {activeQr.title}
            </Heading>
            <span className={styles.qrFrame}>
              <img
                className={styles.qrModalImage}
                src={activeQr.imageUrl}
                alt={activeQr.title}
              />
            </span>
            <button
              type="button"
              className="button button--secondary button--sm"
              onClick={() => setActiveQr(null)}>
              <Translate id="sponsor.qrModal.close">Close</Translate>
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
