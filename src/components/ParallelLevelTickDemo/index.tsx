import React, { useId, useState } from 'react';
import styles from './styles.module.css';

interface Props {
    labelOn?: string;
    labelOff?: string;
    modeSerial?: string;
    modeParallel?: string;
    descSerial?: string;
    descParallel?: string;
    labelWorldLoad?: string;
    labelMainThread?: string;
    labelMainSub?: string;
    labelLevelThread?: string;
    labelOnMain?: string;
    labelBudget?: string;
    labelIdle?: string;
    labelLegendMain?: string;
    labelStatMain?: string;
    labelStatOthers?: string;
    labelStatThreads?: string;
    caption?: string;
}

// Illustrative per-tick workloads (ms)
const MAIN_MS = 4;
const NETHER_MS = 18;
const END_MS = 14;
const BUDGET_MS = 50;
const SCALE_MAX_MS = 110;

// SVG track geometry
const TRACK_X = 172;
const TRACK_W = 320;
const ROW_H = 42;
const ROW_GAP = 8;
const FIRST_ROW_Y = 32;
const BAR_OFFSET_Y = 9;
const BAR_H = 24;

const msToPx = (ms: number) => (ms / SCALE_MAX_MS) * TRACK_W;
const msToTps = (ms: number) => (ms <= BUDGET_MS ? 20 : Math.round((1000 / ms) * 10) / 10);

const tpsTone = (tps: number) => (tps >= 17 ? styles.tpsOk : tps >= 12 ? styles.tpsWarn : styles.tpsBad);

const ParallelLevelTickDemo: React.FC<Props> = ({
    labelOn = 'on',
    labelOff = 'off',
    modeSerial = 'Sequential (main thread)',
    modeParallel = 'Parallel (per-world threads)',
    descSerial = 'All worlds tick one after another on the main thread — their tick times add up against the 50 ms budget.',
    descParallel = 'Each world runs on its own GameLoop thread concurrently — a heavy world no longer stalls the main thread or other worlds.',
    labelWorldLoad = 'Overworld load',
    labelMainThread = 'Main thread',
    labelMainSub = 'net / scheduler / cmd',
    labelLevelThread = 'Level Thread',
    labelOnMain = 'on main thread',
    labelBudget = '50 ms (20 TPS)',
    labelIdle = 'inactive',
    labelLegendMain = 'Main',
    labelStatMain = 'Main thread',
    labelStatOthers = 'nether / the_end',
    labelStatThreads = 'Tick threads',
    caption = 'Illustrative tick costs: main = 4 ms, nether = 18 ms, the_end = 14 ms (auto-tick-rate omitted). Toggle the switch or raise Overworld load past 50 ms to see how lag isolation behaves.',
}) => {
    // `parallel-level-tick` defaults to `off`
    const [enabled, setEnabled] = useState(false);
    const [worldMs, setWorldMs] = useState(28);
    const uid = useId();

    const serialTotalMs = MAIN_MS + worldMs + NETHER_MS + END_MS;
    const mainMs = enabled ? MAIN_MS : serialTotalMs;
    const mainTps = msToTps(mainMs);
    const worldTps = enabled ? msToTps(worldMs) : mainTps;
    const netherTps = enabled ? msToTps(NETHER_MS) : mainTps;
    const endTps = enabled ? msToTps(END_MS) : mainTps;

    const budgetX = TRACK_X + msToPx(BUDGET_MS);
    const hundredX = TRACK_X + msToPx(100);

    const rowY = (index: number) => FIRST_ROW_Y + index * (ROW_H + ROW_GAP);

    // Serial segments laid end-to-end on the main thread when disabled
    const serialSegments = [
        { key: 'main', label: '', ms: MAIN_MS, x: TRACK_X, cls: styles.segMain },
        { key: 'world', label: 'world', ms: worldMs, x: TRACK_X + msToPx(MAIN_MS), cls: styles.segWorld },
        {
            key: 'nether',
            label: 'nether',
            ms: NETHER_MS,
            x: TRACK_X + msToPx(MAIN_MS + worldMs),
            cls: styles.segNether,
        },
        {
            key: 'the_end',
            label: 'the_end',
            ms: END_MS,
            x: TRACK_X + msToPx(MAIN_MS + worldMs + NETHER_MS),
            cls: styles.segEnd,
        },
    ];

    const worldRows = [
        { key: 'world', name: 'world', ms: worldMs, tps: worldTps, cls: styles.segWorld, index: 1 },
        { key: 'nether', name: 'nether', ms: NETHER_MS, tps: netherTps, cls: styles.segNether, index: 2 },
        { key: 'the_end', name: 'the_end', ms: END_MS, tps: endTps, cls: styles.segEnd, index: 3 },
    ];

    const pulseDur = (ms: number) => `${Math.max(0.7, Math.min(2.6, ms / 35)).toFixed(2)}s`;

    const mainPulsePathId = `${uid}-pulse-main`;
    const mainPulseEnd = TRACK_X + Math.max(8, msToPx(mainMs));

    return (
        <div className={styles.demo}>
            <div className={styles.topRow}>
                <label className={styles.toggleRow}>
                    <span className={styles.switch}>
                        <input
                            type="checkbox"
                            checked={enabled}
                            onChange={e => setEnabled(e.target.checked)}
                        />
                        <span className={styles.slider} />
                    </span>
                    <code>parallel-level-tick</code>
                    <span className={enabled ? styles.stateOn : styles.stateOff}>
                        {enabled ? labelOn : labelOff}
                    </span>
                </label>

                <div className={styles.sliderRow}>
                    <code>
                        {labelWorldLoad} = {worldMs} ms
                    </code>
                    <input
                        type="range"
                        min={10}
                        max={70}
                        step={2}
                        value={worldMs}
                        onChange={e => setWorldMs(Number(e.target.value))}
                    />
                    <div className={styles.tickLabels}>
                        <span>10 ms</span>
                        <span>50 ms</span>
                        <span>70 ms</span>
                    </div>
                </div>
            </div>

            <p className={styles.modeLine}>
                <span className={`${styles.modeBadge} ${enabled ? styles.modeBadgeOn : ''}`}>
                    {enabled ? modeParallel : modeSerial}
                </span>
                <span className={styles.caption}>{enabled ? descParallel : descSerial}</span>
            </p>

            <svg className={styles.stage} viewBox="0 0 640 238" role="img">
                <defs>
                    <path
                        id={mainPulsePathId}
                        d={`M${TRACK_X + 3},${rowY(0) + BAR_OFFSET_Y + BAR_H - 3} L${mainPulseEnd - 3},${rowY(0) + BAR_OFFSET_Y + BAR_H - 3}`}
                    />
                    {worldRows.map(row => (
                        <path
                            key={`path-${row.key}`}
                            id={`${uid}-pulse-${row.key}`}
                            d={`M${TRACK_X + 3},${rowY(row.index) + BAR_OFFSET_Y + BAR_H - 3} L${TRACK_X + Math.max(8, msToPx(row.ms)) - 3},${rowY(row.index) + BAR_OFFSET_Y + BAR_H - 3}`}
                        />
                    ))}
                </defs>

                {/* Time axis header */}
                <text x={TRACK_X} y="18" textAnchor="start" className={styles.axisText}>
                    0 ms
                </text>
                <text x={budgetX} y="18" textAnchor="middle" className={styles.budgetText}>
                    {labelBudget}
                </text>
                <text x={hundredX} y="18" textAnchor="middle" className={styles.axisText}>
                    100 ms
                </text>

                {/* Grid lines & 50 ms budget marker (behind bar text so labels stay crisp) */}
                <line x1={TRACK_X} y1="26" x2={TRACK_X} y2="228" className={styles.gridLine} />
                <line x1={hundredX} y1="26" x2={hundredX} y2="228" className={styles.gridLine} />
                <line x1={budgetX} y1="26" x2={budgetX} y2="228" className={styles.budgetLine} />

                {/* Row 0: Main thread */}
                <g>
                    <rect
                        x="12"
                        y={rowY(0)}
                        width="148"
                        height={ROW_H}
                        rx="7"
                        className={`${styles.laneBox} ${styles.laneBoxMain}`}
                    />
                    <text x="86" y={rowY(0) + 18} textAnchor="middle" className={styles.laneTitle}>
                        {labelMainThread}
                    </text>
                    <text x="86" y={rowY(0) + 33} textAnchor="middle" className={styles.laneSub}>
                        {labelMainSub}
                    </text>

                    <rect
                        x={TRACK_X}
                        y={rowY(0) + BAR_OFFSET_Y}
                        width={TRACK_W}
                        height={BAR_H}
                        rx="5"
                        className={`${styles.trackBg} ${mainMs > BUDGET_MS ? styles.trackOverflow : ''}`}
                    />

                    {enabled ? (
                        <rect
                            x={TRACK_X}
                            y={rowY(0) + BAR_OFFSET_Y}
                            width={Math.max(4, msToPx(MAIN_MS))}
                            height={BAR_H}
                            rx="4"
                            className={styles.segMain}
                        />
                    ) : (
                        serialSegments.map((seg, i) => {
                            const w = Math.max(4, msToPx(seg.ms));
                            return (
                                <g key={seg.key}>
                                    <rect
                                        x={seg.x + (i > 0 ? 1 : 0)}
                                        y={rowY(0) + BAR_OFFSET_Y}
                                        width={Math.max(3, w - (i > 0 ? 1 : 0))}
                                        height={BAR_H}
                                        rx="3"
                                        className={seg.cls}
                                    />
                                    {seg.label && w >= 42 && (
                                        <text
                                            x={seg.x + w / 2}
                                            y={rowY(0) + BAR_OFFSET_Y + 15.5}
                                            textAnchor="middle"
                                            className={styles.segText}
                                        >
                                            {seg.label}
                                        </text>
                                    )}
                                </g>
                            );
                        })
                    )}

                    <circle r="2.6" className={styles.pulse}>
                        <animateMotion
                            key={`m-${enabled}-${worldMs}`}
                            dur={pulseDur(mainMs)}
                            repeatCount="indefinite"
                        >
                            <mpath href={`#${mainPulsePathId}`} />
                        </animateMotion>
                    </circle>

                    <text
                        x="506"
                        y={rowY(0) + 18}
                        className={`${styles.tpsValue} ${tpsTone(mainTps)}`}
                    >
                        {mainTps.toFixed(1)} TPS
                    </text>
                    <text x="506" y={rowY(0) + 33} className={styles.msValue}>
                        {mainMs} ms
                    </text>
                </g>

                {/* Rows 1–3: Per-world level threads */}
                {worldRows.map(row => {
                    const y = rowY(row.index);
                    const barW = Math.max(6, msToPx(row.ms));
                    const isOverBudget = enabled && row.ms > BUDGET_MS;
                    return (
                        <g key={row.key} className={enabled ? styles.rowActive : styles.rowDim}>
                            <rect
                                x="12"
                                y={y}
                                width="148"
                                height={ROW_H}
                                rx="7"
                                className={`${styles.laneBox} ${enabled ? styles.laneBoxParallel : styles.laneBoxOff}`}
                            />
                            <text
                                x="86"
                                y={y + 18}
                                textAnchor="middle"
                                className={`${styles.laneTitle} ${enabled ? '' : styles.textMuted}`}
                            >
                                {row.name}
                            </text>
                            <text x="86" y={y + 33} textAnchor="middle" className={styles.laneSub}>
                                {enabled ? labelLevelThread : labelOnMain}
                            </text>

                            <rect
                                x={TRACK_X}
                                y={y + BAR_OFFSET_Y}
                                width={TRACK_W}
                                height={BAR_H}
                                rx="5"
                                className={`${styles.trackBg} ${isOverBudget ? styles.trackOverflow : ''}`}
                            />

                            {enabled ? (
                                <>
                                    <rect
                                        x={TRACK_X}
                                        y={y + BAR_OFFSET_Y}
                                        width={barW}
                                        height={BAR_H}
                                        rx="4"
                                        className={row.cls}
                                    />
                                    {barW >= 42 && (
                                        <text
                                            x={TRACK_X + barW / 2}
                                            y={y + BAR_OFFSET_Y + 15.5}
                                            textAnchor="middle"
                                            className={styles.segText}
                                        >
                                            {row.ms} ms
                                        </text>
                                    )}
                                    <circle r="2.6" className={styles.pulse}>
                                        <animateMotion
                                            key={`w-${row.key}-${row.ms}`}
                                            dur={pulseDur(row.ms)}
                                            repeatCount="indefinite"
                                        >
                                            <mpath href={`#${uid}-pulse-${row.key}`} />
                                        </animateMotion>
                                    </circle>
                                </>
                            ) : (
                                <line
                                    x1={TRACK_X + 10}
                                    y1={y + BAR_OFFSET_Y + BAR_H / 2}
                                    x2={TRACK_X + TRACK_W - 10}
                                    y2={y + BAR_OFFSET_Y + BAR_H / 2}
                                    className={styles.idleDash}
                                />
                            )}

                            {enabled ? (
                                <>
                                    <text
                                        x="506"
                                        y={y + 18}
                                        className={`${styles.tpsValue} ${tpsTone(row.tps)}`}
                                    >
                                        {row.tps.toFixed(1)} TPS
                                    </text>
                                    <text x="506" y={y + 33} className={styles.msValue}>
                                        {row.ms} ms
                                    </text>
                                </>
                            ) : (
                                <text x="506" y={y + 25} className={styles.idleLabel}>
                                    {labelIdle}
                                </text>
                            )}
                        </g>
                    );
                })}

            </svg>

            <div className={styles.legend}>
                <span className={styles.legendItem}>
                    <span className={`${styles.swatch} ${styles.swatchMain}`} />
                    {labelLegendMain} ({MAIN_MS} ms)
                </span>
                <span className={styles.legendItem}>
                    <span className={`${styles.swatch} ${styles.swatchWorld}`} />
                    world ({worldMs} ms)
                </span>
                <span className={styles.legendItem}>
                    <span className={`${styles.swatch} ${styles.swatchNether}`} />
                    nether ({NETHER_MS} ms)
                </span>
                <span className={styles.legendItem}>
                    <span className={`${styles.swatch} ${styles.swatchEnd}`} />
                    the_end ({END_MS} ms)
                </span>
            </div>

            <div className={styles.stats}>
                <span>
                    {labelStatMain}:{' '}
                    <strong className={tpsTone(mainTps)}>
                        {mainTps.toFixed(1)} TPS ({mainMs} ms)
                    </strong>
                </span>
                <span>
                    {labelStatOthers}:{' '}
                    <strong className={tpsTone(netherTps)}>
                        {netherTps.toFixed(1)} TPS
                    </strong>
                </span>
                <span>
                    {labelStatThreads}: <strong>{enabled ? '1 + 3' : '1'}</strong>
                </span>
            </div>

            <p className={styles.caption}>{caption}</p>
        </div>
    );
};

export default ParallelLevelTickDemo;
