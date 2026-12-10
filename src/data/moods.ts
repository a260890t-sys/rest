export type MoodId = 'moyamoya' | 'guttari' | 'iraira' | 'sowasowa';

export type PoseType =
  | 'shoulder-chest'
  | 'slump-release'
  | 'neck-stretch'
  | 'hand-release';

export type BreathPhaseKey = 'inhale' | 'hold' | 'exhale';

export interface BreathPattern {
  inhaleSec: number;
  holdSec: number;
  exhaleSec: number;
  inhaleCue: string;
  holdCue: string;
  exhaleCue: string;
}

export interface MoodPreset {
  id: MoodId;
  label: string;
  shortSub: string;
  actionTitle: string;
  shortHint: string;
  durationSec: number;
  poseType: PoseType;
  breathPattern: BreathPattern;
  completionMessage: string;
  surfaceActiveClass: string;
  textAccentClass: string;
  fillAccentClass: string;
}

export const MOOD_PRESETS: MoodPreset[] = [
  {
    id: 'moyamoya',
    label: 'モヤモヤ',
    shortSub: '頭が重たい',
    actionTitle: '胸をひらいて、肩をぐるり',
    shortHint: '吸いながら胸を開いて、吐きながらストンと下ろす',
    durationSec: 45,
    poseType: 'shoulder-chest',
    breathPattern: {
      inhaleSec: 4,
      holdSec: 0,
      exhaleSec: 5,
      inhaleCue: 'すう',
      holdCue: '',
      exhaleCue: 'はく',
    },
    completionMessage: '胸のあたり、少しだけ軽くなりましたか。',
    surfaceActiveClass:
      'bg-[#E6ECE5] dark:bg-[#222B23] border-[#395B45] dark:border-[#8AB095]',
    textAccentClass: 'text-[#2D4D38] dark:text-[#96BC9F]',
    fillAccentClass: 'bg-[#395B45] dark:bg-[#8AB095]',
  },
  {
    id: 'guttari',
    label: 'ぐったり',
    shortSub: '動きたくない',
    actionTitle: '背もたれにあずけて、ひと呼吸',
    shortHint: '肩をすっと持ち上げて、吐く息で力を抜く',
    durationSec: 60,
    poseType: 'slump-release',
    breathPattern: {
      inhaleSec: 4,
      holdSec: 0,
      exhaleSec: 6,
      inhaleCue: 'すう',
      holdCue: '',
      exhaleCue: 'はく',
    },
    completionMessage: '椅子にもたれたまま、ちゃんと休めました。',
    surfaceActiveClass:
      'bg-[#EFE9DC] dark:bg-[#2B251C] border-[#7D5E33] dark:border-[#C7A674]',
    textAccentClass: 'text-[#6B4E26] dark:text-[#D4B687]',
    fillAccentClass: 'bg-[#7D5E33] dark:bg-[#C7A674]',
  },
  {
    id: 'iraira',
    label: 'イライラ',
    shortSub: '気が立ってる',
    actionTitle: '首すじをのばして、長く吐く',
    shortHint: '頭をゆっくり傾けて、6秒かけて息を吐ききる',
    durationSec: 90,
    poseType: 'neck-stretch',
    breathPattern: {
      inhaleSec: 4,
      holdSec: 2,
      exhaleSec: 6,
      inhaleCue: 'すう',
      holdCue: 'とめる',
      exhaleCue: 'はく',
    },
    completionMessage: '長い息といっしょに、少しだけ落ち着けました。',
    surfaceActiveClass:
      'bg-[#E4EBF0] dark:bg-[#1E272E] border-[#355670] dark:border-[#85ACC9]',
    textAccentClass: 'text-[#29465E] dark:text-[#92B8D4]',
    fillAccentClass: 'bg-[#355670] dark:bg-[#85ACC9]',
  },
  {
    id: 'sowasowa',
    label: 'そわそわ',
    shortSub: '落ち着かない',
    actionTitle: '手をぎゅっとして、ぱっと開く',
    shortHint: '吸って両手を握りしめて、吐きながら指先までほどく',
    durationSec: 30,
    poseType: 'hand-release',
    breathPattern: {
      inhaleSec: 3,
      holdSec: 2,
      exhaleSec: 5,
      inhaleCue: 'にぎる',
      holdCue: 'そのまま',
      exhaleCue: 'ほどく',
    },
    completionMessage: '指先の感覚と一緒に、今ここに戻れました。',
    surfaceActiveClass:
      'bg-[#EAE7F0] dark:bg-[#25222E] border-[#564B73] dark:border-[#A89CC4]',
    textAccentClass: 'text-[#463C61] dark:text-[#B5AAD0]',
    fillAccentClass: 'bg-[#564B73] dark:bg-[#A89CC4]',
  },
];

export interface BreathState {
  phase: BreathPhaseKey;
  cue: string;
  phaseProgress: number;
  expansion: number;
  phaseRemainingSec: number;
  cycleIndex: number;
}

export function computeBreathState(
  pattern: BreathPattern,
  elapsedMs: number
): BreathState {
  const inhaleMs = pattern.inhaleSec * 1000;
  const holdMs = pattern.holdSec * 1000;
  const exhaleMs = pattern.exhaleSec * 1000;
  const cycleMs = Math.max(1000, inhaleMs + holdMs + exhaleMs);

  const cycleIndex = Math.floor(elapsedMs / cycleMs);
  const posMs = elapsedMs % cycleMs;

  if (posMs < inhaleMs) {
    const p = posMs / inhaleMs;
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * p);
    return {
      phase: 'inhale',
      cue: pattern.inhaleCue,
      phaseProgress: p,
      expansion: eased,
      phaseRemainingSec: Math.max(1, Math.ceil((inhaleMs - posMs) / 1000)),
      cycleIndex,
    };
  }

  if (holdMs > 0 && posMs < inhaleMs + holdMs) {
    const inHoldMs = posMs - inhaleMs;
    const p = inHoldMs / holdMs;
    return {
      phase: 'hold',
      cue: pattern.holdCue,
      phaseProgress: p,
      expansion: 1,
      phaseRemainingSec: Math.max(1, Math.ceil((holdMs - inHoldMs) / 1000)),
      cycleIndex,
    };
  }

  const inExhaleMs = posMs - inhaleMs - holdMs;
  const p = Math.min(1, inExhaleMs / Math.max(1, exhaleMs));
  const eased = 0.5 + 0.5 * Math.cos(Math.PI * p);
  return {
    phase: 'exhale',
    cue: pattern.exhaleCue,
    phaseProgress: p,
    expansion: eased,
    phaseRemainingSec: Math.max(1, Math.ceil((exhaleMs - inExhaleMs) / 1000)),
    cycleIndex,
  };
}

export function formatTimerSeconds(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
