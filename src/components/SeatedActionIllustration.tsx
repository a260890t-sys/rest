import { formatTimerSeconds, type BreathState, type MoodPreset } from '../data/moods';

interface SeatedActionIllustrationProps {
  mood: MoodPreset | null;
  status: 'idle' | 'running' | 'paused' | 'completed';
  remainingSec: number;
  breathState: BreathState | null;
}

export function SeatedActionIllustration({
  mood,
  status,
  remainingSec,
  breathState,
}: SeatedActionIllustrationProps) {
  const expansion =
    status === 'running' || status === 'paused'
      ? (breathState?.expansion ?? 0.35)
      : status === 'completed'
        ? 0.45
        : 0.25;

  const cycleIndex = breathState?.cycleIndex ?? 0;

  const getPoseTransforms = () => {
    if (!mood || status === 'idle') {
      return {
        headY: -expansion * 1.8,
        headTilt: -2,
        shoulderLift: -expansion * 1.5,
        leftArmRot: 4,
        rightArmRot: -4,
        torsoLean: 0,
        chestOpen: 0,
        fistTension: 0,
      };
    }

    if (status === 'completed') {
      return {
        headY: 0,
        headTilt: 2,
        shoulderLift: 2,
        leftArmRot: -4,
        rightArmRot: 4,
        torsoLean: 0,
        chestOpen: 0.2,
        fistTension: 0,
      };
    }

    switch (mood.poseType) {
      case 'shoulder-chest':
        return {
          headY: -expansion * 3,
          headTilt: -expansion * 3,
          shoulderLift: -expansion * 3.5,
          leftArmRot: expansion * 54,
          rightArmRot: -expansion * 54,
          torsoLean: -expansion * 2.5,
          chestOpen: expansion,
          fistTension: 0,
        };
      case 'slump-release':
        return {
          headY: -expansion * 2 + (1 - expansion) * 2,
          headTilt: (1 - expansion) * 4,
          shoulderLift: -expansion * 9 + 3,
          leftArmRot: expansion * 8,
          rightArmRot: -expansion * 8,
          torsoLean: (1 - expansion) * 3.5,
          chestOpen: expansion * 0.4,
          fistTension: 0,
        };
      case 'neck-stretch': {
        const direction = cycleIndex % 2 === 0 ? 1 : -1;
        const tiltAmount = direction * (4 + expansion * 13);
        return {
          headY: -expansion * 1.2,
          headTilt: tiltAmount,
          shoulderLift: (1 - expansion) * 3,
          leftArmRot: direction > 0 ? 10 : -3,
          rightArmRot: direction < 0 ? -10 : 3,
          torsoLean: 0,
          chestOpen: 0.2,
          fistTension: 0,
        };
      }
      case 'hand-release':
        return {
          headY: -expansion * 1.2,
          headTilt: 0,
          shoulderLift: -expansion * 2,
          leftArmRot: expansion * 15,
          rightArmRot: -expansion * 15,
          torsoLean: 0,
          chestOpen: 0.1,
          fistTension: expansion,
        };
    }
  };

  const pose = getPoseTransforms();
  const auraScale = 0.85 + expansion * 0.24;
  const breathDotScale = 0.68 + expansion * 0.52;

  const progressRatio =
    mood && mood.durationSec > 0
      ? Math.max(0, Math.min(1, 1 - remainingSec / mood.durationSec))
      : 0;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hand-drawn Seated Character Illustration Stage */}
      <div className="relative flex items-center justify-center w-64 h-56 sm:w-72 sm:h-60 select-none">
        {/* Soft organic ink-wash breath aura */}
        <div
          aria-hidden="true"
          style={{ transform: `scale(${auraScale})` }}
          className={`w-44 h-44 sm:w-48 sm:h-48 rounded-full transition-transform duration-150 ease-out ${
            mood ? mood.fillAccentClass : 'bg-[#7A7467] dark:bg-[#9C9486]'
          } ${status === 'running' ? 'opacity-10 dark:opacity-15' : 'opacity-[0.06] dark:opacity-10'}`}
        />

        {/* Expressive Hand-Drawn Student on Wooden Chair */}
        <svg
          viewBox="0 0 260 220"
          className="absolute inset-0 w-full h-full overflow-visible"
          role="img"
          aria-label={
            mood
              ? `${mood.actionTitle}の座り姿勢イラスト`
              : '椅子に座ってひと息つくイラスト'
          }
        >
          {/* Subtle floor line */}
          <path
            d="M54 196c45-1.5 108-1.5 152 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="text-[#C9C1B2] dark:text-[#3A3731]"
          />

          {/* Cozy Wooden Study Chair */}
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#8E8577] dark:text-[#787266]"
          >
            {/* Chair backrest & wooden slats */}
            <path d="M84 74c-1 28-1 54 1 78" />
            <path d="M84 80c12-1.5 26-1.5 38 0" />
            <path d="M84 96c12-1 26-1 38 0" opacity="0.65" />
            {/* Seat */}
            <path d="M80 152c24-1 50-1 74 0" strokeWidth="3" />
            {/* Chair legs */}
            <path d="M88 153l-5 42" />
            <path d="M144 153l4 42" />
            {/* Crossbar */}
            <path d="M85 174h61" strokeWidth="1.8" opacity="0.55" />
          </g>

          {/* Seated Person in Relaxed Sweater */}
          <g
            className={
              mood
                ? mood.textAccentClass
                : 'text-[#2D2A24] dark:text-[#E2DCCE]'
            }
          >
            {/* Legs & Slippers/Socks */}
            <path
              d="M110 148c16-1 32 0 38 4 5 4 6 18 6 38 0 2 8 2 11 1"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M104 148c14-1 28 0 34 4 4 4 5 18 5 38 0 2 8 2 10 1"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.4"
            />

            {/* Torso / Cozy Sweater */}
            <g
              transform={`translate(0, ${pose.torsoLean})`}
              style={{ transition: 'transform 120ms linear' }}
            >
              {/* Soft sweater fill */}
              <path
                d="M108 98c-5 16-5 34-2 50 11 1 24 1 34 0 2-16 1-34-4-50-9-3-19-3-28 0Z"
                fill="currentColor"
                opacity="0.12"
              />
              {/* Sweater outline */}
              <path
                d="M108 98c-5 16-5 34-2 50M136 98c3 16 4 34 2 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              {/* Crewneck collar */}
              <path
                d="M113 96c5 4 13 4 18 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Shoulder curve */}
              <path
                d={`M103 ${99 + pose.shoulderLift}c12-5 24-5 36 0`}
                fill="none"
                stroke="currentColor"
                strokeWidth="3.1"
                strokeLinecap="round"
              />

              {/* Back / Left Arm */}
              <g
                transform={`translate(105, ${102 + pose.shoulderLift}) rotate(${pose.leftArmRot})`}
              >
                <path
                  d="M0 0c-7 16-4 28 11 36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.9"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                {mood?.poseType === 'hand-release' && (
                  <circle
                    cx="13"
                    cy="37"
                    r={pose.fistTension > 0.45 ? 4 : 5.5}
                    fill="currentColor"
                    opacity={pose.fistTension > 0.45 ? 0.8 : 0.2}
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                )}
              </g>

              {/* Front / Right Arm */}
              <g
                transform={`translate(136, ${102 + pose.shoulderLift}) rotate(${pose.rightArmRot})`}
              >
                <path
                  d="M0 0c9 14 11 27 2 37"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.1"
                  strokeLinecap="round"
                />
                {mood?.poseType === 'hand-release' ? (
                  <g transform="translate(2, 39)">
                    <circle
                      r={pose.fistTension > 0.45 ? 4.4 : 6.4}
                      fill="currentColor"
                      opacity={pose.fistTension > 0.45 ? 0.85 : 0.22}
                      stroke="currentColor"
                      strokeWidth="1.9"
                    />
                    {pose.fistTension <= 0.45 && (
                      <path
                        d="M-6 -4l-3 -3M0 -6v-4M6 -4l3 -3"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                ) : (
                  <path
                    d="M1 37c2 1 4 0 5-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                )}
              </g>

              {/* Head with natural hair */}
              <g
                transform={`translate(122, ${76 + pose.headY}) rotate(${pose.headTilt})`}
              >
                {/* Soft hair bun / back tuft */}
                <path
                  d="M-15 -3c-4-2-6-6-3-9 2-3 6-2 8 1"
                  fill="currentColor"
                  opacity="0.22"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Head contour */}
                <path
                  d="M-13 0c0-8.5 5.8-14.5 13.5-14.5 7.5 0 13 6 13 14.2 0 8-5.5 13.8-13 13.8-7.5 0-13.5-5.5-13.5-13.5Z"
                  fill="currentColor"
                  opacity="0.1"
                />
                <path
                  d="M-13 0c0-8.5 5.8-14.5 13.5-14.5 7.5 0 13 6 13 14.2 0 8-5.5 13.8-13 13.8-7.5 0-13.5-5.5-13.5-13.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Bangs / hair line */}
                <path
                  d="M-12 -4c4-4 10-5 15-3 3.5 1.5 6.5 1 9-1.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                {/* Peaceful closed eyes & relaxed expression */}
                <path
                  d="M-4.5 0.5c1.3 1.2 2.8 1.2 4 0M4 0.5c1.3 1.2 2.8 1.2 4 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M-1 6.5c1.4 0.9 2.8 0.9 4.2 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>
        </svg>
      </div>

      {/* Editorial Timer + Synchronized Breath Rhythm Bar */}
      <div className="mt-2 w-full max-w-xs flex flex-col items-center">
        <div className="w-full flex items-center justify-between gap-4 pb-2.5 border-b border-[#DCD6C8] dark:border-[#2E2C27]">
          {/* Breath cue with real-time synced scale circle */}
          <div className="flex items-center gap-2.5 min-h-[28px]">
            {mood && (status === 'running' || status === 'paused') && breathState ? (
              <>
                <span
                  aria-hidden="true"
                  style={{ transform: `scale(${breathDotScale})` }}
                  className={`inline-block w-3 h-3 rounded-full transition-transform duration-100 ${mood.fillAccentClass}`}
                />
                <span className={`text-sm font-normal tracking-wide ${mood.textAccentClass}`}>
                  {breathState.cue}
                </span>
                <span aria-hidden="true" className="text-[#C5BEB0] dark:text-[#4D4840]">
                  ·
                </span>
                <span className="font-timer text-xs font-light text-[#6B6459] dark:text-[#9D968A]">
                  {breathState.phaseRemainingSec}秒
                </span>
                {status === 'paused' && (
                  <span className="text-xs font-light text-[#756E63] dark:text-[#9A9386]">
                    (停止中)
                  </span>
                )}
              </>
            ) : (
              <span className="text-xs font-light text-[#756E63] dark:text-[#9A9386]">
                {status === 'completed' ? 'おわり' : '待機中'}
              </span>
            )}
          </div>

          {/* Crisp Tabular Countdown */}
          <div
            className="font-timer text-3xl sm:text-4xl font-light tracking-tight text-[#24211C] dark:text-[#EAE4D8]"
            aria-live="polite"
          >
            {mood ? formatTimerSeconds(remainingSec) : '00:00'}
          </div>
        </div>

        {/* Minimal 2px elapsed hairline */}
        <div
          aria-hidden="true"
          className="w-full h-[2px] -mt-[2px] overflow-hidden"
        >
          <div
            style={{ width: `${progressRatio * 100}%` }}
            className={`h-full transition-[width] duration-300 ease-linear ${
              mood ? mood.fillAccentClass : 'bg-transparent'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
