import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  Maximize,
  Minimize,
  Scan,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { resolveMediaUrl } from '../../utils/mediaUtils';
import { getOptimizedImage } from '../../utils/imageVariants';
import { formatDuration } from '../../utils/formatDuration';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import Button from '../common/Button';
import Container from '../common/Container';
import FloatingLightMotes from '../common/FloatingLightMotes';

function SoundEqualizer({ active }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-end gap-[2px] h-3 shrink-0"
    >
      <span
        className={`w-[2px] h-2 bg-current ${active ? 'eq-bar' : 'opacity-50'}`}
      />
      <span
        className={`w-[2px] h-3 bg-current ${active ? 'eq-bar eq-bar-delay-1' : 'opacity-50'}`}
      />
      <span
        className={`w-[2px] h-2.5 bg-current ${active ? 'eq-bar eq-bar-delay-2' : 'opacity-50'}`}
      />
    </span>
  );
}

export default function HeroVideo() {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const feedbackTimer = useRef(null);

  const [videoError, setVideoError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasInteractedAudio, setHasInteractedAudio] = useState(false);
  const [clickFeedback, setClickFeedback] = useState(null); // 'play' | 'pause' | null
  // Mobile-only framing mode: 'fill' makes the video tall & immersive; 'full' shows complete 1278x654 frame
  const [mobileFitMode, setMobileFitMode] = useState('fill');
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  // Respect Save-Data, slow 2G connections, and prefers-reduced-motion before auto-downloading hero video
  const [userOptedInVideo, setUserOptedInVideo] = useState(false);
  const [shouldAutoLoadVideo, setShouldAutoLoadVideo] = useState(() => {
    if (typeof window === 'undefined') return true;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn?.saveData);
    const slowNet = conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g';
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return !saveData && !slowNet && !reduceMotion;
  });
  const { scrollY } = useScrollPosition(40);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = (e) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!rm) return;
    const onChange = (e) => {
      if (e.matches) setShouldAutoLoadVideo(false);
    };
    rm.addEventListener?.('change', onChange);
    return () => rm.removeEventListener?.('change', onChange);
  }, []);

  const hasDedicatedMobileVideo = Boolean(siteConfig.heroVideoMobile);
  const activeVideoPath =
    isMobileViewport && hasDedicatedMobileVideo
      ? siteConfig.heroVideoMobile
      : siteConfig.heroVideo;

  const videoSrc = resolveMediaUrl(activeVideoPath);
  const posterOpt = getOptimizedImage(siteConfig.heroPoster);
  const posterSrc = posterOpt.src;
  const allowVideoElement = shouldAutoLoadVideo || userOptedInVideo;
  const showVideo = Boolean(videoSrc) && !videoError && allowVideoElement;
  const hideScrollCue = scrollY > 120;

  useEffect(() => {
    setVideoError(false);
    setVideoReady(false);
  }, [videoSrc]);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, []);

  // Initial autoplay (muted per browser autoplay policy so video always starts immediately)
  useEffect(() => {
    const el = videoRef.current;
    if (!showVideo || !el) return;

    el.muted = true;
    el.defaultMuted = true;
    el.volume = volume;
    el.playsInline = true;

    if (el.readyState >= 2) {
      setVideoReady(true);
      setDuration(el.duration || 0);
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showVideo, videoSrc]);

  useEffect(() => {
    const handleFsChange = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(Boolean(fsEl));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, []);

  const flashFeedback = useCallback((type) => {
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    setClickFeedback(type);
    feedbackTimer.current = setTimeout(() => setClickFeedback(null), 550);
  }, []);

  const handleReady = () => {
    const el = videoRef.current;
    if (!el) return;
    setVideoReady(true);
    if (el.duration && Number.isFinite(el.duration)) {
      setDuration(el.duration);
    }
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const togglePlay = useCallback(
    (showIcon = false) => {
      const el = videoRef.current;
      if (!el) return;
      if (el.paused) {
        el.play()
          .then(() => {
            setIsPlaying(true);
            if (showIcon) flashFeedback('play');
          })
          .catch(() => {});
      } else {
        el.pause();
        setIsPlaying(false);
        if (showIcon) flashFeedback('pause');
      }
    },
    [flashFeedback]
  );

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    setHasInteractedAudio(true);

    const nextMuted = !el.muted;
    el.muted = nextMuted;
    if (!nextMuted && el.volume === 0) {
      el.volume = 0.8;
      setVolume(0.8);
    }
    setIsMuted(nextMuted);

    if (!nextMuted && el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, []);

  const handleVolumeChange = useCallback((e) => {
    const nextVol = parseFloat(e.target.value);
    const el = videoRef.current;
    setHasInteractedAudio(true);
    setVolume(nextVol);
    if (el) {
      el.volume = nextVol;
      const shouldMute = nextVol <= 0;
      el.muted = shouldMute;
      setIsMuted(shouldMute);
    }
  }, []);

  const handleRestart = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  }, []);

  const handleSeek = useCallback(
    (e) => {
      const el = videoRef.current;
      if (!el || !duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const targetTime = ratio * duration;
      el.currentTime = targetTime;
      setCurrentTime(targetTime);
    },
    [duration]
  );

  const handleSeekKey = useCallback(
    (e) => {
      const el = videoRef.current;
      if (!el || !duration) return;
      if (e.key === 'ArrowRight') {
        el.currentTime = Math.min(duration, el.currentTime + 5);
      } else if (e.key === 'ArrowLeft') {
        el.currentTime = Math.max(0, el.currentTime - 5);
      }
    },
    [duration]
  );

  const toggleFullscreen = useCallback(async () => {
    const container = stageRef.current;
    const el = videoRef.current;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;

    try {
      if (!fsEl) {
        if (container?.requestFullscreen) {
          await container.requestFullscreen();
        } else if (el?.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el?.webkitEnterFullscreen) {
          el.webkitEnterFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    } catch {
      // Ignore fullscreen denial on restricted browsers
    }
  }, []);

  const handleStageKeyDown = useCallback(
    (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON') return;
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay(true);
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    },
    [togglePlay, toggleMute, toggleFullscreen]
  );

  const scrollToIntro = () => {
    const next = document.getElementById('studio-intro');
    if (next) next.scrollIntoView({ behavior: 'smooth' });
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const [headlineStart, headlineAccent] = siteConfig.tagline.includes(',')
    ? [
        siteConfig.tagline.slice(0, siteConfig.tagline.indexOf(',') + 1),
        siteConfig.tagline.slice(siteConfig.tagline.indexOf(',') + 1).trim(),
      ]
    : [siteConfig.tagline, ''];

  const disciplines = [
    { label: 'Weddings', to: '/portfolio/weddings' },
    { label: 'Pre-Wedding', to: '/portfolio/pre-wedding' },
    { label: 'Engagement', to: '/portfolio/engagement' },
    { label: 'Maternity', to: '/portfolio/maternity' },
    { label: 'Baby Shower', to: '/portfolio/baby-shower' },
    { label: 'Newborn', to: '/portfolio/newborn' },
    { label: 'Events', to: '/portfolio/events' },
  ];

  // Responsive object-fit: tall immersive fill on mobile (toggleable to full wide frame), always zero-crop on tablet/desktop & fullscreen
  const mediaFitClasses = isFullscreen
    ? 'object-contain object-center'
    : mobileFitMode === 'fill'
    ? 'object-cover object-[center_18%] sm:object-contain sm:object-center'
    : 'object-contain object-center';

  const stageHeightClasses = isFullscreen
    ? 'h-screen w-screen'
    : mobileFitMode === 'fill'
    ? 'h-[37svh] min-h-[275px] max-h-[360px] sm:h-auto sm:min-h-0 sm:max-h-[calc(100svh-250px)] sm:aspect-[16/9]'
    : 'aspect-[16/9] sm:max-h-[calc(100svh-250px)]';

  return (
    <section
      aria-label="Studio showcase hero"
      className="w-full pt-[64px] sm:pt-[76px] bg-[#F7F4EF] border-b border-[#292522]/10"
    >
      <div className="mx-auto w-full max-w-[1580px] px-3 sm:px-6 lg:px-10 xl:px-12 pt-4 sm:pt-4 lg:pt-5">
        {/* Screening Metadata Strip (clean breathing room below navbar & above video) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between px-0.5 sm:px-0 pb-2.5 sm:pb-3 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#766B63]"
        >
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                isPlaying ? 'bg-[#9A8170] animate-pulse' : 'bg-[#766B63]/50'
              }`}
            />
            <span>Featured Wedding Film</span>
          </span>

          {showVideo && (
            <div className="flex items-center gap-3 sm:gap-4 tabular-nums text-[#766B63]/85">
              {duration > 0 && <span>{formatDuration(duration)}</span>}
              <span aria-hidden="true" className="w-[1px] h-2.5 bg-[#292522]/15" />
              <span>Original Audio</span>
              <span aria-hidden="true" className="hidden sm:inline w-[1px] h-2.5 bg-[#292522]/15" />
              <span className="hidden sm:inline">HD</span>
            </div>
          )}
        </motion.div>

        {/* 1. Gallery-Framed Cinema Stage (tall immersive on mobile, exact zero-crop 1278×654 on tablet/desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="border border-[#292522]/12 bg-[#1D1B19] shadow-[0_20px_48px_-26px_rgba(41,37,34,0.36)] sm:shadow-[0_28px_65px_-30px_rgba(41,37,34,0.38)]"
        >
          <div
            ref={stageRef}
            tabIndex={0}
            onKeyDown={handleStageKeyDown}
            aria-label="Featured wedding film player. Press Space to play or pause, M to mute, F for fullscreen."
            className={`relative w-full overflow-hidden bg-[#1D1B19] flex items-center justify-center mx-auto transition-[height] duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8170] ${stageHeightClasses}`}
          >
            {/* Matched Graded Video Poster (zero flash before playback starts) */}
            <img
              src={posterSrc}
              width={posterOpt.width}
              height={posterOpt.height}
              alt="Wedding film preview frame by Saurabh Ingle Photography"
              fetchPriority="high"
              decoding="sync"
              className={`absolute inset-0 w-full h-full ${mediaFitClasses} transition-opacity duration-500 ${
                showVideo && videoReady ? 'opacity-0' : 'opacity-100'
              }`}
            />

            {/* Manual Play button shown only when Save-Data / 2G / Reduced-Motion defers auto-download */}
            {Boolean(videoSrc) && !videoError && !allowVideoElement && (
              <button
                type="button"
                onClick={() => setUserOptedInVideo(true)}
                aria-label="Play featured wedding film"
                className="relative z-20 inline-flex items-center gap-2.5 px-5 py-3 bg-[#1D1B19]/75 hover:bg-[#9A8170] text-[#FFFFFF] border border-[#FFFFFF]/30 backdrop-blur-sm text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" strokeWidth={1.5} />
                <span>Play Film</span>
              </button>
            )}

            {/* Stabilized, Color-Graded Widescreen Video — ZERO overlays, ZERO tint */}
            {showVideo && (
              <video
                key={videoSrc}
                ref={videoRef}
                src={videoSrc}
                autoPlay
                muted
                loop
                playsInline
                poster={posterSrc}
                preload="auto"
                onLoadedMetadata={(e) => {
                  const d = e.currentTarget.duration;
                  if (d && Number.isFinite(d)) setDuration(d);
                }}
                onLoadedData={handleReady}
                onCanPlay={handleReady}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onPlaying={() => {
                  setVideoReady(true);
                  setIsPlaying(true);
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onVolumeChange={(e) => {
                  setIsMuted(e.currentTarget.muted || e.currentTarget.volume === 0);
                  setVolume(e.currentTarget.volume);
                }}
                onError={() => {
                  if (import.meta.env.DEV) {
                    console.warn('[HeroVideo] Unable to decode video:', videoSrc);
                  }
                  setVideoError(true);
                }}
                onClick={() => togglePlay(true)}
                onDoubleClick={toggleFullscreen}
                className={`w-full h-full ${mediaFitClasses} transition-opacity duration-500 cursor-pointer ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {/* Brief Center Tactile Play/Pause Feedback Flash */}
            <AnimatePresence>
              {clickFeedback && (
                <motion.div
                  key={clickFeedback}
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.15 }}
                  transition={{ duration: 0.28 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
                >
                  <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#1D1B19]/65 backdrop-blur-sm border border-[#FFFFFF]/25 flex items-center justify-center text-[#FFFFFF]">
                    {clickFeedback === 'play' ? (
                      <Play className="w-6 h-6 ml-0.5 fill-current" strokeWidth={1.4} />
                    ) : (
                      <Pause className="w-6 h-6 fill-current" strokeWidth={1.4} />
                    )}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Desktop & Tablet Minimal Glass Control Bar */}
            {showVideo && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                role="group"
                aria-label="Hero video controls"
                className={`${
                  isFullscreen ? 'flex' : 'hidden sm:flex'
                } absolute bottom-5 right-5 lg:right-7 z-20 items-center gap-1.5 bg-[#1D1B19]/75 hover:bg-[#1D1B19]/90 backdrop-blur-md border border-[#FFFFFF]/18 px-3 py-2 text-[#F7F4EF] opacity-85 hover:opacity-100 transition-all duration-300 shadow-[0_8px_28px_-10px_rgba(0,0,0,0.55)]`}
              >
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video sound' : 'Mute video sound'}
                  title={isMuted ? 'Turn sound on' : 'Mute sound'}
                  className={`inline-flex items-center gap-2 px-2 py-1 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                    isMuted && !hasInteractedAudio
                      ? 'text-[#E8DED2] hover:text-[#FFFFFF]'
                      : 'text-[#FFFFFF] hover:text-[#E8DED2]'
                  }`}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                  ) : (
                    <Volume2 className="w-4 h-4 shrink-0 text-[#E8DED2]" strokeWidth={1.6} />
                  )}
                  <SoundEqualizer active={!isMuted && isPlaying} />
                  {isMuted && !hasInteractedAudio && (
                    <span className="whitespace-nowrap">Sound On</span>
                  )}
                </button>

                <div className="flex items-center pr-2 border-r border-[#FFFFFF]/15">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    aria-label="Video volume"
                    className="cinema-volume-slider w-16"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => togglePlay(false)}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  title={isPlaying ? 'Pause' : 'Play'}
                  className="p-1.5 text-[#FFFFFF]/90 hover:text-[#E8DED2] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" strokeWidth={1.6} />
                  ) : (
                    <Play className="w-4 h-4" strokeWidth={1.6} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Restart video"
                  title="Restart"
                  className="p-1.5 text-[#FFFFFF]/90 hover:text-[#E8DED2] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>

                {duration > 0 && (
                  <span className="hidden md:inline text-[10px] tracking-[0.15em] text-[#E8DED2]/85 tabular-nums px-2 border-l border-[#FFFFFF]/15">
                    {formatDuration(currentTime)} / {formatDuration(duration)}
                  </span>
                )}

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  className="p-1.5 text-[#FFFFFF]/90 hover:text-[#E8DED2] transition-colors cursor-pointer border-l border-[#FFFFFF]/15 pl-2.5"
                >
                  {isFullscreen ? (
                    <Minimize className="w-4 h-4" strokeWidth={1.6} />
                  ) : (
                    <Maximize className="w-4 h-4" strokeWidth={1.6} />
                  )}
                </button>
              </motion.div>
            )}

            {/* Desktop Seekable Progress Hairline */}
            {showVideo && duration > 0 && (
              <div
                role="slider"
                tabIndex={0}
                aria-label="Seek hero video"
                aria-valuemin={0}
                aria-valuemax={Math.floor(duration)}
                aria-valuenow={Math.floor(currentTime)}
                onClick={handleSeek}
                onKeyDown={handleSeekKey}
                className={`${
                  isFullscreen ? 'flex' : 'hidden sm:flex'
                } absolute bottom-0 left-0 right-0 h-3 z-20 cursor-pointer group items-end`}
              >
                <div className="w-full h-[2.5px] group-hover:h-[5px] bg-[#FFFFFF]/20 transition-all duration-200">
                  <div
                    className="h-full bg-[#9A8170] transition-[width] duration-100 linear"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* 2. Mobile Dedicated Docked Cinema Transport Bar (zero overlap over video!) */}
        {showVideo && !isFullscreen && (
          <div className="sm:hidden border-x border-b border-[#292522]/12 bg-[#1D1B19] text-[#F7F4EF]">
            {duration > 0 && (
              <div
                role="slider"
                tabIndex={0}
                aria-label="Seek hero video"
                aria-valuemin={0}
                aria-valuemax={Math.floor(duration)}
                aria-valuenow={Math.floor(currentTime)}
                onClick={handleSeek}
                onKeyDown={handleSeekKey}
                className="w-full h-2 flex items-center cursor-pointer"
              >
                <div className="w-full h-[2.5px] bg-[#FFFFFF]/20">
                  <div
                    className="h-full bg-[#9A8170] transition-[width] duration-100 linear"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between px-3 py-1 gap-1">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => togglePlay(false)}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#FFFFFF] active:text-[#E8DED2]"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" strokeWidth={1.6} />
                  ) : (
                    <Play className="w-4 h-4" strokeWidth={1.6} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Restart video"
                  className="min-w-[36px] min-h-[40px] flex items-center justify-center text-[#E8DED2]/85 active:text-[#FFFFFF]"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
                {duration > 0 && (
                  <span className="text-[10px] tracking-[0.12em] text-[#E8DED2]/85 tabular-nums pl-0.5">
                    {formatDuration(currentTime)}/{formatDuration(duration)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                {!hasDedicatedMobileVideo && (
                  <button
                    type="button"
                    onClick={() =>
                      setMobileFitMode((mode) => (mode === 'fill' ? 'full' : 'fill'))
                    }
                    aria-label={
                      mobileFitMode === 'fill'
                        ? 'Switch to full uncropped width'
                        : 'Switch to taller fill view'
                    }
                    className="min-h-[36px] inline-flex items-center gap-1 px-2 border border-[#FFFFFF]/18 text-[9.5px] uppercase tracking-[0.16em] text-[#E8DED2]"
                  >
                    <Scan className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{mobileFitMode === 'fill' ? 'Full' : 'Fill'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video sound' : 'Mute video sound'}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 border border-[#9A8170]/70 bg-[#9A8170]/15 text-[9.5px] uppercase tracking-[0.16em] text-[#FFFFFF]"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Sound</span>
                    </>
                  ) : (
                    <>
                      <SoundEqualizer active={isPlaying} />
                      <span>On</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label="Enter fullscreen"
                  className="min-w-[38px] min-h-[40px] flex items-center justify-center text-[#FFFFFF] active:text-[#E8DED2]"
                >
                  <Maximize className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Architectural Warm-Parchment Editorial Signature Spread (Below Video) */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#F7F4EF] via-[#F3EDE4] to-[#EDE5D9]/80 pt-6 pb-8 sm:pt-11 sm:pb-9 lg:pt-12 lg:pb-10">
        {/* Crisp fine-art micro-dot paper texture + soft daylight lift */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.6) 0%, transparent 68%), radial-gradient(rgba(154,129,112,0.28) 0.75px, transparent 0.75px)',
            backgroundSize: '100% 100%, 16px 16px',
          }}
        />
        {/* Delicate slowly drifting warm-bronze ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full bg-[#9A8170]/[0.09] blur-2xl sm:w-80 sm:h-80 ambient-drift"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-[#E8DED2]/75 blur-2xl sm:w-80 sm:h-80 ambient-drift-reverse"
        />

        {/* Subtle editorial serif monogram watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -right-4 -bottom-10 font-serif font-light italic text-[clamp(9rem,16vw,15rem)] leading-none text-[#9A8170]/[0.06] tracking-[-0.04em]"
        >
          {siteConfig.shortMark}
        </span>

        {/* Luminous drifting warm-bronze light motes floating gracefully across the spread */}
        <FloatingLightMotes variant="light" className="z-20" />

        <Container wide className="relative z-10 !px-3 sm:!px-6 lg:!px-10 xl:!px-12">
          {/* Framed architectural editorial plate with animated viewfinder corner marks */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[#FFFFFF]/42 border border-[#292522]/10 px-5 py-5 sm:p-9 lg:p-11 backdrop-blur-[2px]"
          >
            {/* Animated Viewfinder Corner Registration Ticks */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: 8, y: 8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -top-[1px] -left-[1px] w-3.5 h-3.5 sm:w-4 sm:h-4 border-t-2 border-l-2 border-[#9A8170]"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: -8, y: 8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -top-[1px] -right-[1px] w-3.5 h-3.5 sm:w-4 sm:h-4 border-t-2 border-r-2 border-[#9A8170]"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: 8, y: -8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.21, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-3.5 h-3.5 sm:w-4 sm:h-4 border-b-2 border-l-2 border-[#9A8170]"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: -8, y: -8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-3.5 h-3.5 sm:w-4 sm:h-4 border-b-2 border-r-2 border-[#9A8170]"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-7 md:gap-0 items-center">
              {/* Left: Eyebrow (cleanly grouped, zero orphan word), Headline & Single-Row Swipe Discipline Tags */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="md:col-span-7 md:pr-8 lg:pr-10 space-y-3 sm:space-y-4"
              >
                <div className="space-y-1 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="w-5 sm:w-9 h-[1px] bg-[#9A8170] shrink-0" />
                    <h1 className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.26em] sm:tracking-[0.34em] text-[#9A8170] font-medium">
                      Saurabh Ingle Photography
                    </h1>
                  </div>
                  {siteConfig.location && (
                    <p className="pl-7.5 sm:pl-0 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#766B63]">
                      <span className="hidden sm:inline mr-2 text-[#9A8170]">&middot;</span>
                      {siteConfig.location}
                    </p>
                  )}
                  {siteConfig.bookingStatus && (
                    <span className="inline-block px-2 py-0.5 bg-[#E8DED2]/70 border border-[#9A8170]/35 text-[9px] uppercase tracking-[0.2em] text-[#292522]">
                      {siteConfig.bookingStatus}
                    </span>
                  )}
                </div>

                <p className="font-serif font-light text-[#292522] text-[2.1rem] sm:text-[clamp(2.65rem,4.5vw,4.3rem)] leading-[1.03] tracking-[-0.02em]">
                  {headlineStart}
                  {headlineAccent && (
                    <>
                      {' '}
                      <em className="font-serif italic font-normal text-[#9A8170]">
                        {headlineAccent}
                      </em>
                    </>
                  )}
                </p>

                <div className="pt-0.5 sm:pt-1 flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 sm:mx-0 sm:px-0">
                  {disciplines.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="shrink-0 whitespace-nowrap px-2.5 py-1 bg-[#F7F4EF]/85 border border-[#292522]/14 text-[9px] sm:text-[9.5px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#766B63] hover:border-[#9A8170] hover:bg-[#9A8170] hover:text-[#FFFFFF] transition-all duration-300"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Right: Compact Copy + Side-by-Side Above-the-Fold Mobile CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="md:col-span-5 md:border-l md:border-[#292522]/12 md:pl-8 lg:pl-10 space-y-4 sm:space-y-5"
              >
                <p className="text-[13px] sm:text-[15px] leading-[1.68] sm:leading-[1.82] text-[#766B63] font-light max-w-lg">
                  {siteConfig.description}
                </p>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <Button
                    to="/portfolio"
                    variant="primary"
                    size="sm"
                    className="group w-full sm:w-auto min-h-[44px] sm:min-h-[46px] px-3 sm:px-7 text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.22em]"
                  >
                    <span className="sm:hidden">Explore Work</span>
                    <span className="hidden sm:inline">Explore Our Work</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </Button>
                  <Button
                    to="/films"
                    variant="secondary"
                    size="sm"
                    className="group w-full sm:w-auto min-h-[44px] sm:min-h-[46px] px-3 sm:px-7 text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.22em]"
                  >
                    <Play
                      className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.6}
                    />
                    <span className="sm:hidden">Films</span>
                    <span className="hidden sm:inline">Watch Films</span>
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Ornamental Hairline Divider with Center Diamond + Scroll-Fade Cue */}
          <div className="flex items-center justify-between gap-4 mt-5 sm:mt-7 pt-0.5 text-[9px] sm:text-[9.5px] uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#766B63]/85">
            <span className="truncate">
              Stills &middot; Cinema &middot; Heirloom Albums
            </span>
            <span
              aria-hidden="true"
              className="hidden md:flex items-center gap-2.5 shrink-0"
            >
              <span className="w-12 h-[1px] bg-[#9A8170]/45" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#9A8170]" />
              <span className="w-12 h-[1px] bg-[#9A8170]/45" />
            </span>
            <button
              type="button"
              onClick={scrollToIntro}
              aria-hidden={hideScrollCue}
              className={`shrink-0 inline-flex items-center gap-1.5 hover:text-[#292522] transition-all duration-500 cursor-pointer ${
                hideScrollCue ? 'opacity-0 pointer-events-none translate-y-1' : 'opacity-100'
              }`}
            >
              <span>Scroll</span>
              <span className="hidden sm:inline">to Explore</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#9A8170] animate-bounce" strokeWidth={1.6} />
            </button>
          </div>
        </Container>
      </div>
    </section>
  );
}
