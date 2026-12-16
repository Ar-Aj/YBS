"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { getBrokerTeaser } from './BrokerTeaserPreload';
import styles from './BrokerTeaser.module.css';

const time = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`;
type NativeFullscreenVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitSupportsFullscreen?: boolean;
  webkitDisplayingFullscreen?: boolean;
};
function Icon({ name }: { name: 'play' | 'pause' | 'sound' | 'muted' | 'expand' }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{name === 'play' ? <path d="m8 5 11 7-11 7Z" fill="currentColor" /> : name === 'pause' ? <path d="M8 5v14M16 5v14" strokeWidth="4" /> : name === 'expand' ? <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" /> : <><path d="M11 4 6 8H3v8h3l5 4Z" />{name === 'sound' ? <path d="M15 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14" /> : <path d="m16 9 6 6m0-6-6 6" />}</>}</svg>;
}
export function BrokerTeaser({ transcript }: { transcript: string[] }) {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const [status, setStatus] = useState('loading');
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [volume, setVolume] = useState(1);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffer, setBuffer] = useState(0);
  const [script, setScript] = useState(false);
  const [full, setFull] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const v = getBrokerTeaser(); video.current = v;
    host.current?.appendChild(v);
    const english = v.querySelector('track')!;
    english.track.mode = 'disabled';
    const syncCaptions = () => setCaptions(english.track.mode === 'showing');
    const captionError = () => {
      english.track.mode = 'disabled';
      setNotice('English captions could not load. You can read the script below.');
    };
    v.textTracks.addEventListener('change', syncCaptions);
    english.addEventListener('error', captionError);
    let active = true;
    const sync = () => {
      if (!active) return;
      setPlaying(!v.paused && !v.ended); setMuted(v.muted || v.volume === 0);
      setVolume(v.volume);
      setElapsed(v.currentTime); setDuration(Number.isFinite(v.duration) ? v.duration : 0);
      if (v.buffered.length && v.duration) setBuffer(v.buffered.end(v.buffered.length - 1) / v.duration * 100);
    };
    const ready = () => { sync(); setStatus('ready'); };
    const waiting = () => setStatus('loading');
    const failed = () => { sync(); setStatus('error'); };
    const events = { playing: ready, pause: ready, ended: ready, timeupdate: sync, loadedmetadata: sync, progress: sync, volumechange: sync, waiting, error: failed };
    for (const [event, fn] of Object.entries(events)) v.addEventListener(event, fn);
    const fullscreen = () => {
      const videoIsFullscreen = document.fullscreenElement === v;
      v.controls = videoIsFullscreen;
      setFull(videoIsFullscreen || document.fullscreenElement === player.current || !!(v as NativeFullscreenVideo).webkitDisplayingFullscreen);
    };
    const nativeEnter = () => setFull(true);
    const nativeExit = () => { setFull(false); sync(); };
    document.addEventListener('fullscreenchange', fullscreen);
    v.addEventListener('webkitbeginfullscreen', nativeEnter);
    v.addEventListener('webkitendfullscreen', nativeExit);
    sync();
    async function start() {
      v.muted = false;
      try { await v.play(); } catch (error) {
        if (!active || (error instanceof DOMException && error.name === 'AbortError')) return;
        if (v.error) { failed(); return; }
        v.muted = true;
        try { await v.play(); } catch { if (active) setStatus(v.error ? 'error' : 'blocked'); }
      }
      if (active) sync();
    }
    void start();
    return () => {
      active = false;
      v.textTracks.removeEventListener('change', syncCaptions);
      english.removeEventListener('error', captionError);
      for (const [event, fn] of Object.entries(events)) v.removeEventListener(event, fn);
      document.removeEventListener('fullscreenchange', fullscreen);
      v.removeEventListener('webkitbeginfullscreen', nativeEnter);
      v.removeEventListener('webkitendfullscreen', nativeExit);
      v.controls = false; v.pause(); v.remove();
    };
  }, []);
  useEffect(() => {
    if (status !== 'loading') return;
    const timeout = window.setTimeout(() => setStatus('slow'), 18000);
    return () => clearTimeout(timeout);
  }, [status]);
  async function play() {
    const v = video.current; if (!v) return;
    if (v.error) v.load();
    setStatus('loading');
    try { await v.play(); } catch { setStatus(v.error ? 'error' : 'blocked'); }
  }
  function togglePlayback() {
    const v = video.current;
    if (!v) return;
    if (!v.paused && !v.ended) v.pause();
    else void play();
  }
  function clickScreen(event: MouseEvent<HTMLDivElement>) {
    // Let the overlay buttons perform their own actions without toggling twice.
    if ((event.target as HTMLElement).closest('button, input, a')) return;
    player.current?.focus({ preventScroll: true });
    togglePlayback();
  }
  function playerKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.code !== 'Space' && event.key !== ' ') return;
    // Preserve native button activation and slider/editable-field keyboard behavior.
    if ((event.target as HTMLElement).closest('button, input, textarea, select, a, [contenteditable="true"]')) return;
    event.preventDefault();
    if (!event.repeat) togglePlayback();
  }
  function sound() {
    const v = video.current; if (!v) return;
    v.muted = !(v.muted || v.volume === 0); if (!v.muted && !v.volume) v.volume = 1;
    if (v.paused) void play();
  }
  function toggleCaptions() {
    const english = video.current?.querySelector('track');
    if (!english) return;
    setNotice('');
    if (english.readyState === HTMLTrackElement.ERROR) english.src = english.src;
    english.track.mode = english.track.mode === 'showing' ? 'disabled' : 'showing';
  }
  async function fullscreen() {
    const v = video.current as NativeFullscreenVideo | null;
    setNotice('');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (v?.webkitDisplayingFullscreen && v.webkitExitFullscreen) v.webkitExitFullscreen();
      // iPhone's native video player handles rotation and safe areas itself.
      else if (v?.webkitEnterFullscreen && v.webkitSupportsFullscreen !== false && window.matchMedia('(pointer: coarse)').matches) v.webkitEnterFullscreen();
      else if (v?.requestFullscreen && window.matchMedia('(pointer: coarse)').matches) {
        // Native controls overlay the film so a separate toolbar does not shrink it in landscape.
        try { await v.requestFullscreen(); }
        catch { if (player.current?.requestFullscreen) await player.current.requestFullscreen(); else throw new Error(); }
      }
      else if (player.current?.requestFullscreen) await player.current.requestFullscreen();
      else if (v?.webkitEnterFullscreen && v.webkitSupportsFullscreen !== false) v.webkitEnterFullscreen();
      else setNotice('Fullscreen is unavailable in this browser.');
    } catch { setNotice('Fullscreen is unavailable in this browser.'); }
  }
  return <div className={styles.wrapper}>
    <div className={styles.player} ref={player} tabIndex={0} role="group" aria-label="YBS video player. Press Space to play or pause." onKeyDown={playerKeyDown}>
      <div className={styles.screen} onClick={clickScreen}>
        <div className={styles.videoHost} ref={host} />
        {status === 'loading' && <div className={styles.loading} role="status"><div className={styles.orbit}><span>YBS</span></div><span>Preparing your film</span><div className={styles.loadTrack}><i style={{ width: `${buffer}%` }} /></div></div>}
        {['error', 'blocked', 'slow'].includes(status) && <div className={styles.fallback} role="status"><p>{status === 'error' ? 'The film could not be loaded.' : status === 'slow' ? 'Taking a little longer to load.' : 'Your film is ready to play.'}</p><button onClick={play}>{status === 'error' ? 'Try again' : 'Play film'}</button></div>}
        {status === 'ready' && !playing && <button className={styles.centerPlay} onClick={play} aria-label="Play film"><Icon name="play" /></button>}
        {status === 'ready' && muted && <button className={styles.soundPrompt} onClick={sound}><Icon name="sound" />Enable sound</button>}
      </div>
      <div className={styles.controls}>
        <div className={styles.seek}><div style={{ width: `${buffer}%` }} /><input aria-label="Seek video" type="range" min="0" max={duration || 1} step="0.1" value={Math.min(elapsed, duration || 1)} disabled={!duration} onChange={e => { if (video.current) { video.current.currentTime = +e.target.value; setElapsed(+e.target.value); } }} /></div>
        <div className={styles.toolbar}>
          <button aria-label={playing ? 'Pause film' : 'Play film'} onClick={togglePlayback}><Icon name={playing ? 'pause' : 'play'} /></button>
          <span className={styles.time}>{time(elapsed)} <span>/ {time(duration)}</span></span>
          <span className={styles.filmLabel}>YACHT BROKER SERVICES</span>
          <button aria-label={muted ? 'Enable sound' : 'Mute sound'} onClick={sound}><Icon name={muted ? 'muted' : 'sound'} /></button>
          <input className={styles.volume} type="range" aria-label="Volume" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={e => { const v = video.current; if (v) { v.volume = +e.target.value; v.muted = v.volume === 0; } }} />
          <button type="button" className={styles.captionButton} aria-label="English captions" aria-pressed={captions}
            title={captions ? 'Turn off captions' : 'Turn on captions'} onClick={toggleCaptions}>
            <span aria-hidden="true">CC</span>
          </button>
          <button aria-label={full ? 'Exit fullscreen' : 'Enter fullscreen'} onClick={fullscreen}><Icon name="expand" /></button>
        </div>
      </div>
    </div>
    {notice && <p role="status">{notice}</p>}
    <button className={styles.scriptToggle} aria-expanded={script} aria-controls="broker-script" onClick={() => { if (!script) video.current?.pause(); setScript(!script); }}><span>Prefer to read?</span> {script ? 'Close the script' : 'Read the script'} <span aria-hidden="true">{script ? '−' : '+'}</span></button>
    <section id="broker-script" className={styles.script} hidden={!script} aria-label="YBS explainer script">
      <header><h2>Broker teaser transcript</h2></header>
      <article>
        {transcript.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <a className={styles.contact} href="/contact">Request the detailed explainer video <span aria-hidden="true">↗</span></a>
      </article>
    </section>
  </div>;
}
