import * as React from 'react';
import { Maximize01, Minimize01, VolumeMax, VolumeX } from '@untitledui/icons';
import { cx } from '../utils';

export interface VideoPlayerProps extends Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'controls'> {
  src: string;
  /** Image shown before playback. */
  poster?: string;
  /** Accessible name of the video, e.g. its title. */
  title: string;
  /** sm · md · lg control sizes. Default md. */
  size?: 'sm' | 'md' | 'lg';
  /** Captions file (WebVTT). */
  captions?: { src: string; srclang: string; label: string };
  className?: string;
}

const PlayGlyph = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={p.className}><path fill="currentColor" d="M7 4.8v14.4a1 1 0 0 0 1.53.85l11.5-7.2a1 1 0 0 0 0-1.7L8.53 3.95A1 1 0 0 0 7 4.8Z" /></svg>
);
const PauseGlyph = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={p.className}><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" /><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" /></svg>
);

function time(s: number) {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

/** 16:9 video with Tourba controls: play/pause, seek, time, volume, full screen (Figma "Video player 16:9"). */
export function VideoPlayer({ src, poster, title, size = 'md', captions, className, ...rest }: VideoPlayerProps) {
  const box = React.useRef<HTMLDivElement>(null);
  const video = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const [muted, setMuted] = React.useState(false);
  const [t, setT] = React.useState(0);
  const [dur, setDur] = React.useState(0);
  const [full, setFull] = React.useState(false);

  React.useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === box.current);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggle = () => { const v = video.current; if (!v) return; if (v.paused) void v.play(); else v.pause(); };
  const icon = size === 'sm' ? 'size-4' : size === 'lg' ? 'size-6' : 'size-5';
  const btn = cx('inline-flex items-center justify-center rounded-md text-white transition-colors hover:bg-white/15 focus-visible:focus-ring', size === 'sm' ? 'size-8' : size === 'lg' ? 'size-11' : 'size-9');

  return (
    <div
      ref={box} role="group" aria-label={title}
      className={cx('group relative aspect-video w-full overflow-hidden rounded-xl bg-black', className)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
      }}
      tabIndex={0}
    >
      <video
        ref={video} src={src} poster={poster} playsInline muted={muted} onClick={toggle}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        className="size-full object-cover" {...rest}
      >
        {captions && <track kind="captions" src={captions.src} srcLang={captions.srclang} label={captions.label} default />}
      </video>

      {!playing && (
        <button
          type="button" onClick={toggle} aria-label="Play"
          className={cx(
            'absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/30 text-white backdrop-blur-md transition-colors hover:bg-white/40 focus-visible:focus-ring',
            size === 'sm' ? 'size-12' : size === 'lg' ? 'size-20' : 'size-16',
          )}
        >
          <PlayGlyph className={size === 'sm' ? 'size-5' : size === 'lg' ? 'size-8' : 'size-6'} />
        </button>
      )}

      <div
        className={cx(
          'absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-150',
          size === 'sm' ? 'px-2 pb-2 pt-8' : 'px-4 pb-3 pt-12',
          playing ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100' : 'opacity-100',
        )}
      >
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className={btn}>
          {playing ? <PauseGlyph className={icon} /> : <PlayGlyph className={icon} />}
        </button>
        <span className={cx('shrink-0 font-semibold text-white tabular-nums', size === 'sm' ? 'text-xs' : 'text-sm')}>
          {time(t)} / {time(dur)}
        </span>
        <input
          type="range" min={0} max={dur || 0} step={0.1} value={t} aria-label="Seek"
          aria-valuetext={`${time(t)} of ${time(dur)}`}
          onChange={(e) => { const v = video.current; if (v) v.currentTime = Number(e.target.value); }}
          className="mx-1 h-1.5 flex-1 cursor-pointer accent-white"
        />
        <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'} className={btn}>
          {muted ? <VolumeX aria-hidden="true" className={icon} /> : <VolumeMax aria-hidden="true" className={icon} />}
        </button>
        <button
          type="button" aria-label={full ? 'Exit full screen' : 'Full screen'} className={btn}
          onClick={() => (full ? document.exitFullscreen() : box.current?.requestFullscreen?.())}
        >
          {full ? <Minimize01 aria-hidden="true" className={icon} /> : <Maximize01 aria-hidden="true" className={icon} />}
        </button>
      </div>
    </div>
  );
}
