/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, Moon, Pause, Play, RotateCcw, Sun } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MoodCard } from './components/MoodCard';
import { SeatedActionIllustration } from './components/SeatedActionIllustration';
import {
  computeBreathState,
  MOOD_PRESETS,
  type BreathState,
  type MoodId,
  type MoodPreset,
} from './data/moods';

type SessionStatus = 'idle' | 'running' | 'paused' | 'completed';
type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'hitoiki-chair-theme';

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedMoodId, setSelectedMoodId] = useState<MoodId | null>(null);
  const [status, setStatus] = useState<SessionStatus>('idle');
  const [remainingSec, setRemainingSec] = useState<number>(0);
  const [breathState, setBreathState] = useState<BreathState | null>(null);

  const accumulatedElapsedMsRef = useRef<number>(0);
  const runStartTimestampRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  const activeMood: MoodPreset | null =
    MOOD_PRESETS.find((m) => m.id === selectedMoodId) ?? null;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const stopAnimationLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (status !== 'running' || !activeMood) {
      stopAnimationLoop();
      return;
    }

    const totalDurationMs = activeMood.durationSec * 1000;

    const tick = () => {
      const now = Date.now();
      const totalElapsedMs =
        accumulatedElapsedMsRef.current + (now - runStartTimestampRef.current);
      const remainingMs = Math.max(0, totalDurationMs - totalElapsedMs);
      const nextRemainingSec = Math.ceil(remainingMs / 1000);

      setRemainingSec((prev) =>
        prev !== nextRemainingSec ? nextRemainingSec : prev
      );
      setBreathState(
        computeBreathState(activeMood.breathPattern, totalElapsedMs)
      );

      if (remainingMs <= 0) {
        accumulatedElapsedMsRef.current = totalDurationMs;
        setRemainingSec(0);
        setStatus('completed');
        rafIdRef.current = null;
        return;
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
    return stopAnimationLoop;
  }, [status, activeMood, stopAnimationLoop]);

  const startMoodSession = useCallback((mood: MoodPreset) => {
    accumulatedElapsedMsRef.current = 0;
    runStartTimestampRef.current = Date.now();
    setSelectedMoodId(mood.id);
    setRemainingSec(mood.durationSec);
    setBreathState(computeBreathState(mood.breathPattern, 0));
    setStatus('running');
  }, []);

  const handlePauseResume = useCallback(() => {
    if (!activeMood) return;

    if (status === 'running') {
      accumulatedElapsedMsRef.current +=
        Date.now() - runStartTimestampRef.current;
      setStatus('paused');
    } else if (status === 'paused') {
      runStartTimestampRef.current = Date.now();
      setStatus('running');
    }
  }, [activeMood, status]);

  const handleRestart = useCallback(() => {
    if (!activeMood) return;
    startMoodSession(activeMood);
  }, [activeMood, startMoodSession]);

  const handleResetToIdle = useCallback(() => {
    stopAnimationLoop();
    accumulatedElapsedMsRef.current = 0;
    setSelectedMoodId(null);
    setRemainingSec(0);
    setBreathState(null);
    setStatus('idle');
  }, [stopAnimationLoop]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F0E8] dark:bg-[#161513] text-[#24211C] dark:text-[#E9E4D8]">
      {/* Simple Stationery Header */}
      <header className="w-full border-b border-[#DDD7CA] dark:border-[#2A2823]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="w-5 h-5 text-[#395B45] dark:text-[#8AB095]"
            >
              <path
                d="M7 5v9.5M7 8.5h7M6.5 14.5h10.5M7.5 14.5L6.5 20M16 14.5l1 5.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display text-lg sm:text-xl font-normal tracking-tight text-[#24211C] dark:text-[#EAE4D8] whitespace-nowrap shrink-0">
              ひといきチェア
            </span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'ライトモードへ切り替える'
                : 'ダークモードへ切り替える'
            }
            aria-pressed={theme === 'dark'}
            className="min-h-[44px] px-3 py-1.5 rounded-lg border border-[#D4CDC0] dark:border-[#34312B] bg-[#FAF8F3] dark:bg-[#1F1D1A] text-xs sm:text-sm font-normal text-[#464139] dark:text-[#CFC8BA] hover:border-[#9E9687] dark:hover:border-[#575248] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24211C] dark:focus-visible:ring-[#E9E4D8]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-[#D4B687]" aria-hidden="true" />
                <span>昼の画面へ</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#5A5349]" aria-hidden="true" />
                <span>夜の画面へ</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Single-Screen Workspace */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 py-6 sm:py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: 1-Tap Mood Tiles */}
          <section
            aria-labelledby="mood-heading"
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="mb-4 sm:mb-5">
              <h1
                id="mood-heading"
                className="font-display text-2xl sm:text-[26px] font-normal tracking-tight text-[#24211C] dark:text-[#EAE4D8] text-balance"
              >
                いま、どんな感じ？
              </h1>
              <p className="mt-1 text-sm font-light text-[#6B6459] dark:text-[#9D968A]">
                ひとつ押したら、座ったままタイマーが始まります
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
              {MOOD_PRESETS.map((mood) => (
                <MoodCard
                  key={mood.id}
                  mood={mood}
                  isSelected={selectedMoodId === mood.id}
                  onSelect={startMoodSession}
                />
              ))}
            </div>
          </section>

          {/* Right Column: Quiet Stationery Stage */}
          <section
            aria-label="アクションとタイマー"
            className="lg:col-span-7 flex"
          >
            <div className="w-full rounded-2xl bg-[#FAF8F3] dark:bg-[#1C1A17] border border-[#DDD7CA] dark:border-[#2C2A25] px-5 py-7 sm:px-9 sm:py-9 flex flex-col items-center justify-between min-h-[420px] sm:min-h-[460px]">
              {/* Stage Heading */}
              <div className="w-full text-center max-w-md">
                {status === 'idle' && (
                  <>
                    <p className="text-xs font-light text-[#756E63] dark:text-[#9A9386]">
                      椅子に座ったまま · 30〜90秒
                    </p>
                    <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-normal text-[#24211C] dark:text-[#EAE4D8] text-balance">
                      椅子に座ったままで大丈夫。
                    </h2>
                    <p className="mt-1 text-sm font-light text-[#6B6459] dark:text-[#9D968A]">
                      どれか1回タップすると、すぐ動きが始まります
                    </p>
                  </>
                )}

                {(status === 'running' || status === 'paused') && activeMood && (
                  <>
                    <div className="flex items-center justify-center gap-2 text-xs font-normal text-[#756E63] dark:text-[#9A9386]">
                      <span className={activeMood.textAccentClass}>
                        {activeMood.label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-timer font-light">{activeMood.durationSec}秒</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-normal text-[#24211C] dark:text-[#EAE4D8] text-balance">
                      {activeMood.actionTitle}
                    </h2>
                    <p className="mt-1 text-sm font-light text-[#6B6459] dark:text-[#9D968A]">
                      {activeMood.shortHint}
                    </p>
                  </>
                )}

                {status === 'completed' && activeMood && (
                  <>
                    <div
                      className={`inline-flex items-center gap-1.5 text-sm font-normal ${activeMood.textAccentClass}`}
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>おわり</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-normal text-[#24211C] dark:text-[#EAE4D8] text-balance">
                      {activeMood.completionMessage}
                    </h2>
                    <p className="mt-1 text-sm font-light text-[#6B6459] dark:text-[#9D968A]">
                      このままひと休みしても、別の気分を押してもOKです
                    </p>
                  </>
                )}
              </div>

              {/* Center Hand-Drawn Seated Pose + Breath Bar */}
              <div className="my-4 w-full flex justify-center">
                <SeatedActionIllustration
                  mood={activeMood}
                  status={status}
                  remainingSec={remainingSec}
                  breathState={breathState}
                />
              </div>

              {/* Action Controls */}
              <div className="w-full flex items-center justify-center gap-3 min-h-[46px]">
                {(status === 'running' || status === 'paused') && activeMood && (
                  <>
                    <button
                      type="button"
                      onClick={handlePauseResume}
                      className="min-h-[44px] px-5 py-2 rounded-lg bg-[#24211C] dark:bg-[#EAE4D8] text-[#FAF8F3] dark:text-[#161513] text-sm font-normal hover:bg-[#3A352E] dark:hover:bg-white transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#24211C] dark:focus-visible:ring-[#EAE4D8] dark:focus-visible:ring-offset-[#1C1A17]"
                    >
                      {status === 'running' ? (
                        <>
                          <Pause className="w-4 h-4" aria-hidden="true" />
                          <span>とめる</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" aria-hidden="true" />
                          <span>つづける</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleRestart}
                      className="min-h-[44px] px-4 py-2 rounded-lg border border-[#D4CDC0] dark:border-[#36332D] text-[#464139] dark:text-[#CFC8BA] text-sm font-normal hover:bg-[#F3F0E8] dark:hover:bg-[#24221E] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24211C] dark:focus-visible:ring-[#EAE4D8]"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>やりなおす</span>
                    </button>
                  </>
                )}

                {status === 'completed' && activeMood && (
                  <>
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="min-h-[44px] px-5 py-2 rounded-lg bg-[#24211C] dark:bg-[#EAE4D8] text-[#FAF8F3] dark:text-[#161513] text-sm font-normal hover:bg-[#3A352E] dark:hover:bg-white transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#24211C] dark:focus-visible:ring-[#EAE4D8] dark:focus-visible:ring-offset-[#1C1A17]"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>もう一回やる</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetToIdle}
                      className="min-h-[44px] px-4 py-2 rounded-lg border border-[#D4CDC0] dark:border-[#36332D] text-[#464139] dark:text-[#CFC8BA] text-sm font-normal hover:bg-[#F3F0E8] dark:hover:bg-[#24221E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24211C] dark:focus-visible:ring-[#EAE4D8]"
                    >
                      もどる
                    </button>
                  </>
                )}

                {status === 'idle' && (
                  <p className="text-xs font-light text-[#756E63] dark:text-[#9A9386]">
                    音は鳴らないので、深夜の部屋でもそのまま開けます
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="w-full py-4 px-5 sm:px-8 text-center text-xs text-[#756E63] dark:text-[#8E877B]">
        <span>ログイン不要</span>
        <span aria-hidden="true" className="mx-2">
          ·
        </span>
        <span>外部送信なし</span>
        <span aria-hidden="true" className="mx-2">
          ·
        </span>
        <span>SDGs 3.4 メンタルヘルスケア</span>
      </footer>
    </div>
  );
}
