import {translate} from '@docusaurus/Translate';
import {useEffect, useRef, useState} from 'react';
import styles from './styles.module.css';

const poster = require('./mot-showcase.webp').default;
const landscape = require('./mot-showcase.mp4').default;
const portrait = require('./mot-portrait.mp4').default;

// Both edits have a keyframe at the start of each five-second scene.
const sceneSeconds = 5;
const scenes = [
  {
    name: translate({id: 'homepage.showcase.blocks', message: 'Vanilla blocks'}),
    caption: translate({
      id: 'homepage.showcase.blocks.caption',
      message: 'From copper and amethyst to 16 glazed terracotta colors, mix blocks freely.',
    }),
  },
  {
    name: translate({id: 'homepage.showcase.commands', message: 'Command blocks'}),
    caption: translate({
      id: 'homepage.showcase.commands.caption',
      message: 'Command blocks respond to redstone, chaining /clone to spell MOT.',
    }),
  },
  {
    name: translate({id: 'homepage.showcase.worlds', message: 'World imports'}),
    caption: translate({
      id: 'homepage.showcase.worlds.caption',
      message: 'Supports Java and Bedrock saves—continue your world on Nukkit-MOT.',
    }),
  },
  {
    name: translate({id: 'homepage.showcase.redstone', message: 'Redstone'}),
    caption: translate({
      id: 'homepage.showcase.redstone.caption',
      message: 'Levers, dust, and repeaters work in sync to light redstone lamp arrays.',
    }),
  },
  {
    name: translate({id: 'homepage.showcase.mobs', message: 'Mob AI'}),
    caption: translate({
      id: 'homepage.showcase.mobs.caption',
      message: 'Built-in natural behavior lets animals roam freely through the village.',
    }),
  },
];

function useShowcasePlayback() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const vertical = window.matchMedia('(orientation: portrait)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateSource = () => setSrc(vertical.matches ? portrait : landscape);
    const updateMotion = () => {
      const connection = (navigator as Navigator & {connection?: {saveData: boolean}}).connection;
      setEnabled(!motion.matches && !connection?.saveData);
    };
    updateSource();
    updateMotion();
    vertical.addEventListener('change', updateSource);
    motion.addEventListener('change', updateMotion);
    return () => {
      vertical.removeEventListener('change', updateSource);
      motion.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player || !enabled || !src || failed) {
      return;
    }

    let visible = false;
    const syncPlayback = () => {
      if (!visible || document.hidden) {
        player.pause();
        return;
      }
      player.play().catch((error) => {
        // Pausing or switching sources can cancel a pending play request.
        if (error.name !== 'AbortError') {
          setEnabled(false);
        }
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(player);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      player.pause();
    };
  }, [enabled, src, failed]);

  return {video, src, enabled, setEnabled, failed, setFailed};
}

function WorldFormats() {
  return (
    <div className={styles.formats}>
      <div>
        <span>Java Edition</span>
        <strong>Anvil</strong>
        <span>1.2.1 – 26.4</span>
      </div>
      <div>
        <span>Bedrock Edition</span>
        <strong>LevelDB</strong>
        <span>≤ 1.26.70</span>
      </div>
    </div>
  );
}

export default function HeroShowcase() {
  const {video, src, enabled, setEnabled, failed, setFailed} = useShowcasePlayback();
  const [active, setActive] = useState(0);
  const toggleLabel = enabled
    ? translate({id: 'homepage.showcase.pause', message: 'Pause background video'})
    : translate({id: 'homepage.showcase.play', message: 'Play background video'});

  if (failed) {
    return <img className={styles.backdrop} src={poster} alt="" />;
  }

  function selectScene(index: number) {
    const player = video.current;
    if (!player) {
      return;
    }
    if (player.readyState === 0) {
      player.preload = 'auto';
    }
    player.currentTime = index * sceneSeconds;
  }

  return (
    <>
      <video
        ref={video}
        className={styles.backdrop}
        src={src}
        poster={poster}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
        onError={() => setFailed(true)}
        onTimeUpdate={({currentTarget}) => {
          const index = Math.floor(currentTarget.currentTime / sceneSeconds);
          setActive(Math.min(index, scenes.length - 1));
        }}
      />
      {active === 2 && <WorldFormats />}
      {src && (
        <div className={styles.controls}>
          <div key={active} className={styles.caption}>
            <span aria-hidden="true">0{active + 1} / 0{scenes.length}</span>
            {scenes[active].caption}
          </div>
          <div className={styles.track}>
            {scenes.map(({name}, index) => (
              <button
                key={name}
                type="button"
                aria-current={index === active}
                aria-label={name}
                title={name}
                onClick={() => selectScene(index)}>
                <span>{name}</span>
              </button>
            ))}
            <button
              className={styles.toggle}
              type="button"
              aria-label={toggleLabel}
              title={toggleLabel}
              onClick={() => setEnabled(!enabled)}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="currentColor">
                <path d={enabled ? 'M4 2h3.5v14H4zM11 2h3.5v14H11z' : 'M4 2v14l12-7z'} />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
